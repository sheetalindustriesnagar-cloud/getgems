import Head from 'next/head';
import styles from '@/styles/Cart.module.css';

const CART_ITEMS = [
  { id: 1, name: 'Cosmic Voyager #042', image: 'https://i.getgems.io/VEVCFNsJVR_QFBQPZmOEvEL6ULyJtQNlQMF0i8QRk6o/rs:fill:400:400:1/g:ce/czM6Ly9nZXRnZW1zLXMzL25mdC9lcWZfY3JvY3NkcmRnZnZnYnE3OG52Njd4YmdlaHhuMnQyYmt0Y2d6dGx0YXpucmZhdmc2bG5rLzFfYmU3ZDRiYzA0Yi5qcGc.jpg', price: 125, collection: 'TON Punks' },
  { id: 2, name: 'Neon Knight #007', image: 'https://i.getgems.io/LGJQNQyy7tQ0hBP1Fcq1JOs3nfLLnWYCE5lRY0Lq3iI/rs:fill:400:400:1/g:ce/czM6Ly9nZXRnZW1zLXMzL25mdC9lcWZfY3JvY3NkcmRnZnZnYnE3OG52Njd4YmdlaHhuMnQyYmt0Y2d6dGx0YXpucmZhdmc2bG5rL3RuX0Rvd25sb2FkXzg4NjU1MjA3MDAucG5n.jpg', price: 50, collection: 'TON Knights' },
];

export default function CartPage() {
  const total = CART_ITEMS.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Head>
        <title>Cart — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Shopping Cart</h1>
        {CART_ITEMS.length === 0 ? (
          <div className={styles.empty}>
            <p>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {CART_ITEMS.map((item) => (
                <div key={item.id} className={styles.item}>
                  <img src={item.image} alt={item.name} className={styles.itemImage} />
                  <div className={styles.itemInfo}>
                    <span className={styles.itemCollection}>{item.collection}</span>
                    <span className={styles.itemName}>{item.name}</span>
                  </div>
                  <div className={styles.itemPrice}>
                    <span className={styles.priceValue}>{item.price} TON</span>
                    <button className={styles.removeBtn}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.summary}>
              <div className={styles.totalRow}>
                <span>Total ({CART_ITEMS.length} items)</span>
                <span className={styles.totalPrice}>{total} TON</span>
              </div>
              <button className={styles.checkoutBtn}>Checkout</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
