'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Header } from './Header';
import { Footer } from './Footer';
import { Subnav } from './Subnav';
import { BottomNav } from './BottomNav';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const pathname = usePathname();
  const hideFooter = pathname?.startsWith('/offer/');

  return (
    <div className={styles.app}>
      <Header />
      <Subnav />
      <main className={styles.main}>{children}</main>
      {!hideFooter && <Footer />}
      <BottomNav />
    </div>
  );
}
