import { ReactNode } from 'react';
import { useRouter } from 'next/router';
import { Header } from './Header';
import { Footer } from './Footer';
import { Subnav } from './Subnav';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const router = useRouter();
  const isHome = router.pathname === '/';

  return (
    <div className="App App--en">
      <div className="App__wrapper">
        <Header />
        <Subnav />
        <main className={styles.main}>{children}</main>
        {!isHome && <Footer />}
      </div>
    </div>
  );
}
