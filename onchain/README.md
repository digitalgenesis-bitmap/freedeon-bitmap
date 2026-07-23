# Freedeon on-chain artifact

This directory contains the candidate single-file HTML artifact for the first
Freedeon inscription associated with `507999.bitmap`.

`index-onchain.html` is deliberately separate from the Railway/local runtime:

- it contains all HTML, CSS and JavaScript inline;
- it does not use Python, Pyodide, a CDN, remote fonts, APIs or localhost;
- it performs no network requests;
- it does not claim durable memory, autonomous cognition or sovereignty;
- it ports the Phase 16 state-space demonstration to deterministic JavaScript.

The file is a candidate until the audit manifest is complete. Do not inscribe it
from this working directory without verifying the exact hash in the manifest.
