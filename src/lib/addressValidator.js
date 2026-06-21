import { base58CheckDecode } from './crypto/base58.js'
import { bech32Decode } from './crypto/bech32.js'

const BASE58_VERSIONS = {
  0x00: { type: 'P2PKH', label: 'Legacy', network: 'mainnet' },
  0x05: { type: 'P2SH', label: 'P2SH (SegWit-wrapped or script)', network: 'mainnet' },
  0x6f: { type: 'P2PKH', label: 'Legacy (testnet)', network: 'testnet' },
  0xc4: { type: 'P2SH', label: 'P2SH (testnet)', network: 'testnet' },
}

const HRP_NETWORKS = {
  bc: 'mainnet',
  tb: 'testnet / signet',
  bcrt: 'regtest',
}

/**
 * Validates a Bitcoin address with real checksum verification —
 * Base58Check (double SHA-256) for legacy/P2SH, Bech32/Bech32m
 * (BIP173/BIP350) for native SegWit and Taproot. No network calls.
 */
export function validateAddress(rawInput) {
  const input = (rawInput ?? '').trim()

  if (!input) {
    return { valid: false, reason: 'empty' }
  }

  // Detect base58 prefix but with potentially invalid characters
  if (/^[13mn2]/.test(input)) {
    const invalidBase58Chars = [...input].filter((c) => !'123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'.includes(c))
    if (invalidBase58Chars.length > 0) {
      return {
        valid: false,
        reason: 'invalid_characters',
        message: `Address contains characters not allowed in Base58: ${Array.from(new Set(invalidBase58Chars)).join(', ')}`
      }
    }
  }

  // --- Base58 family: Legacy (1...) and P2SH (3...) ---
  if (/^[13mn2][a-km-zA-HJ-NP-Z1-9]{24,34}$/.test(input)) {
    const decoded = base58CheckDecode(input)
    if (!decoded) {
      return { valid: false, reason: 'checksum', message: 'Base58Check checksum does not match.' }
    }
    const meta = BASE58_VERSIONS[decoded.version]
    if (!meta) {
      return { valid: false, reason: 'version', message: `Unrecognized version byte (0x${decoded.version.toString(16)}).` }
    }
    if (decoded.payload.length !== 20) {
      return { valid: false, reason: 'length', message: 'Payload is not a 20-byte hash160.' }
    }
    return {
      valid: true,
      format: 'Base58Check',
      type: meta.type,
      label: meta.label,
      network: meta.network,
      hash160: bytesToHex(decoded.payload),
    }
  }

  // Detect Bech32 prefix but check for invalid character sets in the data portion
  const lower = input.toLowerCase()
  if (lower.startsWith('bc1') || lower.startsWith('tb1') || lower.startsWith('bcrt1')) {
    const sep = lower.lastIndexOf('1')
    if (sep > 0 && sep + 7 <= lower.length) {
      const dataPart = lower.slice(sep + 1)
      const invalidBech32Chars = [...dataPart].filter((c) => !'qpzry9x8gf2tvdw0s3jn54khce6mua7l'.includes(c))
      if (invalidBech32Chars.length > 0) {
        return {
          valid: false,
          reason: 'invalid_characters',
          message: `Address contains characters not allowed in Bech32: ${Array.from(new Set(invalidBech32Chars)).join(', ')} (note: 'b', 'i', 'o', '1' are forbidden in witness data)`
        }
      }
    }
  }

  // --- Bech32 / Bech32m family: Native SegWit and Taproot ---
  if (/^[a-zA-Z]{2,4}1[a-zA-HJ-NP-Z0-9]{6,}$/.test(input)) {
    const decoded = bech32Decode(input)
    if (!decoded) {
      return { valid: false, reason: 'checksum', message: 'Bech32/Bech32m checksum does not match, or witness rules were violated.' }
    }
    const network = HRP_NETWORKS[decoded.hrp] ?? `unknown HRP "${decoded.hrp}"`
    const type = decoded.version === 0
      ? (decoded.program.length === 20 ? 'P2WPKH' : 'P2WSH')
      : decoded.version === 1
        ? 'P2TR'
        : `Witness v${decoded.version}`
    const label = decoded.version === 0
      ? 'Native SegWit'
      : decoded.version === 1
        ? 'Taproot'
        : `Future SegWit version ${decoded.version}`

    return {
      valid: true,
      format: decoded.encoding === 'bech32m' ? 'Bech32m' : 'Bech32',
      type,
      label,
      network,
      witnessVersion: decoded.version,
      program: bytesToHex(decoded.program),
    }
  }

  return { valid: false, reason: 'format', message: 'Does not match any known Bitcoin address format (should start with 1, 3, bc1, or tb1).' }
}

function bytesToHex(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('')
}
