import { useState } from 'react';
import { Check, Lock, Calculator, ArrowRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

type BhkType = '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK / Villa';
type KitchenType = 'Straight' | 'L-Shaped' | 'Parallel' | 'U-Shaped' | 'Island';
type PackageTier = 'Essential' | 'Signature' | 'Bespoke Heritage';

const BHK_BASE: Record<BhkType, { min: number; max: number; wardrobes: string }> = {
  '1 BHK': { min: 2.4, max: 3.3, wardrobes: '1 Wardrobe + TV Unit + Foyer' },
  '2 BHK': { min: 3.5, max: 5.2, wardrobes: '2 Wardrobes + TV Unit + Dining + Foyer' },
  '3 BHK': { min: 5.2, max: 7.8, wardrobes: '3 Wardrobes + TV Unit + Pooja + Dining + Foyer' },
  '4 BHK / Villa': { min: 7.8, max: 12.5, wardrobes: '4 Wardrobes + Walk-in + Living + Pooja + Study' },
};

const KITCHEN_ADDON: Record<KitchenType, { min: number; max: number }> = {
  Straight: { min: 1.25, max: 1.65 },
  'L-Shaped': { min: 1.6, max: 2.2 },
  Parallel: { min: 1.75, max: 2.4 },
  'U-Shaped': { min: 2.1, max: 2.85 },
  Island: { min: 2.8, max: 3.8 },
};

const PACKAGE_MULTIPLIER: Record<PackageTier, { factor: number; desc: string }> = {
  Essential: {
    factor: 1.0,
    desc: 'BWR/BWP plywood, matte & suede laminates, soft-close standard fittings.',
  },
  Signature: {
    factor: 1.28,
    desc: 'IS:710 BWP marine ply, fluted laminates, acrylic kitchen shutters, Hettich InnoTech.',
  },
  'Bespoke Heritage': {
    factor: 1.58,
    desc: 'Burma teak veneers, PU finishes, woven cane, CNC brass/wooden jaali & quartz tops.',
  },
};

export function PriceCalculatorPage() {
  const { path } = useRouter();
  const [bhk, setBhk] = useState<BhkType>('3 BHK');
  const [kitchen, setKitchen] = useState<KitchenType>('L-Shaped');
  const [pkg, setPkg] = useState<PackageTier>('Signature');

  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [locality, setLocality] = useState('New Town / Salt Lake');
  const [unlocked, setUnlocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const base = BHK_BASE[bhk];
  const kAdd = KITCHEN_ADDON[kitchen];
  const mult = PACKAGE_MULTIPLIER[pkg].factor;

  const minLakhs = ((base.min + kAdd.min * 0.45) * mult).toFixed(2);
  const maxLakhs = ((base.max + kAdd.max * 0.55) * mult).toFixed(2);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit Indian mobile number to view your estimate.');
      return;
    }

    setSubmitting(true);
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim() || 'Calculator Enquiry',
          phone: phone.trim(),
          email: '',
          propertyLocation: 'Kolkata',
          experienceCentre: 'Mahir Interior Studio (Bagnan, Howrah)',
          projectNeed: 'Full Home Interiors',
          message: `Price Calculator Estimate: ${bhk}, ${kitchen} Kitchen, ${pkg} Package (${locality}) -> ₹${minLakhs}L–₹${maxLakhs}L`,
          sourcePage: path,
        }),
      });
    } catch {
      // Allow immediate unlock even if offline
    } finally {
      setSubmitting(false);
      setUnlocked(true);
    }
  };

  return (
    <main className="bg-[#FAF7F2] py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[#9A702B]">
            Kolkata Interior Cost Estimator
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1F1F1F]">
            Home Interior Price Calculator
          </h1>
          <p className="text-base text-[#1F1F1F]/75">
            Select your apartment configuration, modular kitchen shape, and finish package to receive an accurate Kolkata budget range.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Configuration Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#1F1F1F]/10 bg-white p-6 sm:p-8 space-y-7">
            {/* Step 1: BHK */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#9A702B]">01. Select Home Configuration</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(Object.keys(BHK_BASE) as BhkType[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setBhk(opt)}
                    className={`rounded-lg border px-3 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                      bhk === opt
                        ? 'border-[#B8893B] bg-[#B8893B] text-white'
                        : 'border-[#1F1F1F]/15 bg-[#FAF7F2] text-[#1F1F1F] hover:border-[#B8893B]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Kitchen Type */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#9A702B]">02. Select Modular Kitchen Type</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {(Object.keys(KITCHEN_ADDON) as KitchenType[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setKitchen(opt)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      kitchen === opt
                        ? 'border-[#1F1F1F] bg-[#1F1F1F] text-white'
                        : 'border-[#1F1F1F]/15 bg-[#FAF7F2] text-[#1F1F1F] hover:border-[#1F1F1F]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Package */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#9A702B]">03. Select Material & Finish Tier</div>
              <div className="space-y-2.5">
                {(Object.keys(PACKAGE_MULTIPLIER) as PackageTier[]).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setPkg(tier)}
                    className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                      pkg === tier
                        ? 'border-[#B8893B] bg-[#FAF7F2]'
                        : 'border-[#1F1F1F]/15 bg-white hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-semibold text-[#1F1F1F]">{tier}</span>
                      {pkg === tier && <Check className="h-4 w-4 text-[#B8893B]" />}
                    </div>
                    <p className="mt-1 text-xs text-[#1F1F1F]/70">{PACKAGE_MULTIPLIER[tier].desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result / Phone Gate */}
          <div className="lg:col-span-5 rounded-2xl border border-[#1F1F1F]/10 bg-[#1F1F1F] text-[#FAF7F2] p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E8C57B]">
              <Calculator className="h-4 w-4" />
              <span>Your Tailored Summary</span>
            </div>

            <div className="space-y-2 text-sm border-b border-white/15 pb-4">
              <div className="flex justify-between">
                <span className="text-white/65">Home Size</span>
                <span className="font-semibold">{bhk}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/65">Kitchen Layout</span>
                <span className="font-semibold">{kitchen} Modular</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/65">Package Tier</span>
                <span className="font-semibold">{pkg}</span>
              </div>
              <div className="pt-1 text-xs text-white/65">Includes: {base.wardrobes}</div>
            </div>

            {unlocked ? (
              <div className="space-y-5">
                <div>
                  <div className="text-xs text-[#E8C57B] font-medium">
                    Estimated Kolkata Project Range
                  </div>
                  <div className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-white tabular-nums">
                    ₹{minLakhs}L – ₹{maxLakhs}L
                  </div>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    Includes factory CNC woodwork, IS:710 BWP kitchen carcass, soft-close hardware, installation, and 10-year warranty. Final BOQ depends on exact wall measurements.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Mahir Interior, my calculator estimate for ${bhk} (${kitchen} Kitchen, ${pkg}) in ${locality} is ₹${minLakhs}L–₹${maxLakhs}L. Please share a detailed BOQ.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B8893B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9A702B]"
                  >
                    <span>Get Detailed BOQ on WhatsApp</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex w-full items-center justify-center rounded-lg border border-white/20 px-5 py-2.5 text-xs font-medium text-white hover:bg-white/10"
                  >
                    Call Designer: {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleUnlock} className="space-y-4">
                <div className="flex items-start gap-2.5 rounded-xl bg-white/10 p-3.5 text-xs text-white/85">
                  <Lock className="h-4 w-4 text-[#E8C57B] shrink-0 mt-0.5" />
                  <span>
                    Enter your phone number to unlock your instant ₹ estimate range and receive a complimentary floor-plan review.
                  </span>
                </div>

                {error && (
                  <div className="rounded-lg bg-red-500/20 border border-red-400/40 px-3 py-2 text-xs text-red-200">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="calc-name" className="block text-xs text-white/75 mb-1">
                    Your Name
                  </label>
                  <input
                    id="calc-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Debashis Ghosh"
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#B8893B] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="calc-locality" className="block text-xs text-white/75 mb-1">
                    Kolkata Locality
                  </label>
                  <input
                    id="calc-locality"
                    type="text"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-[#B8893B] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="calc-phone" className="block text-xs text-white/75 mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="calc-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98300 XXXXX"
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#B8893B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-[#B8893B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] transition-colors cursor-pointer"
                >
                  {submitting ? 'Calculating...' : 'Unlock My Price Estimate'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
