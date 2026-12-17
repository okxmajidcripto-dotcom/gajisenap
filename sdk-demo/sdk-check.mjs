import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
const origFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input?.url ?? String(input);
  if (url.startsWith("file:")) {
    const bytes = await readFile(fileURLToPath(url));
    return new Response(bytes, { headers: { "content-type": "application/wasm" } });
  }
  return origFetch(input, init);
};
const sdk = await import("@anomaorg/anoma-app-sdk");
await sdk.initSdk();
const kr = sdk.createUserKeyring();
const pub = sdk.getUserPublicKeysFromKeyring(kr);
const addr = sdk.encodePayAddress(pub);
console.log("sdk_version 2.0.1");
console.log("payAddress_len", addr.length, "PAY_ADDRESS_BYTE_LENGTH", sdk.PAY_ADDRESS_BYTE_LENGTH);
console.log("payAddress_public", addr);
console.log("valid", sdk.isValidPayAddress(addr));
console.log("valid_garbage", sdk.isValidPayAddress("not-an-address"));
const dec = sdk.decodePayAddress(addr);
console.log("decoded_keys", Object.keys(dec).join(","));
console.log("roundtrip_same", sdk.encodePayAddress(dec) === addr);
// private keyring intentionally discarded, never printed/persisted
