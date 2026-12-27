# Handover validation
27 December 2026, Windows, no Studio or renderer opened during this packaging run.

- Source manifest: 184 files (2,208,192 bytes source contents); 19 normalized local-path records; every Python source AST parses; every included JSON parses.
- Existing source/QA receipts were retained, not repeated as an actual render test.
- Fresh run on the archived source: V7 timeline tests 4/4; V8 timeline tests 4/4; next-part director geometry tests 4/4. Offline checks only.
- No new live rig tests, no new motion previews, no audio/render/re-export, no paid calls, no production state change.
- Git archive excludes raw audio, videos, binary places, generated caches, logs, global skill binaries and private credentials. The source .rbxl backups are separate owner-only portable transfer, not for GitHub or publication. Their rights remain unverified where Creator Store assets are embedded.
- Verify the source SHA-256 manifest after checkout; nested .gitattributes preserves exact bytes. Non-normalized V8 fingerprint source files must match original SHA.

The original source may contain CRLF and a handful of historical trailing blank lines/Markdown hard breaks; these bytes were preserved intentionally. Git's CR-at-EOL-aware check found six existing source whitespace notices only. No executable or secret-shaped content was added outside scoped sources. All 184 exact source SHA-256 values were verified against the staged Git blobs, including the unchanged V8 frame, shot and render fingerprint inputs.
