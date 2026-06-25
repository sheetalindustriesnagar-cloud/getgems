import type { AppProps } from 'next/app';
import type { NextPage } from 'next';
import type { ReactElement, ReactNode } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import '@/styles/globals.css';
import '@/styles/themes.css';
import { Layout } from '@/components/layout/Layout';
import { WalletProvider } from '@/components/shared/WalletProvider';

export type NextPageWithLayout = NextPage & {
  noLayout?: boolean;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const router = useRouter();

  useEffect(() => {
    function handleUnhandled(e: PromiseRejectionEvent) {
      const msg = e.reason?.message ?? '';
      if (
        msg.includes('ManifestNotFoundError') ||
        msg.includes('tonconnect') ||
        msg.includes('TON Connect')
      ) {
        e.preventDefault();
      }
    }
    window.addEventListener('unhandledrejection', handleUnhandled);
    return () => window.removeEventListener('unhandledrejection', handleUnhandled);
  }, []);

  const content = (
    <AnimatePresence mode="wait">
      <motion.div
        key={router.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
      >
        <Component {...pageProps} />
      </motion.div>
    </AnimatePresence>
  );

  if (Component.noLayout) {
    return <WalletProvider>{content}</WalletProvider>;
  }

  return (
    <WalletProvider>
      <Layout>
        {content}
      </Layout>
    </WalletProvider>
  );
}
