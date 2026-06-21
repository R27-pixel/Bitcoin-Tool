import { sha256d } from './sha256.js'

const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
const ALPHABET_MAP = Object.fromEntries([...ALPHABET].map((c, i) => [c, i]))

/** Decodes a Base58 string into raw bytes (no checksum handling). */
export function base58Decode(input) {
  if (!input || [...input].some((c) => !(c in ALPHABET_MAP))) return null

  let num = 0n
  for (const char of input) {
    num = num * 58n + BigInt(ALPHABET_MAP[char])
  }

  // Convert big int to bytes
  let hex = num.toString(16)
  if (hex.length % 2) hex = '0' + hex
  let bytes = hex === '0' ? new Uint8Array() : Uint8Array.from(
    hex.match(/.{1,2}/g)?.map((b) => parseInt(b, 16)) ?? []
  )

  // Restore leading zero bytes represented by leading '1' characters
  let leadingZeros = 0
  for (const char of input) {
    if (char === '1') leadingZeros++
    else break
  }
  if (leadingZeros > 0) {
    const padded = new Uint8Array(leadingZeros + bytes.length)
    padded.set(bytes, leadingZeros)
    bytes = padded
  }

  return bytes
}

/**
 * Decodes a Base58Check string and verifies its checksum.
 * Returns { version, payload } on success, or null on failure.
 */
export function base58CheckDecode(input) {
  const bytes = base58Decode(input)
  if (!bytes || bytes.length < 5) return null

  const payload = bytes.slice(0, -4)
  const checksum = bytes.slice(-4)
  const expected = sha256d(payload).slice(0, 4)

  for (let i = 0; i < 4; i++) {
    if (checksum[i] !== expected[i]) return null
  }

  return { version: payload[0], payload: payload.slice(1) }
}
