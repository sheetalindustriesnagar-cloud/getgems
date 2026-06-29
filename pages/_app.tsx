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
    const tg = (window as any).Telegram?.WebApp;
    if (tg) {
      tg.ready();
      const startParam: string | undefined = tg.initDataUnsafe?.start_param;
      if (startParam?.startsWith('offer_')) {
        router.replace(`/offer/${startParam.slice(6)}`);
      }
    }
  }, [router]);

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

  const pageContent = (
    <AnimatePresence mode="wait">
      <motion.div
        key={router.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: 'easeInOut' }}
        style={{ minHeight: '100%' }}
      >
        <Component {...pageProps} />
      </motion.div>
    </AnimatePresence>
  );

  if (Component.noLayout) {
    return <WalletProvider>{pageContent}</WalletProvider>;
  }

  return (
    <WalletProvider>
      <Layout>
        {pageContent}
      </Layout>
    </WalletProvider>
  );
}
