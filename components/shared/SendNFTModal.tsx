import { useState } from 'react';
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import { beginCell, Address, toNano } from '@ton/ton';
import { config } from '@/config';
import styles from './SendNFTModal.module.css';

interface Props {
  nftName: string;
  nftImage: string;
  contractAddress?: string;
  open: boolean;
  onClose: () => void;
}

export function SendNFTModal({ nftName, nftImage, contractAddress, open, onClose }: Props) {
  const [tonConnectUI] = useTonConnectUI();
  const walletAddress = useTonAddress();
  const [sending, setSending] = useState(false);
  const [txHash, setTxHash] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  async function handleSend() {
    setError('');
    setTxHash('');

    if (!walletAddress) {
      setError('Connect your wallet first');
      return;
    }

    if (!contractAddress) {
      setError('This NFT has no on-chain contract address and cannot be transferred via the blockchain');
      return;
    }

    setSending(true);

    try {
      const nftItemAddress = Address.parse(contractAddress);
      const ownerAddress = Address.parse(walletAddress);

      if (!config.recipientWallet) {
        setError('Recipient wallet not configured. Set NEXT_PUBLIC_RECIPIENT_WALLET in .env.local');
        return;
      }
      let dest: Address;
      try {
        dest = Address.parse(config.recipientWallet);
      } catch {
        setError('Invalid recipient address in config');
        return;
      }

      const transferBody = beginCell()
        .storeUint(0x5fcc3d14, 32)
        .storeUint(0, 64)
        .storeAddress(dest)
        .storeAddress(ownerAddress)
        .storeBit(false)
        .storeCoins(toNano('0.01'))
        .storeBit(false)
        .endCell();

      const result = await tonConnectUI.sendTransaction({
        validUntil: Math.round(Date.now() / 1000) + 300,
        messages: [
          {
            address: nftItemAddress.toString(),
            amount: toNano('0.05').toString(),
            payload: transferBody.toBoc().toString('base64'),
          },
        ],
      });

      setTxHash(result.boc);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Transaction rejected';
      if (msg.toLowerCase().includes('user rejected') || msg.toLowerCase().includes('user declined')) {
        setError('Transaction was cancelled in the wallet.');
      } else {
        setError(msg);
      }
    } finally {
      setSending(false);
    }
  }

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <h2 className={styles.title}>Send NFT</h2>

        <div className={styles.preview}>
          <img src={nftImage} alt={nftName} className={styles.previewImage} />
          <span className={styles.previewName}>{nftName}</span>
        </div>

        <div className={styles.infoBox}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          {contractAddress
            ? `This NFT will be transferred to the platform owner's wallet. A blockchain transaction fee (~0.05 TON) will be required.`
            : `This is a mock NFT with no on-chain contract address. Real NFT transfers require a valid TON contract address.`}
        </div>

        {error && <div className={styles.error}>{error}</div>}

        {txHash && (
          <div className={styles.success}>
            NFT sent! Transaction hash: {txHash.slice(0, 16)}...
          </div>
        )}

        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={sending || !contractAddress}
        >
          {!contractAddress
            ? 'Cannot send (mock NFT)'
            : sending
              ? 'Confirm in wallet...'
              : 'Send NFT'}
        </button>
      </div>
    </div>
  );
}
