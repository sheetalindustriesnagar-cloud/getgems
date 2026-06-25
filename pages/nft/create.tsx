import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function CreateNFTPage() {
  return (
    <>
      <Head>
        <title>Create NFT — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Create NFT</h1>
        <div className={styles.content}>
          <section>
            <h2>Upload File</h2>
            <p>Drag and drop your image, video, or audio file here. Supported formats: PNG, GIF, WEBP, MP4, MP3.</p>
          </section>
          <section>
            <h2>Details</h2>
            <p>Name, description, and properties of your NFT.</p>
          </section>
          <section>
            <h2>Collection</h2>
            <p>Choose an existing collection or create a new one.</p>
          </section>
          <section>
            <h2>Blockchain</h2>
            <p>Mint on TON blockchain. Standard: NFT (TIP-62).</p>
          </section>
        </div>
      </div>
    </>
  );
}
