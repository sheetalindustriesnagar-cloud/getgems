import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function TgRedirect() {
  const router = useRouter();
  const { startapp } = router.query;

  useEffect(() => {
    const tg = (window as any).Telegram?.WebApp;
    if (tg) {
      const sp = startapp?.toString() || '';
      const path = sp.startsWith('number_offer_')
        ? `/offer/number/${sp.slice(13)}`
        : sp.startsWith('offer_')
        ? `/offer/${sp.slice(6)}`
        : '/';
      router.replace(path);
      return;
    }

    const param = startapp ? `&startapp=${encodeURIComponent(startapp.toString())}` : '';
    const tgUrl = `tg://resolve?domain=getmegemsbot&appname=getgems${param}`;
    const fallbackUrl = `https://t.me/getmegemsbot/getgems${param ? '?' + param.slice(1) : ''}`;

    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = tgUrl;
    document.body.appendChild(iframe);

    const timer = setTimeout(() => {
      window.location.href = fallbackUrl;
    }, 2000);

    return () => clearTimeout(timer);
  }, [router, startapp]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      background: '#000',
      color: '#fff',
      fontFamily: 'system-ui, sans-serif',
      gap: 16,
    }}>
      <div style={{ fontSize: 32 }}>📱</div>
      <div style={{ fontSize: 18, fontWeight: 600 }}>Opening Telegram...</div>
      <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>
        If nothing happens, <a
          href={(() => {
            const p = startapp ? `?startapp=${encodeURIComponent(startapp.toString())}` : '';
            return `https://t.me/getmegemsbot/getgems${p}`;
          })()}
          style={{ color: '#3069ff', textDecoration: 'underline' }}
        >click here</a>
      </div>
    </div>
  );
}
