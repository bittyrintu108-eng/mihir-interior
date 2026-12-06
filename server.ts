import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface LeadSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  propertyLocation: string;
  experienceCentre: string;
  projectNeed: string;
  message?: string;
  sourcePage?: string;
  submittedAt: string;
  recipientEmail: string;
}

const submittedLeads: LeadSubmission[] = [];

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'Mahir Interior API' });
  });

  app.post('/api/leads', (req, res) => {
    const body = req.body ?? {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const propertyLocation =
      typeof body.propertyLocation === 'string' ? body.propertyLocation.trim() : '';
    const experienceCentre =
      typeof body.experienceCentre === 'string' ? body.experienceCentre.trim() : '';
    const projectNeed = typeof body.projectNeed === 'string' ? body.projectNeed.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const sourcePage = typeof body.sourcePage === 'string' ? body.sourcePage.trim() : '/';

    if (!name || name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }

    const cleanedPhone = phone.replace(/[^\d+]/g, '');
    if (cleanedPhone.length < 10) {
      res.status(400).json({ error: 'Please enter a valid 10-digit phone number.' });
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const recipientEmail = process.env.LEAD_EMAIL || 'consult@mahirinterior.in';

    const record: LeadSubmission = {
      id: `MI-${Date.now().toString(36).toUpperCase()}`,
      name,
      phone,
      email: email || 'Not provided',
      propertyLocation: propertyLocation || 'Kolkata',
      experienceCentre: experienceCentre || 'Mahir Interior Studio (Bagnan, Howrah)',
      projectNeed: projectNeed || 'Full Home Interiors',
      message,
      sourcePage,
      submittedAt: new Date().toISOString(),
      recipientEmail,
    };

    submittedLeads.push(record);

    res.status(201).json({
      ok: true,
      leadId: record.id,
      recipientEmail,
      message:
        'Thank you! Our Kolkata senior design advisor will call you within 2 business hours.',
    });
  });

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Mahir Interior server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
