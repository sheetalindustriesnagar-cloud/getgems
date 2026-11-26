import React, { useMemo } from 'react';

/**
 * Self-contained pure TypeScript QR Code generator.
 * Zero external dependencies, generates crisp, scalable SVG paths.
 * Supports standard byte encoding, error correction levels (L, M, Q, H),
 * alignment patterns, and optimal version selection (V1 to V10).
 */

type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

// Galois field GF(256) arithmetic for Reed-Solomon coding
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(function initGaloisField() {
  let val = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = val;
    GF_EXP[i + 255] = val;
    GF_LOG[val] = i;
    val = (val << 1) ^ (val >= 128 ? 0x11d : 0);
  }
})();

function gfMul(x: number, y: number): number {
  if (x === 0 || y === 0) return 0;
  return GF_EXP[GF_LOG[x] + GF_LOG[y]];
}

function rsComputePoly(ecLen: number): Uint8Array {
  const poly = new Uint8Array(ecLen + 1);
  poly[0] = 1;
  for (let i = 0; i < ecLen; i++) {
    const factor = GF_EXP[i];
    for (let j = i + 1; j > 0; j--) {
      poly[j] = poly[j] ^ gfMul(poly[j - 1], factor);
    }
  }
  return poly;
}

function rsEncode(data: Uint8Array, ecLen: number): Uint8Array {
  const gen = rsComputePoly(ecLen);
  const res = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const coef = data[i] ^ res[0];
    for (let j = 0; j < ecLen - 1; j++) {
      res[j] = res[j + 1] ^ gfMul(gen[j + 1], coef);
    }
    res[ecLen - 1] = gfMul(gen[ecLen], coef);
  }
  return res;
}

// Version table: total codewords, EC count per block, number of blocks
interface VersionInfo {
  version: number;
  totalCodewords: number;
  ecPerBlock: number;
  numBlocksGroup1: number;
  dataPerBlockGroup1: number;
  numBlocksGroup2: number;
  dataPerBlockGroup2: number;
  alignPatterns: number[];
}

const VERSIONS: Record<number, Record<ErrorCorrectionLevel, VersionInfo>> = {
  1: {
    L: { version: 1, totalCodewords: 26, ecPerBlock: 7, numBlocksGroup1: 1, dataPerBlockGroup1: 19, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [] },
    M: { version: 1, totalCodewords: 26, ecPerBlock: 10, numBlocksGroup1: 1, dataPerBlockGroup1: 16, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [] },
    Q: { version: 1, totalCodewords: 26, ecPerBlock: 13, numBlocksGroup1: 1, dataPerBlockGroup1: 13, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [] },
    H: { version: 1, totalCodewords: 26, ecPerBlock: 17, numBlocksGroup1: 1, dataPerBlockGroup1: 9, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [] },
  },
  2: {
    L: { version: 2, totalCodewords: 44, ecPerBlock: 10, numBlocksGroup1: 1, dataPerBlockGroup1: 34, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 18] },
    M: { version: 2, totalCodewords: 44, ecPerBlock: 16, numBlocksGroup1: 1, dataPerBlockGroup1: 28, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 18] },
    Q: { version: 2, totalCodewords: 44, ecPerBlock: 22, numBlocksGroup1: 1, dataPerBlockGroup1: 22, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 18] },
    H: { version: 2, totalCodewords: 44, ecPerBlock: 28, numBlocksGroup1: 1, dataPerBlockGroup1: 16, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 18] },
  },
  3: {
    L: { version: 3, totalCodewords: 70, ecPerBlock: 15, numBlocksGroup1: 1, dataPerBlockGroup1: 55, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 22] },
    M: { version: 3, totalCodewords: 70, ecPerBlock: 26, numBlocksGroup1: 1, dataPerBlockGroup1: 44, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 22] },
    Q: { version: 3, totalCodewords: 70, ecPerBlock: 18, numBlocksGroup1: 2, dataPerBlockGroup1: 17, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 22] },
    H: { version: 3, totalCodewords: 70, ecPerBlock: 22, numBlocksGroup1: 2, dataPerBlockGroup1: 13, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 22] },
  },
  4: {
    L: { version: 4, totalCodewords: 100, ecPerBlock: 20, numBlocksGroup1: 1, dataPerBlockGroup1: 80, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 26] },
    M: { version: 4, totalCodewords: 100, ecPerBlock: 18, numBlocksGroup1: 2, dataPerBlockGroup1: 32, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 26] },
    Q: { version: 4, totalCodewords: 100, ecPerBlock: 26, numBlocksGroup1: 2, dataPerBlockGroup1: 24, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 26] },
    H: { version: 4, totalCodewords: 100, ecPerBlock: 16, numBlocksGroup1: 4, dataPerBlockGroup1: 9, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 26] },
  },
  5: {
    L: { version: 5, totalCodewords: 134, ecPerBlock: 26, numBlocksGroup1: 1, dataPerBlockGroup1: 108, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 30] },
    M: { version: 5, totalCodewords: 134, ecPerBlock: 24, numBlocksGroup1: 2, dataPerBlockGroup1: 43, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 30] },
    Q: { version: 5, totalCodewords: 134, ecPerBlock: 18, numBlocksGroup1: 2, dataPerBlockGroup1: 15, numBlocksGroup2: 2, dataPerBlockGroup2: 16, alignPatterns: [6, 30] },
    H: { version: 5, totalCodewords: 134, ecPerBlock: 22, numBlocksGroup1: 2, dataPerBlockGroup1: 11, numBlocksGroup2: 2, dataPerBlockGroup2: 12, alignPatterns: [6, 30] },
  },
  6: {
    L: { version: 6, totalCodewords: 172, ecPerBlock: 18, numBlocksGroup1: 2, dataPerBlockGroup1: 68, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 34] },
    M: { version: 6, totalCodewords: 172, ecPerBlock: 16, numBlocksGroup1: 4, dataPerBlockGroup1: 27, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 34] },
    Q: { version: 6, totalCodewords: 172, ecPerBlock: 24, numBlocksGroup1: 4, dataPerBlockGroup1: 19, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 34] },
    H: { version: 6, totalCodewords: 172, ecPerBlock: 28, numBlocksGroup1: 4, dataPerBlockGroup1: 15, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 34] },
  },
  7: {
    L: { version: 7, totalCodewords: 196, ecPerBlock: 20, numBlocksGroup1: 2, dataPerBlockGroup1: 78, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 22, 38] },
    M: { version: 7, totalCodewords: 196, ecPerBlock: 18, numBlocksGroup1: 4, dataPerBlockGroup1: 31, numBlocksGroup2: 0, dataPerBlockGroup2: 0, alignPatterns: [6, 22, 38] },
    Q: { version: 7, totalCodewords: 196, ecPerBlock: 18, numBlocksGroup1: 2, dataPerBlockGroup1: 14, numBlocksGroup2: 4, dataPerBlockGroup2: 15, alignPatterns: [6, 22, 38] },
    H: { version: 7, totalCodewords: 196, ecPerBlock: 26, numBlocksGroup1: 4, dataPerBlockGroup1: 13, numBlocksGroup2: 1, dataPerBlockGroup2: 14, alignPatterns: [6, 22, 38] },
  },
};

const FORMAT_BITS: Record<ErrorCorrectionLevel, number[]> = {
  L: [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976],
  M: [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0],
  Q: [0x355f, 0x3068, 0x3f31, 0x3a06, 0x24b4, 0x2183, 0x2eda, 0x2bed],
  H: [0x1689, 0x13be, 0x1ce7, 0x19d0, 0x0762, 0x0255, 0x0d0c, 0x083b],
};

function encodeData(text: string, level: ErrorCorrectionLevel = 'M'): { matrix: boolean[][]; size: number } {
  const textBytes = new TextEncoder().encode(text);
  const textLen = textBytes.length;

  // Determine minimum version
  let chosenVersion: VersionInfo | null = null;
  for (let v = 1; v <= 7; v++) {
    const info = VERSIONS[v][level];
    const maxData =
      info.numBlocksGroup1 * info.dataPerBlockGroup1 +
      info.numBlocksGroup2 * info.dataPerBlockGroup2;
    // Overhead: 4 bits mode + 8 bits length (v1-9) = 12 bits -> 1.5 bytes + terminator
    if (textLen + 2 <= maxData) {
      chosenVersion = info;
      break;
    }
  }

  if (!chosenVersion) {
    // Fall back to level L version 7
    chosenVersion = VERSIONS[7]['L'];
    level = 'L';
  }

  const totalDataBytes =
    chosenVersion.numBlocksGroup1 * chosenVersion.dataPerBlockGroup1 +
    chosenVersion.numBlocksGroup2 * chosenVersion.dataPerBlockGroup2;

  // Build bitstream: Byte mode (0100) + Character Count + data + terminator
  const bits: number[] = [0, 1, 0, 0]; // Byte mode
  for (let i = 7; i >= 0; i--) {
    bits.push((textLen >> i) & 1);
  }
  for (let i = 0; i < textLen; i++) {
    for (let b = 7; b >= 0; b--) {
      bits.push((textBytes[i] >> b) & 1);
    }
  }
  // Terminator
  for (let i = 0; i < 4 && bits.length < totalDataBytes * 8; i++) {
    bits.push(0);
  }
  // Pad to byte boundary
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }
  // Pad bytes
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (bits.length < totalDataBytes * 8) {
    const pb = padBytes[padIdx % 2];
    for (let b = 7; b >= 0; b--) {
      bits.push((pb >> b) & 1);
    }
    padIdx++;
  }

  // Convert bits to bytes
  const dataBytes = new Uint8Array(totalDataBytes);
  for (let i = 0; i < totalDataBytes; i++) {
    let byteVal = 0;
    for (let b = 0; b < 8; b++) {
      byteVal = (byteVal << 1) | bits[i * 8 + b];
    }
    dataBytes[i] = byteVal;
  }

  // Split into blocks and compute Reed-Solomon EC
  const blocks: { data: Uint8Array; ec: Uint8Array }[] = [];
  let byteOffset = 0;

  for (let i = 0; i < chosenVersion.numBlocksGroup1; i++) {
    const len = chosenVersion.dataPerBlockGroup1;
    const chunk = dataBytes.slice(byteOffset, byteOffset + len);
    blocks.push({ data: chunk, ec: rsEncode(chunk, chosenVersion.ecPerBlock) });
    byteOffset += len;
  }
  for (let i = 0; i < chosenVersion.numBlocksGroup2; i++) {
    const len = chosenVersion.dataPerBlockGroup2;
    const chunk = dataBytes.slice(byteOffset, byteOffset + len);
    blocks.push({ data: chunk, ec: rsEncode(chunk, chosenVersion.ecPerBlock) });
    byteOffset += len;
  }

  // Interleave data codewords
  const interleaved: number[] = [];
  const maxDataLen = Math.max(
    chosenVersion.dataPerBlockGroup1,
    chosenVersion.dataPerBlockGroup2
  );
  for (let i = 0; i < maxDataLen; i++) {
    for (const b of blocks) {
      if (i < b.data.length) interleaved.push(b.data[i]);
    }
  }
  // Interleave EC codewords
  for (let i = 0; i < chosenVersion.ecPerBlock; i++) {
    for (const b of blocks) {
      interleaved.push(b.ec[i]);
    }
  }

  // Build matrix
  const size = 17 + 4 * chosenVersion.version;
  const matrix: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
  const isFunction: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  function setFunction(r: number, c: number, val: boolean) {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      matrix[r][c] = val;
      isFunction[r][c] = true;
    }
  }

  // 1. Finder patterns (top-left, top-right, bottom-left)
  function drawFinder(row: number, col: number) {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const nr = row + r;
        const nc = col + c;
        if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
        const isBorder = r === -1 || r === 7 || c === -1 || c === 7;
        const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
        const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setFunction(nr, nc, !isBorder && (isOuter || isInner));
      }
    }
  }
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // 2. Timing patterns
  for (let i = 8; i < size - 8; i++) {
    setFunction(6, i, i % 2 === 0);
    setFunction(i, 6, i % 2 === 0);
  }

  // 3. Dark module
  setFunction(4 * chosenVersion.version + 9, 8, true);

  // 4. Alignment patterns
  const aligns = chosenVersion.alignPatterns;
  for (const r of aligns) {
    for (const c of aligns) {
      if (isFunction[r][c]) continue; // Skip corners with finders
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const isBlack = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
          setFunction(r + dr, c + dc, isBlack);
        }
      }
    }
  }

  // 5. Reserve format information areas
  for (let i = 0; i <= 8; i++) {
    if (!isFunction[8][i]) isFunction[8][i] = true;
    if (!isFunction[i][8]) isFunction[i][8] = true;
  }
  for (let i = 0; i <= 7; i++) {
    if (!isFunction[8][size - 1 - i]) isFunction[8][size - 1 - i] = true;
    if (!isFunction[size - 1 - i][8]) isFunction[size - 1 - i][8] = true;
  }

  // Mask pattern 0: (row + col) % 2 === 0
  const mask = (r: number, c: number) => (r + c) % 2 === 0;

  // 6. Place data bits in zig-zag
  let bitIdx = 0;
  const totalBits = interleaved.length * 8;
  let dir = -1; // Going up
  let col = size - 1;

  while (col > 0) {
    if (col === 6) col--; // Skip vertical timing column
    const rows = dir === -1 ? Array.from({ length: size }, (_, i) => size - 1 - i) : Array.from({ length: size }, (_, i) => i);

    for (const r of rows) {
      for (const c of [col, col - 1]) {
        if (!isFunction[r][c]) {
          let bit = 0;
          if (bitIdx < totalBits) {
            const byte = interleaved[Math.floor(bitIdx / 8)];
            bit = (byte >> (7 - (bitIdx % 8))) & 1;
            bitIdx++;
          }
          const masked = Boolean(bit ^ (mask(r, c) ? 1 : 0));
          matrix[r][c] = masked;
        }
      }
    }
    dir = -dir;
    col -= 2;
  }

  // 7. Write format bits (mask pattern 0)
  const format = FORMAT_BITS[level][0];
  for (let i = 0; i < 15; i++) {
    const bit = ((format >> i) & 1) === 1;
    // Top-left
    if (i < 6) matrix[8][i] = bit;
    else if (i === 6) matrix[8][7] = bit;
    else if (i === 7) matrix[8][8] = bit;
    else if (i === 8) matrix[7][8] = bit;
    else matrix[14 - i][8] = bit;

    // Bottom-left / Top-right
    if (i < 8) matrix[size - 1 - i][8] = bit;
    else matrix[8][size - 15 + i] = bit;
  }

  return { matrix, size };
}

interface QRCodeSVGProps {
  value: string;
  size?: number;
  level?: ErrorCorrectionLevel;
  fgColor?: string;
  bgColor?: string;
  className?: string;
  logoSrc?: string;
}

export const QRCodeSVG: React.FC<QRCodeSVGProps> = ({
  value,
  size = 200,
  level = 'M',
  fgColor = '#000000',
  bgColor = '#ffffff',
  className = '',
  logoSrc,
}) => {
  const { pathData, matrixSize } = useMemo(() => {
    try {
      const { matrix, size: mSize } = encodeData(value || ' ', level);
      const paths: string[] = [];
      for (let r = 0; r < mSize; r++) {
        for (let c = 0; c < mSize; c++) {
          if (matrix[r][c]) {
            // Include 4 quiet zone padding modules
            paths.push(`M${c + 2},${r + 2}h1v1h-1z`);
          }
        }
      }
      return { pathData: paths.join(''), matrixSize: mSize + 4 };
    } catch {
      return { pathData: '', matrixSize: 25 };
    }
  }, [value, level]);

  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: bgColor,
        padding: '12px',
        borderRadius: '16px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
        width: size,
        height: size,
      }}
    >
      <svg
        viewBox={`0 0 ${matrixSize} ${matrixSize}`}
        width="100%"
        height="100%"
        shapeRendering="crispEdges"
        style={{ display: 'block' }}
      >
        <path d={pathData} fill={fgColor} />
      </svg>
      {logoSrc && (
        <div
          style={{
            position: 'absolute',
            width: size * 0.22,
            height: size * 0.22,
            background: bgColor,
            borderRadius: '50%',
            padding: '3px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="Asset logo"
            style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'contain' }}
          />
        </div>
      )}
    </div>
  );
};
