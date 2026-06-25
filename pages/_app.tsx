import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import '@/styles/globals.css';
import '@/styles/themes.css';
import { Layout } from '@/components/layout/Layout';
import { WalletProvider } from '@/components/shared/WalletProvider';

export default function App({ Component, pageProps }: AppProps) {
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

  return (
    <WalletProvider>
      <Layout>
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
      </Layout>
    </WalletProvider>
  );
}
