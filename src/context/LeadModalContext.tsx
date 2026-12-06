import React, { createContext, useContext, useState, useCallback } from 'react';

export interface LeadPrefill {
  propertyLocation?: string;
  experienceCentre?: string;
  projectNeed?: string;
  message?: string;
}

interface LeadModalContextValue {
  isOpen: boolean;
  prefill: LeadPrefill;
  openLeadModal: (prefill?: LeadPrefill) => void;
  closeLeadModal: () => void;
}

const LeadModalContext = createContext<LeadModalContextValue>({
  isOpen: false,
  prefill: {},
  openLeadModal: () => {},
  closeLeadModal: () => {},
});

export function useLeadModal() {
  return useContext(LeadModalContext);
}

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<LeadPrefill>({});

  const openLeadModal = useCallback((initial?: LeadPrefill) => {
    setPrefill(initial || {});
    setIsOpen(true);
  }, []);

  const closeLeadModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <LeadModalContext.Provider value={{ isOpen, prefill, openLeadModal, closeLeadModal }}>
      {children}
    </LeadModalContext.Provider>
  );
}
