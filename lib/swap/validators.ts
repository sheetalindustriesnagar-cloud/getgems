import { Address } from '@ton/ton';
import { AddressValidationResult, NetworkType } from './types';

// Regex patterns for address validation
const EVM_ADDRESS_REGEX = /^0x[a-fA-F0-9]{40}$/;
const BTC_ADDRESS_REGEX = /^(bc1[02-9ac-hj-np-z]{39,59}|1[1-9A-HJ-NP-Za-km-z]{25,34}|3[1-9A-HJ-NP-Za-km-z]{25,34})$/i;
const SOL_ADDRESS_REGEX = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const TRX_ADDRESS_REGEX = /^T[1-9A-HJ-NP-Za-km-z]{33}$/;
const TON_FRIENDLY_PATTERN = /^(EQ|UQ|kQ|0Q)[a-zA-Z0-9_-]{46}$/;
const TON_RAW_PATTERN = /^(-?[0-9]):[0-9a-fA-F]{64}$/;

/**
 * Validates a TON address (friendly EQ... / UQ... 48 chars or raw format 0:... 66 chars).
 * Performs both format inspection and cryptographic CRC checksum verification.
 */
export function validateTonAddress(address: string): AddressValidationResult {
  if (!address || typeof address !== 'string') {
    return { isValid: false, error: 'Toncoin address is required' };
  }

  const trimmed = address.trim();
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Toncoin address is required' };
  }

  // Pre-check basic structural formats to give informative errors
  const isFriendly = TON_FRIENDLY_PATTERN.test(trimmed);
  const isRaw = TON_RAW_PATTERN.test(trimmed);

  if (!isFriendly && !isRaw) {
    if (trimmed.startsWith('0x')) {
      return {
        isValid: false,
        error: 'Invalid TON address. EVM (0x) addresses cannot receive TON.',
      };
    }
    if (trimmed.length !== 48 && !trimmed.includes(':')) {
      return {
        isValid: false,
        error: `Invalid TON address length (${trimmed.length} characters). Friendly TON addresses must be 48 characters.`,
      };
    }
    return {
      isValid: false,
      error: 'Invalid TON address format. Must start with EQ, UQ, or raw format 0:...',
    };
  }

  // Verify full validity via TON SDK parser
  try {
    Address.parse(trimmed);
    return { isValid: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    if (message.toLowerCase().includes('checksum')) {
      return {
        isValid: false,
        error: 'Invalid TON address checksum. Please verify the characters.',
      };
    }
    return {
      isValid: false,
      error: 'Invalid TON address format.',
    };
  }
}

/**
 * Validates an EVM address (Ethereum, BNB Smart Chain, Polygon).
 * Format: 0x followed by 40 hex characters.
 */
export function validateEvmAddress(address: string): AddressValidationResult {
  if (!address || typeof address !== 'string') {
    return { isValid: false, error: 'Address is required' };
  }

  const trimmed = address.trim();
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Address is required' };
  }

  if (!trimmed.startsWith('0x')) {
    return { isValid: false, error: 'EVM address must start with 0x' };
  }

  if (trimmed.length !== 42) {
    return {
      isValid: false,
      error: `EVM address must be 42 characters (received ${trimmed.length})`,
    };
  }

  if (!EVM_ADDRESS_REGEX.test(trimmed)) {
    return {
      isValid: false,
      error: 'EVM address contains invalid non-hexadecimal characters',
    };
  }

  return { isValid: true };
}

/**
 * Validates a Bitcoin address.
 * Supported formats:
 * - Bech32 / SegWit / Taproot (bc1...)
 * - Legacy P2PKH (1...)
 * - P2SH (3...)
 */
export function validateBtcAddress(address: string): AddressValidationResult {
  if (!address || typeof address !== 'string') {
    return { isValid: false, error: 'Bitcoin address is required' };
  }

  const trimmed = address.trim();
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Bitcoin address is required' };
  }

  if (trimmed.startsWith('0x')) {
    return { isValid: false, error: 'Invalid Bitcoin address. 0x addresses are EVM.' };
  }

  if (!BTC_ADDRESS_REGEX.test(trimmed)) {
    return {
      isValid: false,
      error: 'Invalid Bitcoin address. Must be a valid Bech32 (bc1...), Legacy (1...), or P2SH (3...) address.',
    };
  }

  return { isValid: true };
}

/**
 * Validates a Solana address.
 * Format: Base58 string between 32 and 44 characters.
 */
export function validateSolAddress(address: string): AddressValidationResult {
  if (!address || typeof address !== 'string') {
    return { isValid: false, error: 'Solana address is required' };
  }

  const trimmed = address.trim();
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Solana address is required' };
  }

  if (trimmed.startsWith('0x')) {
    return { isValid: false, error: 'Invalid Solana address. 0x addresses are EVM.' };
  }

  if (trimmed.length < 32 || trimmed.length > 44) {
    return {
      isValid: false,
      error: `Solana address must be between 32 and 44 characters (received ${trimmed.length})`,
    };
  }

  if (!SOL_ADDRESS_REGEX.test(trimmed)) {
    return {
      isValid: false,
      error: 'Invalid Solana address. Must be a valid Base58 encoded string.',
    };
  }

  return { isValid: true };
}

/**
 * Validates a Tron address.
 * Format: Starts with 'T' and followed by 33 Base58 characters (34 characters total).
 */
export function validateTrxAddress(address: string): AddressValidationResult {
  if (!address || typeof address !== 'string') {
    return { isValid: false, error: 'Tron address is required' };
  }

  const trimmed = address.trim();
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Tron address is required' };
  }

  if (!trimmed.startsWith('T')) {
    return {
      isValid: false,
      error: 'Tron address must begin with the letter T.',
    };
  }

  if (trimmed.length !== 34) {
    return {
      isValid: false,
      error: `Tron address must be exactly 34 characters (received ${trimmed.length})`,
    };
  }

  if (!TRX_ADDRESS_REGEX.test(trimmed)) {
    return {
      isValid: false,
      error: 'Tron address contains invalid characters.',
    };
  }

  return { isValid: true };
}

/**
 * Validates a refund address according to the network type of the source token.
 */
export function validateRefundAddress(
  address: string,
  network: NetworkType
): AddressValidationResult {
  if (!address || typeof address !== 'string') {
    return { isValid: false, error: 'Refund address is required' };
  }

  const trimmed = address.trim();
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Refund address is required' };
  }

  switch (network) {
    case 'ethereum':
    case 'bsc':
    case 'polygon': {
      const res = validateEvmAddress(trimmed);
      if (!res.isValid) {
        return {
          isValid: false,
          error: `Invalid ${network.toUpperCase()} refund address: ${res.error}`,
        };
      }
      return { isValid: true };
    }

    case 'bitcoin': {
      const res = validateBtcAddress(trimmed);
      if (!res.isValid) {
        return {
          isValid: false,
          error: `Invalid Bitcoin refund address: ${res.error}`,
        };
      }
      return { isValid: true };
    }

    case 'solana': {
      const res = validateSolAddress(trimmed);
      if (!res.isValid) {
        return {
          isValid: false,
          error: `Invalid Solana refund address: ${res.error}`,
        };
      }
      return { isValid: true };
    }

    case 'tron': {
      const res = validateTrxAddress(trimmed);
      if (!res.isValid) {
        return {
          isValid: false,
          error: `Invalid Tron refund address: ${res.error}`,
        };
      }
      return { isValid: true };
    }

    case 'ton': {
      return validateTonAddress(trimmed);
    }

    default: {
      return { isValid: false, error: `Unsupported network: ${network}` };
    }
  }
}
