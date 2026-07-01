import { Address, Cell } from '@ton/ton';

const TONCENTER_V2 = 'https://toncenter.com/api/v2/jsonRPC';

async function rpcCall(method: string, params: Record<string, unknown>) {
  const res = await fetch(TONCENTER_V2, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: '1',
      method,
      params,
    }),
  });
  const text = await res.text();
  let data: any;
  try {
    data = JSON.parse(text);
  } catch {
    console.error('[ton-client] rpcCall - non-JSON response:', res.status, text.slice(0, 200));
    throw new Error('Non-JSON response: ' + text.slice(0, 200));
  }
  if (!data.ok) {
    console.error('[ton-client] rpcCall - error response:', data);
    throw new Error(data.error || 'RPC returned not ok');
  }
  return data.result;
}

function addrToRaw(friendly: string): string {
  return Address.parse(friendly).toRawString();
}

function parseStackAddress(item: [string, string]): string | null {
  if (item[0] === 'num') {
    const val = item[1];
    if (val === '-1' || val === '0') return null;
    const hex = BigInt(val).toString(16).padStart(64, '0');
    return `0:${hex}`;
  }
  if (item[0] === 'tvm.Cell' || item[0] === 'tvm.Slice') {
    try {
      const buf = Buffer.from(item[1], 'base64');
      const cell = Cell.fromBoc(buf)[0];
      const slice = cell.beginParse();
      const addr = slice.loadMaybeAddress();
      return addr ? addr.toString() : null;
    } catch {
      return null;
    }
  }
  return null;
}

export async function getNftOwner(nftAddress: string): Promise<string | null> {
  try {
    const raw = addrToRaw(nftAddress);
    console.error('[ton-client] getNftOwner - raw:', raw);
    const result = await rpcCall('runGetMethod', {
      address: raw,
      method: 'get_nft_data',
      stack: [],
    });

    console.error('[ton-client] getNftOwner - exit_code:', result.exit_code);
    if (result.exit_code !== 0) {
      console.error('[ton-client] getNftOwner - non-zero exit code');
      return null;
    }

    const stack: [string, string][] = result.stack;
    console.error('[ton-client] getNftOwner - stack length:', stack.length);
    if (stack.length < 4) {
      console.error('[ton-client] getNftOwner - stack too short');
      return null;
    }

    const owner = parseStackAddress(stack[3]!);
    console.error('[ton-client] getNftOwner - parsed owner:', owner);
    return owner;
  } catch (e) {
    console.error('[ton-client] getNftOwner - error:', e instanceof Error ? e.message : e);
    return null;
  }
}

export async function getNftMetadata(nftAddress: string): Promise<{
  name: string;
  image: string;
  owner: string | null;
  collection: string | null;
} | null> {
  try {
    const raw = addrToRaw(nftAddress);
    const result = await rpcCall('runGetMethod', {
      address: raw,
      method: 'get_nft_data',
      stack: [],
    });

    if (result.exit_code !== 0) return null;

    const stack: [string, string][] = result.stack;

    const collection = parseStackAddress(stack[2]!);
    const owner = parseStackAddress(stack[3]!);

    let name: string | null = null;
    let image = '';

    // Try tonapi.io first — handles all NFT types correctly
    try {
      const apiRes = await fetch(`https://tonapi.io/v2/nfts/${raw}`, {
        headers: { Accept: 'application/json' },
      });
      if (apiRes.ok) {
        const nftData = await apiRes.json();
        name = nftData.metadata?.name || null;
        image = nftData.metadata?.image || '';
      }
    } catch {}

    // Fallback: manual content parsing
    if (!name) {
      const contentItem = stack[4];
      if (contentItem && contentItem[0] !== 'num') {
        try {
          const cell = Cell.fromBoc(Buffer.from(contentItem[1], 'base64'))[0];
          const slice = cell.beginParse();
          if (slice.remainingBits >= 8) {
            const contentType = slice.loadUint(8);
            if (contentType === 0x01) {
              const uri = slice.loadStringTail();
              const metaRes = await fetch(uri);
              const meta = await metaRes.json();
              name = meta.name || null;
              image = meta.image || '';
            } else {
              // Some NFTs (e.g., Telegram Usernames) don't have a 0x01 prefix.
              // Try reading the remaining data as a URL directly.
              try {
                const rawStr = slice.loadStringTail();
                const metaRes = await fetch(rawStr);
                if (metaRes.ok) {
                  const meta = await metaRes.json();
                  name = meta.name || null;
                  image = meta.image || '';
                }
              } catch {}
            }
          }
        } catch {}
      }
    }

    return { name: name || 'Unknown NFT', image, owner, collection };
  } catch {
    return null;
  }
}

export function parseRawAddress(addr: string): string {
  return addrToRaw(addr);
}

export interface NftItem {
  address: string;
  name: string;
  image: string;
  collectionName: string | null;
}

export async function getNftsByOwner(walletAddress: string): Promise<NftItem[]> {
  try {
    const raw = addrToRaw(walletAddress);
    const url = `https://tonapi.io/v2/accounts/${raw}/nfts?limit=100&offset=0`;
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return [];
    const data = await res.json();
    const items: NftItem[] = [];
    for (const item of data.nft_items || []) {
      const image = item.previews?.[0]?.url || item.metadata?.image || '';
      const name = item.metadata?.name || 'Unknown NFT';
      items.push({
        address: item.address,
        name,
        image,
        collectionName: item.collection?.name || null,
      });
    }
    return items;
  } catch {
    return [];
  }
}
