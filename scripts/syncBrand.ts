/**
 * Pull this product's logo kit from the Omni catalog into `public/brand`.
 *
 * omni-api owns every product logo. Instead of keeping its own copies, the app
 * syncs the kit (mark, favicon, app icons, `brand.json`) and commits it, so
 * builds never touch the network. The favicon and apple-touch-icon links and
 * the header mark read from `/brand/...`.
 *
 * An unknown product or a network failure warns and exits 0, leaving the
 * committed kit in place, so this never breaks local dev.
 */
import { copyFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { syncBrandKit } from "@omnidotdev/providers/brand-sync";

const PUBLIC_DIR = fileURLToPath(new URL("../public", import.meta.url));
const BRAND_DIR = join(PUBLIC_DIR, "brand");

/** Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`) */
const PRODUCT_ID = "garden";

/** Catalog request timeout, so an unreachable API cannot hang the script. */
const CATALOG_TIMEOUT_MS = 15_000;

const fetchWithTimeout: typeof fetch = (input, init) =>
  fetch(input, { ...init, signal: AbortSignal.timeout(CATALOG_TIMEOUT_MS) });

const syncBrand = async () => {
  const productId = PRODUCT_ID;

  try {
    const { version, changed } = await syncBrandKit(productId, {
      outDir: BRAND_DIR,
      fetch: fetchWithTimeout,
    });

    // Mirror the favicon at the site root for clients that request
    // `/favicon.ico` directly instead of reading the `<link>` tags
    await copyFile(
      join(BRAND_DIR, "favicon.ico"),
      join(PUBLIC_DIR, "favicon.ico"),
    );

    // biome-ignore lint/suspicious/noConsole: CLI script output
    console.info(
      changed
        ? `brand:sync: updated "${productId}" brand kit to ${version}, commit public/brand and public/favicon.ico`
        : `brand:sync: "${productId}" brand kit is current (${version})`,
    );
  } catch (err) {
    console.warn(
      `brand:sync: could not sync "${productId}", keeping the committed kit: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
};

await syncBrand();
