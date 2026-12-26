# Selene · Update draft

December 13, 2026 · Draft for review. No changes made in this QA pass. See the paired HTML for the test log, evidence, and competitor references.

**Goal:** A user can prepare an ad, preserve their work while choosing assets, approve the intended frame, and download a playable private MP4. Keep the approved Selene design and avoid paid or production actions during these fixes.

## P0 · Prove one signed-in pilot without spending

Use isolated test auth, a separate backend and private storage. Start with the original sample MP4. Confirm upload, playback, download, member permissions, link expiry and refresh after reload. Distinguish new-link denial after removal from previously issued link lifetime. Keep sample generation and live provider separate.

## P1 · Keep draft and attachment IDs through tool transitions

Make Character selection inline or return to the exact composer context. Test typed text, attached files, prompt options and focus across choose, cancel, Back, page reload and workspace switch. Restore only within the correct workspace.

## P1 · Make it impossible to approve the wrong asset

Lock approval to an explicitly labeled active frame, or disable it when showing another asset. Give a full, uncropped review of packaging and face; add Return to frame and Discard/Cancel where applicable. Hide or disable mutating controls for a read-only reviewer and surface any denial. Never charge or queue motion before approval.

## P2 · Clear error and empty states

Clear upload error when correction succeeds. Empty template picker needs an explanation and a valid next action; no blank panel or instruction to select the already active filter. Distinguish no assets, loading, connector offline and retrieval failure.

## P1 · Add requested video controls only when the model supports them

Prioritize Seedance 2.5 choice for the pilot if the selected account supports it. Validate actual quote and model capabilities before enabling duration, resolution, sound, aspect or number of references. Keep product photo and presenter distinct through approval; verify final face, package, label and clip resolution after one approved real test. Price storyboard and full render separately.

## P2 · Close the smaller accessibility and reporting gaps

Expose the current Settings destination to assistive tech and keep the Clothing Try-on title readable at phone widths. Preserve keyboard behaviors that passed. In later Radar/analytics, show stale/partial/failure states rather than implying zero or a live sync.

## Defer · Do not block the private export pilot on publishing parity

When the pilot is proven, separately test real brand ingest, Radar, billing, publishing and analytics where enabled. Require clear destination, approval, budget and remote confirmation before launch; do not copy Fastlane’s demo as a production claim.

## Exit gate

Re-run the same desktop and phone journeys on the exact candidate build. Keep fixture results, isolated sign-in/storage, and any approved paid provider run separately labeled. Do not unblock public signup on a fixture pass alone.