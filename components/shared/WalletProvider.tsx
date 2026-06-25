'use client';

import { useEffect } from 'react';
import { TonConnectUIProvider } from '@tonconnect/ui-react';

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const manifestUrl = (() => {
    if (process.env.NEXT_PUBLIC_MANIFEST_URL) {
      return process.env.NEXT_PUBLIC_MANIFEST_URL;
    }
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/api/tonconnect-manifest`;
    }
    return 'http://localhost:3000/api/tonconnect-manifest';
  })();

  const twaReturnUrl = (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000') as `${string}://${string}`;

  return (
    <TonConnectUIProvider
      manifestUrl={manifestUrl}
      actionsConfiguration={{
        twaReturnUrl: twaReturnUrl,
        skipRedirectToWallet: 'never'
      }}
      analytics={{ mode: 'off' }}
    >
      {children}
    </TonConnectUIProvider>
  );
}
