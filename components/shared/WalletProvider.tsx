'use client';

import { useEffect } from 'react';
import { TonConnectUIProvider } from '@tonconnect/ui-react';

function clearStaleTonConnectStorage() {
  try {
    const keys = Object.keys(localStorage).filter(k =>
      k.startsWith('ton-connect')
    );
    keys.forEach(k => localStorage.removeItem(k));
  } catch {
    // localStorage may not be available (SSR)
  }
}

export function WalletProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    clearStaleTonConnectStorage();
  }, []);

  const manifestUrl = (() => {
    if (process.env.NEXT_PUBLIC_MANIFEST_URL) {
      return process.env.NEXT_PUBLIC_MANIFEST_URL;
    }
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/api/tonconnect-manifest`;
    }
    return 'http://localhost:3000/api/tonconnect-manifest';
  })();

  return (
    <TonConnectUIProvider
      manifestUrl={manifestUrl}
      restoreConnection={false}
      analytics={{ mode: 'off' }}
    >
      {children}
    </TonConnectUIProvider>
  );
}
