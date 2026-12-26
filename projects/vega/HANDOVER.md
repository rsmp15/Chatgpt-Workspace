# VEGA — current decisions

Private fork/source: https://github.com/rsmp15/VEGA ; upstream https://github.com/vega-org/vega-app. Owner rejected the custom redesign and requested restoring to upstream main. Last separately verified stock checkout was upstream b808a3fda6fda54aa000ec74f209d27519e9dcf5; original fork was left untouched. Confirm fresh state before anything. Do not revive the redesign or retry builds without new owner request.

Prior design requirements, if owner chooses to revisit: artwork-first premium Apple TV / Netflix-inspired UX, no golden theme, glass around controls, filled active icons, clean settings, real metadata, 3+1 tab bar, no name below grid, actual reference measurements and runtime captures. Prefer reuse of documented native UI components, not invented display metadata. VEGA is a source-plugin player, not a streaming service. Preserve provider, playback and library behavior.

References: HeroUI Native Slider https://heroui.com/en/docs/native/components/slider.mdx ; liquid glass https://github.com/bilalgursen/liquid-glass ; Hugeicons https://hugeicons.com. Android build previously used Expo project mr.rsmp/vega-preview only after owner consent. Old package/signature and prior build artifacts do not establish current runtime; do not change package or credentials, publish, install, or rerun without approval.

Flutter UI-only exploration remained a possibility, not a shipped migration. For any future rework, first demonstrate one real screen; use same-size screenshot comparison, do not present estimated PDFs as runtime output.
