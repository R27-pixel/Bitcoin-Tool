/**
 * Bech32 (BIP173, used by SegWit v0) and Bech32m (BIP350, used by
 * Taproot / SegWit v1+) decoding with full checksum verification.
 */

const CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l'
const CHARSET_MAP = Object.fromEntries([...CHARSET].map((c, i) => [c, i]))

const BECH32_CONST = 1
const BECH32M_CONST = 0x2bc830a3

function polymod(values) {
  const GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3]
  let chk = 1
  for (const v of values) {
    const top = chk >>> 25
    chk = ((chk & 0x1ffffff) << 5) ^ v
    for (let i = 0; i < 5; i++) {
      if ((top >>> i) & 1) chk ^= GEN[i]
    }
  }
  return chk
}

function hrpExpand(hrp) {
  const out = []
  for (const c of hrp) out.push(c.charCodeAt(0) >>> 5)
  out.push(0)
  for (const c of hrp) out.push(c.charCodeAt(0) & 31)
  return out
}

/**
 * Decodes a bech32/bech32m string.
 * Returns { hrp, version, program, encoding } or null if invalid.
 */
export function bech32Decode(input) {
  if (!input || input.length < 8 || input.length > 90) return null
  if (input !== input.toLowerCase() && input !== input.toUpperCase()) return null
  const lower = input.toLowerCase()

  const sep = lower.lastIndexOf('1')
  if (sep < 1 || sep + 7 > lower.length) return null

  const hrp = lower.slice(0, sep)
  const dataPart = lower.slice(sep + 1)
  if (![...dataPart].every((c) => c in CHARSET_MAP)) return null

  const values = [...dataPart].map((c) => CHARSET_MAP[c])
  const checksumVal = polymod([...hrpExpand(hrp), ...values])

  let encoding
  if (checksumVal === BECH32_CONST) {
    encoding = 'bech32'
  } else if (checksumVal === BECH32M_CONST) {
    encoding = 'bech32m'
  } else {
    return null
  }

  const witnessVersion = values[0]
  const dataValues = values.slice(1, -6) // strip witness-version byte + 6 checksum chars

  const program = convertBits(dataValues, 5, 8, false)
  if (!program) return null

  // BIP141 / BIP350 program length & version-encoding rules
  if (witnessVersion === 0 && encoding !== 'bech32') return null
  if (witnessVersion !== 0 && encoding !== 'bech32m') return null
  if (witnessVersion > 16) return null
  if (program.length < 2 || program.length > 40) return null
  if (witnessVersion === 0 && program.length !== 20 && program.length !== 32) return null

  return { hrp, version: witnessVersion, program, encoding }
}

function convertBits(data, fromBits, toBits, pad) {
  let acc = 0
  let bits = 0
  const out = []
  const maxv = (1 << toBits) - 1

  for (const value of data) {
    if (value < 0 || value >> fromBits !== 0) return null
    acc = (acc << fromBits) | value
    bits += fromBits
    while (bits >= toBits) {
      bits -= toBits
      out.push((acc >> bits) & maxv)
    }
  }

  if (pad) {
    if (bits > 0) out.push((acc << (toBits - bits)) & maxv)
  } else if (bits >= fromBits || ((acc << (toBits - bits)) & maxv)) {
    return null
  }

  return out
}
