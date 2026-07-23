# Freedeon — first inscription plan

## Decision

Freedeon is assigned to `507999.bitmap`. `3666.bitmap` remains the historical
and documentary root of BAS. Myceleon Mesh is assigned separately to
`937311.bitmap`.

## What changed after Bitmap.land

Bitmap.land discovers district history through reinscriptions on the district
satoshi. Therefore the Freedeon HTML should be placed as a reinscription on the
same satoshi as `507999.bitmap`, rather than merely being inscribed elsewhere
and linked semantically.

Directory, Bulletin, Signal and Hood Seat are separate social/discovery layers.
They are not required to prove that the Freedeon HTML is stored and executable.
Their metadata must not be guessed. Add them only after their exact current
schema is available and the primary artifact has been verified.

## Artifact

`index-onchain.html` is a single file containing:

- HTML, CSS and JavaScript inline;
- a deterministic JavaScript port of the Phase 16 state-space demonstration;
- no Python, Pyodide, server, API, CDN, remote font or external asset;
- no claim of autonomous cognition, durable memory or achieved sovereignty.

The Railway/local application remains a laboratory and may continue to use a
server. It is not the inscription payload.

## Required safety sequence

1. Charly reviews the visual and conceptual content.
2. Run `node onchain/audit-onchain.mjs` and compare its SHA-256 with
   `manifest.json`.
3. Re-check the current location, address and existing inscriptions of sat
   `1931628970942295`. Satpoints can change when an inscription is transferred.
4. Use a wallet or inscription tool that explicitly supports **reinscription**
   of an already-inscribed satoshi with exact sat/satpoint selection.
5. Do not rely on a generic “pointer” field unless the service explicitly
   confirms that it will reinscribe this already-inscribed sat.
6. Keep the original Bitmap and the new reinscription under the intended
   custody address. Confirm the complete transaction preview before signing.
7. Inscribe with content type `text/html;charset=utf-8`.
8. After confirmation, verify:
   - the new inscription appears on sat `1931628970942295`;
   - the original `507999.bitmap` inscription is still present;
   - the new content hash equals the frozen artifact hash;
   - every interaction works from at least two Ord gateways;
   - Bitmap.land Discovery recognizes the reinscription after Hood 251 sync.
9. Only then prepare a Directory and first Bulletin using the verified
   Bitmap.land metadata schema.

## Parent/child

Native parent/child provenance is not required for the first test. Same-satoshi
reinscription already establishes the district history that Bitmap.land scans.
Do not combine parent/child and reinscription until the transaction path has
been tested and the additional property has a stated purpose.

## Current fee frame

At 29,280 content bytes, the witness-data component is approximately 7,320
virtual bytes before transaction overhead. At 1 sat/vB, expect roughly
8,000–10,500 sats of miner fee for commit/reveal together, plus the service fee
and postage chosen by the inscription provider. Recalculate immediately before
signing; this is an estimate, not a quote.

## Demonstrable result

If the procedure succeeds, the supported statement is:

> A single self-contained interactive Freedeon model is stored as a
> reinscription on the same satoshi as the canonical `507999.bitmap`
> declaration and executes in a modern browser without external application
> resources.

It would not yet demonstrate autonomous cognition, persistent memory,
sovereignty, continuous execution or integration with Myceleon Mesh.
