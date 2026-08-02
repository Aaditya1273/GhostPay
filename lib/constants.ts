/**
 * constants — Single source of truth for all GhostPay shared constants.
 *
 * Every hook, service, and page must import from here rather than
 * duplicating constant values locally. This file is the canonical
 * reference for Sui object IDs, package IDs, coin types, and URLs.
 *
 * ── Network awareness ─────────────────────────────────────────────
 * All values switch automatically based on NEXT_PUBLIC_SUI_NETWORK_NAME.
 * Set it to "mainnet" or "testnet" in your .env file.
 *
 * ── Verification ──────────────────────────────────────────────────
 * Testnet addresses verified via `sui client object` (2026-06-25).
 * Mainnet DeepBook addresses from https://docs.deepbook.xyz/deepbook-v3
 */

const NETWORK = process.env.NEXT_PUBLIC_SUI_NETWORK_NAME ?? "testnet";
const IS_MAINNET = NETWORK === "mainnet";

// ── Sui System Objects ────────────────────────────────────────────

/** Sui Clock shared object ID (same on all networks). */
export const CLOCK_ID = "0x6";

// ── GhostPay Package ──────────────────────────────────────────────

/** GhostPayState shared object — created during publish. */
export const GHOSTPAY_STATE_ID =
  process.env.NEXT_PUBLIC_GHOSTPAY_STATE_ID ||
  "0xa999ea23000b023e811abf25625c2a5fbe42cb4db4748bb61c8aac9c1d056ce1";

// ── DeepBook V3 ───────────────────────────────────────────────────

/**
 * DeepBook V3 Package ID — network-aware.
 * Testnet: verified on-chain (2026-06-25).
 * Mainnet: from https://docs.deepbook.xyz/deepbook-v3/deployments
 */
export const DEEPBOOK_PACKAGE_ID = IS_MAINNET
  ? "0x2c8d603bc51326b8c13cef9dd07031a408a48dddb541963357661df5d3204809"
  : "0x22be4cade64bf2d02412c7e8d0e8beea2f78828b948118d46735315409371a3c";

/**
 * SUI coin type (same on all networks).
 */
export const SUI_COIN =
  "0x0000000000000000000000000000000000000000000000000000000000000002::sui::SUI";

/**
 * USDC coin type — network-aware.
 *
 * Testnet: DBUSDC (DeepBook test USDC)
 * Mainnet: Circle USDC (the real stablecoin)
 *
 * ⚠️ These are DIFFERENT types. DeepBook mainnet pools use native USDC.
 */
export const DBUSDC_COIN = IS_MAINNET
  ? "0xdba34672e30cb065b1f93e3ab55318768fd6fef66c15942c9f7cb846e2f900e7::usdc::USDC"
  : "0xf7152c05930480cd740d7311b5b8b45c6f488e3a53a11c3f74a6fac36a52e0d7::DBUSDC::DBUSDC";

/**
 * DEEP governance token coin type — network-aware.
 */
export const DEEP_COIN = IS_MAINNET
  ? "0xdeeb7a4662eec9f2f3def03fb937a663dddaa2e215b8078a284d026b7946501::deep::DEEP"
  : "0x36dbef866a1d62bf7328989a10fb2f07d769f4ee587c0de4a0a256e57e0a58a8::deep::DEEP";

// ── DeepBook Pool IDs ─────────────────────────────────────────────

/**
 * SUI/USDC pool ID — network-aware.
 */
export const POOL_SUI_USDC = IS_MAINNET
  ? "0xe05dafb5133bcffb8d59f4e12465dc0e9faeaa05e3e342a08fe135800e3e4407"
  : "0x1c19362ca52b8ffd7a33cee805a67d40f31e6ba303753fd3a4cfdfacea7163a5";

/**
 * DEEP/SUI pool ID — network-aware.
 */
export const POOL_DEEP_SUI = IS_MAINNET
  ? "0xb663828d6217467c8a1838a03793da896cbe745b150ebd57d82f814ca579fc22"
  : "0x48c95963e9eac37a316b7ae04a0deb761bcdcc2b67912374d6036e7f0e9bae9f";

/**
 * DEEP/USDC pool ID — network-aware.
 */
export const POOL_DEEP_USDC = IS_MAINNET
  ? "0xf948981b806057580f91622417534f491da5f61aeaf33d0ed8e4d5f653de791"
  : "0xe86b991f8632217505fd859445f9803967ac84a9d4a1219065bf191fcb74b622";

// ── Walrus ────────────────────────────────────────────────────────

/**
 * Walrus publisher HTTP endpoint — network-aware.
 * ⚠️ For production mainnet, consider running a dedicated publisher for SLA guarantees.
 */
export const WALRUS_PUBLISHER_URL = IS_MAINNET
  ? (process.env.NEXT_PUBLIC_WALRUS_PUBLISHER_URL || "https://publisher.walrus.space")
  : "https://publisher.walrus-testnet.walrus.space";

/**
 * Walrus aggregator HTTP endpoint — network-aware.
 */
export const WALRUS_AGGREGATOR_URL = IS_MAINNET
  ? (process.env.NEXT_PUBLIC_WALRUS_AGGREGATOR_URL || "https://aggregator.walrus.space")
  : "https://aggregator.walrus-testnet.walrus.space";

// ── SEAL ──────────────────────────────────────────────────────────

/**
 * SEAL package ID — network-aware.
 * Mainnet values will be updated when SEAL launches on mainnet.
 */
export const SEAL_PACKAGE_ID = IS_MAINNET
  ? (process.env.NEXT_PUBLIC_SEAL_PACKAGE_ID || "0xdccbeb87767be2b2346af5575eb139807205e4c23ec53dc616f951fe1d814112")
  : "0xdccbeb87767be2b2346af5575eb139807205e4c23ec53dc616f951fe1d814112";

/** SEAL key server configuration — network-aware. */
export const SEAL_KEY_SERVER_OBJECT_ID = IS_MAINNET
  ? (process.env.NEXT_PUBLIC_SEAL_KEY_SERVER_OBJECT_ID || "0xb012378c9f3799fb5b1a7083da74a4069e3c3f1c93de0b27212a5799ce1e1e98")
  : "0xb012378c9f3799fb5b1a7083da74a4069e3c3f1c93de0b27212a5799ce1e1e98";

/** SEAL aggregator URL — network-aware. */
export const SEAL_AGGREGATOR_URL = IS_MAINNET
  ? (process.env.NEXT_PUBLIC_SEAL_AGGREGATOR_URL || "https://seal-aggregator.mystenlabs.com")
  : "https://seal-aggregator-testnet.mystenlabs.com";

