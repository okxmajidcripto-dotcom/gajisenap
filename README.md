# GajiSenap

**See what your wallet leaks. Then pay people without publishing their salary.**

BNB Chain Privacy Hackathon — AnomaPay track, "Onchain Privacy Made Easy".
Built by Den Azid, an assistant cook in a small grilled-fish restaurant in
Sukabumi, Indonesia. LLM-assisted, which this track explicitly welcomes.

## The problem, from the kitchen

Crypto payroll sounds simple until you picture payday in a seven-person
restaurant. The owner sends seven transfers from one wallet on a public
chain. From that moment, anyone with an explorer link can read:

- what the head cook earns, and what the dishwasher earns;
- who got a raise, and exactly when;
- how much a coworker has saved, and where they spend it.

Nobody would pin everyone's payslip to the kitchen wall. A public chain
does it by default, forever. Most workers do not know that — and a privacy
tool they do not understand does not help them either.

## What GajiSenap does

One static page, English and Indonesian, no backend, no account, no keys.

1. **Leak scanner (read-only).** Paste a public BSC address. One batched
   JSON-RPC read to public BNB Chain endpoints returns the BNB balance,
   outgoing transaction count, account type, and USDT / USDC / WBNB / BUSD
   balances, with a privacy score whose deductions are spelled out instead
   of hidden. A failed read is reported as `UNKNOWN`, never as zero and
   never as "safe". Dust is shown as `<0.000001`, not rounded to zero.
2. **A concrete payday.** Seven fictional but realistic restaurant roles,
   1,350 USDT a month in total, side by side: public chain versus inside
   AnomaPay's shielded pool.
3. **Payroll plan builder.** Edit the roles and amounts; the page totals
   them, writes the three steps (shield once, pay inside the pool, each
   worker exits on their own), and flags unique amounts that could identify
   a salary if unshielded immediately. Everything stays in the browser —
   nothing is uploaded, saved, or sent.

## Honest limits

This is the part most privacy demos skip, so it is on the page itself:

- Shielding and unshielding are **public**: address, amount, timing.
  Privacy is the life inside the pool — balances and internal transfers
  between AnomaPay users. The pool's total balance is public; who owns
  what inside it is not.
- Unique amounts leak. Unshield exactly your salary minutes later to a
  known wallet and an observer can guess. Round amounts, varied timing and
  spending from inside the pool reduce the risk; they do not erase it.
- A small crowd is a lineup. Seven coworkers alone are not anonymity;
  privacy grows with the pool.
- The scanner reads current balances and the outgoing count only. An
  explorer shows every transfer, amount, time and counterparty. That gap
  is the point of the demo, and the page says so.
- Private from coworkers must not mean undocumented: payroll records, tax
  and proof of payment still exist.

## What this prototype is not

- It does not connect a wallet, request a signature, hold keys or funds,
  or move money. The real private transfer happens at
  [anomapay.app](https://anomapay.app/).

## Real Anoma App SDK, used where it is safe without funds

The page bundles the official `@anomaorg/anoma-app-sdk` v2.0.1 (WASM) and
uses it for the step a payroll owner actually needs before payday:
validating a staff member's AnomaPay Pay Address in the browser
(`isValidPayAddress`, `decodePayAddress`, round-trip `encodePayAddress`),
plus a throwaway demo address whose keyring is discarded immediately.
`sdk-demo/sdk-check.mjs` reproduces the same check in Node.

Why no shielded transfer demo: the official guide
(https://docs.anoma.net/build-simple-app) requires access to the Anoma Pay
backend, indexer and Envio endpoints ("contact Heliax for credentials"),
and minting needs funded ERC-20 tokens plus a Permit2 wallet signature.
Sepolia is listed in the SDK chains, but no public faucet or credential-free
backend is documented. So we do not fake a transfer.
- It does not claim a transfer happened, and the restaurant numbers are
  fictional examples, not real staff or real wages.

Next step if this continues: a guided handoff into AnomaPay (amount and
asset prefilled if their app supports it), a printable payslip the worker
keeps, and more tokens in the scanner.

## Technical notes

- Single file: `index.html`. Open it, or serve it from any static host.
  No build step, no dependencies, no tracking.
- RPC: `bsc-dataseed1`, `bsc-dataseed2`, then `bsc-dataseed` on
  `bnbchain.org`, tried in order; per-token failures stay `UNKNOWN`.
- Token contracts were verified live against BSC RPC on 2026-12-17
  (`symbol()` + `decimals()`, all 18 decimals): USDT
  `0x55d398326f99059fF775485246999027B3197955`, USDC
  `0x8AC76a51cc950d9822D68b83fe1Ad97B32Cd580d`, WBNB
  `0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c`, BUSD
  `0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56`.
  Selectors computed from Keccak-256, e.g. `balanceOf(address)` =
  `0x70a08231`. Amounts are formatted from `BigInt`, not floats.
- Address input is validated as `0x` + 40 hex characters, with an explicit
  warning never to paste a private key or seed phrase.

## Why AnomaPay fits

AnomaPay is live on BNB Smart Chain and shields ERC-20 assets such as USDT
and USDC into a pool where internal transfers are visible only to the
parties involved, without bridging to a separate privacy chain
([docs](https://docs.anoma.net/anoma-pay-introduction)). A restaurant does
not need a new chain or a new token. It needs the salary to stop being
public — and someone to explain, in the worker's own language, what is
still visible at the edges.

*Gaji* is Indonesian for salary; *senap* comes from *senyap*, quiet. A quiet salary.
