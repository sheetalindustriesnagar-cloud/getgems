import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from './Subnav.module.css';

export function Subnav() {
  const router = useRouter();

  const isExplore = router.pathname === '/';
  const isSwap = router.pathname === '/swap';
  const isGifts = router.pathname === '/gifts-collection';
  const isTelegram = router.pathname === '/tg' || router.pathname === '/purchase-stars';
  const isDeals = router.pathname === '/market' && (router.query.tab === 'deals' || router.asPath.includes('deals'));
  const isBundles = router.pathname === '/market' && (router.query.tab === 'bundles' || router.asPath.includes('bundles'));
  const isStickers = router.pathname === '/top-stickers' || router.pathname === '/sticker-pack';

  const categories = [
    {
      key: 'explore',
      label: 'Explore',
      href: '/',
      isActive: isExplore,
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 1.6c1.15 0 2.267.391 3.165 1.11l3.49 2.792.2.169A4.65 4.65 0 0 1 18.4 9.133V15l-.005.169a3.4 3.4 0 0 1-3.226 3.226L15 18.4H5a3.4 3.4 0 0 1-3.396-3.231L1.6 15V9.133a4.65 4.65 0 0 1 1.745-3.631l3.49-2.792.17-.13A5.07 5.07 0 0 1 10 1.6m0 1.8c-.65 0-1.281.193-1.817.552l-.224.164-3.49 2.791A2.85 2.85 0 0 0 3.4 9.133V15l.008.158A1.6 1.6 0 0 0 5 16.6h1.6v-3.475a3.193 3.193 0 0 1 3.192-3.192h.416l.158.004a3.19 3.19 0 0 1 3.034 3.188V16.6H15l.158-.008a1.6 1.6 0 0 0 1.434-1.434L16.6 15V9.133l-.004-.16a2.85 2.85 0 0 0-.944-1.962l-.122-.104-3.489-2.79A3.27 3.27 0 0 0 10 3.4m-.208 8.333A1.39 1.39 0 0 0 8.4 13.125V16.6h3.2v-3.475l-.007-.138a1.39 1.39 0 0 0-1.247-1.247l-.138-.007z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      key: 'swap',
      label: 'Swap Crypto',
      href: '/swap',
      isActive: isSwap,
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M3.266 5.834a.9.9 0 0 0 .9.9h9.493l-1.463 1.463-.062.068a.9.9 0 0 0 1.267 1.267l.068-.062 3-3 .022-.025.013-.015.027-.028a1 1 0 0 0 .073-.107 1 1 0 0 0 .075-.159l.01-.033a1 1 0 0 0 .033-.14l.003-.02a1 1 0 0 0 .008-.11l-.002-.032a1 1 0 0 0-.02-.159l-.006-.027a.9.9 0 0 0-.104-.248l-.009-.015a1 1 0 0 0-.09-.118l-.01-.012-.023-.025-3-3a.9.9 0 0 0-1.273 1.273l1.463 1.463H4.166a.9.9 0 0 0-.9.9M3.27 14.26a1 1 0 0 0 .053.222l.01.03.017.035.022.044q.063.119.158.212l3 3a.9.9 0 0 0 1.273-1.273L6.34 15.067h9.494l.091-.005a.9.9 0 0 0 0-1.79l-.091-.006H6.34l1.463-1.463.062-.068a.901.901 0 0 0-1.267-1.267l-.068.062-3 3a.9.9 0 0 0-.21.33.9.9 0 0 0-.054.307z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      key: 'gifts',
      label: 'Gifts',
      href: '/gifts-collection',
      isActive: isGifts,
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M6.38 2.497a2.565 2.565 0 0 0-.103 3.42h-2.11a2.417 2.417 0 0 0-.75 4.714v2.411c0 .902 0 1.639.064 2.23.066.615.21 1.16.556 1.638.2.276.443.519.72.72.477.346 1.023.49 1.638.556.59.064 1.328.064 2.23.064h2.75c.902 0 1.64 0 2.23-.064.615-.067 1.16-.21 1.639-.557.276-.2.518-.443.719-.719.347-.477.49-1.023.556-1.638.064-.591.064-1.328.064-2.23v-2.41a2.418 2.418 0 0 0-.75-4.715h-2.11a2.565 2.565 0 0 0-.102-3.42A2.398 2.398 0 0 0 10 2.66a2 2 0 0 0-.168-.188 2.4 2.4 0 0 0-3.453.025m2.395 1.04a.9.9 0 0 0-1.314 0 1.064 1.064 0 0 0 0 1.453l.002.003c.446.462 1.086.712 1.646.831q.068.015.132.026a8 8 0 0 0 .006-.59 4.7 4.7 0 0 0-.134-1.037 2 2 0 0 0-.2-.503 1 1 0 0 0-.138-.184m6.308 7.213H10.75v6h.583c.954 0 1.61-.001 2.11-.055.488-.053.74-.149.919-.28a1.8 1.8 0 0 0 .387-.386c.13-.18.226-.431.279-.918.054-.502.055-1.157.055-2.111zm-5.833 6v-6H4.917V13c0 .954 0 1.61.055 2.11.053.488.149.74.279.919q.163.223.387.387c.18.13.431.226.918.279.501.054 1.157.055 2.11.055zm1.96-13.198c-.127.139-.24.36-.323.671a4.7 4.7 0 0 0-.134 1.036 7 7 0 0 0 .006.591c.589-.107 1.297-.359 1.777-.857l.003-.003a1.064 1.064 0 0 0 0-1.454.9.9 0 0 0-1.33.016M4.167 7.417H9.25V9.25H4.167a.917.917 0 0 1 0-1.833M15.833 9.25H10.75V7.417h5.083a.917.917 0 0 1 0 1.833"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      key: 'telegram',
      label: 'Telegram',
      href: '/tg',
      isActive: isTelegram,
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M17.293 4.98c.255-1.201-.925-2.203-2.068-1.762L2.295 8.204c-1.179.455-1.118 2.137.082 2.512l2.943.918 1.009 3.32a1.455 1.455 0 0 0 2.407.62l1.173-1.141 2.582 1.907c.969.716 2.35.19 2.6-.986zM8.442 13.35l-.431-.319a1.603 1.603 0 0 1-.125-2.48l2.048-1.847 1.216-1.098a.9.9 0 0 1 1.207 1.336l-3.085 2.783 4.106 3.034 2.056-9.692L4.2 9.399l2.111.659a.9.9 0 0 1 .594.598l.982 3.233z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      key: 'deals',
      label: 'Deals',
      href: '/market?tab=deals',
      isActive: isDeals,
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M3.266 5.834a.9.9 0 0 0 .9.9h9.493l-1.463 1.463-.062.068a.9.9 0 0 0 1.267 1.267l.068-.062 3-3 .022-.025.013-.015.027-.028a1 1 0 0 0 .073-.107 1 1 0 0 0 .075-.159l.01-.033a1 1 0 0 0 .033-.14l.003-.02a1 1 0 0 0 .008-.11l-.002-.032a1 1 0 0 0-.02-.159l-.006-.027a.9.9 0 0 0-.104-.248l-.009-.015a1 1 0 0 0-.09-.118l-.01-.012-.023-.025-3-3a.9.9 0 0 0-1.273 1.273l1.463 1.463H4.166a.9.9 0 0 0-.9.9M3.27 14.26a1 1 0 0 0 .053.222l.01.03.017.035.022.044q.063.119.158.212l3 3a.9.9 0 0 0 1.273-1.273L6.34 15.067h9.494l.091-.005a.9.9 0 0 0 0-1.79l-.091-.006H6.34l1.463-1.463.062-.068a.901.901 0 0 0-1.267-1.267l-.068.062-3 3a.9.9 0 0 0-.21.33.9.9 0 0 0-.054.307z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      key: 'bundles',
      label: 'Bundles',
      href: '/market?tab=bundles',
      isActive: isBundles,
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M17.433 8.333a.766.766 0 0 0-.766-.766H7.5a.766.766 0 0 0-.765.766v8.334a.766.766 0 0 0 .765.766h9.167a.767.767 0 0 0 .763-.688l.004-.078zm1.8 8.334a2.567 2.567 0 0 1-2.567 2.566H7.5a2.566 2.566 0 0 1-2.554-2.312l-.013-.254V8.334A2.567 2.567 0 0 1 7.5 5.766h9.166a2.567 2.567 0 0 1 2.568 2.568z"
            fill="currentColor"
          />
          <path
            d="M11.915.806a2.566 2.566 0 0 1 2.974 2.082l.638 3.623a.9.9 0 0 1-1.772.312L13.116 3.2a.77.77 0 0 0-.888-.621L3.2 4.171a.766.766 0 0 0-.621.887l1.446 8.208a.767.767 0 0 0 .889.622l.763-.135a.9.9 0 1 1 .312 1.772l-.763.135a2.566 2.566 0 0 1-2.973-2.082L.806 5.371a2.567 2.567 0 0 1 2.082-2.974z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      key: 'stickers',
      label: 'Stickers',
      href: '/top-stickers',
      isActive: isStickers,
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.606 1.6c.483-.016.951.171 1.292.514l6.982 6.982.122.132c.268.325.41.74.396 1.165v.013a8.405 8.405 0 0 1-8.633 7.99h-.009a8.49 8.49 0 0 1-8.153-8.153v-.01a8.405 8.405 0 0 1 7.99-8.631zM8.118 3.667a6.61 6.61 0 0 0-4.716 6.508l.02.325a6.69 6.69 0 0 0 6.393 6.098 6.605 6.605 0 0 0 6.516-4.715 6.198 6.198 0 0 1-8.213-8.216m1.957.17a4.397 4.397 0 0 0 6.088 6.087z"
            fill="currentColor"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className={styles.subheader}>
      <div className={styles.horizontalScroll}>
        <div className={styles.scrollIn}>
          <div className={styles.subheaderList}>
            {categories.map((cat) => (
              <Link key={cat.key} href={cat.href} className={styles.appLink}>
                <button
                  type="button"
                  className={`${styles.subheaderButton} ${
                    cat.isActive ? styles.subheaderButtonActive : ''
                  }`}
                >
                  <div className={styles.buttonInner}>
                    <div className={styles.buttonIn}>
                      <span className={styles.buttonBefore}>{cat.icon}</span>
                      <span className={styles.buttonText}>{cat.label}</span>
                    </div>
                  </div>
                </button>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
