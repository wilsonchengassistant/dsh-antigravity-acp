/* Generated from src/client/index.tsx via scripts/build-client.mjs */
window.__ModuleLoader__.load({
	id: "dsh-bundle-antigravity-acp",
	factory: (require) => {
		const module = { exports: {} };
		// \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") {
				for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
					desc = __getOwnPropDesc(from, key);
					__defProp(to, key, {
						get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
						enumerable: !desc || desc.enumerable
					});
				}
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		react = __toESM(react, 1);
		// node_modules/dsh-provider-ui/dist/core/types.js
		const DEFAULT_UI_MESSAGES = {
			showSecret: "Show",
			hideSecret: "Hide",
			copy: "Copy",
			copied: "Copied",
			copyFailed: "Copy failed",
			confirm: "Confirm",
			close: "Close",
			save: "Save",
			discard: "Discard",
			saving: "Saving…",
			unsavedChanges: "Unsaved changes",
			refresh: "Refresh",
			refreshing: "Refreshing…",
			searchModels: "Filter models…",
			noModels: "No models available",
			noMatches: "No matching models",
			clear: "Clear",
			enableAll: "Enable all",
			disableAll: "Disable all",
			enabled: "Enabled",
			stale: "Stale",
			unavailable: "Unavailable",
			disabled: "Disabled"
		};
		// node_modules/dsh-provider-ui/dist/generated/styles.js
		const PROVIDER_UI_STYLES = "/* dsh-provider-ui v2 (2026-12-15.1) — AUTO-GENERATED */\n@layer dpui.tokens, dpui.base, dpui.components;\n\n@layer dpui.tokens {\n  /* --- src/tokens/generated/tokens.css --- */\n  /* AUTO-GENERATED FROM src/tokens/tokens.json — DO NOT EDIT DIRECTLY */\n  :where(:root, :host) {\n    --dpui-dur-none: 0ms;\n    --dpui-dur-instant: 80ms;\n    --dpui-dur-feedback: 120ms;\n    --dpui-dur-exit: 120ms;\n    --dpui-dur-open: 250ms;\n    --dpui-dur-slide: 220ms;\n    --dpui-dur-bounce: 280ms;\n    --dpui-ease: cubic-bezier(0.2, 0, 0, 1);\n    --dpui-ease-settle: cubic-bezier(0.22, 1, 0.36, 1);\n    --dpui-ease-glide: cubic-bezier(0.4, 0, 0.2, 1);\n    --dpui-ease-spring: cubic-bezier(0.32, 0.72, 0, 1);\n    --dpui-spring: cubic-bezier(0.32, 0.72, 0, 1);\n    --dpui-dist-nudge: 4px;\n    --dpui-dist-travel: 8px;\n    --dpui-dist-switch-overshoot: 1px;\n    --dpui-scale-dropdown: 0.97;\n    --dpui-scale-dropdown-exit: 0.99;\n    --dpui-scale-dialog: 0.96;\n    --dpui-blur-enter: 3px;\n    --dpui-layer-sticky: 10;\n    --dpui-layer-popover: 10000;\n    --dpui-layer-modal: 10100;\n    --dpui-layer-tooltip: 10200;\n  }\n\n  :where(body, :host) {\n    --dpui-font-mono: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);\n    --dpui-text: var(--dsw-alias-label-primary, #1f2328);\n    --dpui-muted: var(--dsw-alias-label-secondary, #59636e);\n    --dpui-subtle: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary, #76808c));\n    --dpui-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, #8c959f));\n    --dpui-accent: var(--dsw-alias-brand-primary, #2563eb);\n    --dpui-success: var(--dsw-alias-state-success-primary, #16a34a);\n    --dpui-warning: var(--dsw-alias-state-warn-primary, #d97706);\n    --dpui-error: var(--dsw-alias-state-error-primary, #dc2626);\n    --dpui-idle: var(--dsw-alias-state-idle-primary, #6b7280);\n    --dpui-base: var(--dsw-alias-bg-base, #ffffff);\n    --dpui-surface: var(--dsw-alias-bg-layer-1, #f6f8fa);\n    --dpui-overlay: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-overlay, #ffffff));\n    --dpui-sidebar: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-layer-1, #f6f8fa));\n    --dpui-line: var(--dsw-alias-border-l1, rgba(31, 35, 40, 0.06));\n    --dpui-on-accent: var(--dsw-alias-label-primary-foreground, #ffffff);\n    --dpui-on-color: var(--dsw-alias-label-on-color, #ffffff);\n    --dpui-track: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));\n    --dpui-card: var(--dsw-alias-bg-layer-1, #ffffff);\n    --dpui-border: var(--dsw-alias-border-l2, rgba(31, 35, 40, 0.12));\n    --dpui-border-hover: var(--dsw-alias-border-l3, rgba(31, 35, 40, 0.2));\n    --dpui-plate: var(--dsw-alias-bg-layer-1, #f6f8fa);\n    --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #eef1f5);\n    --dpui-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));\n    --dpui-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 10%, transparent));\n    --dpui-selected: var(--dsw-alias-bg-base, #ffffff);\n    --dpui-pill-shadow: 0 1px 2px rgba(20, 20, 19, 0.08);\n    --dpui-switch-track: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 14%, transparent));\n    --dpui-switch-thumb: var(--dsw-alias-bg-base, #ffffff);\n    --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));\n    --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.18);\n    --dpui-shadow: 0 10px 32px rgba(20, 20, 19, 0.16), 0 2px 8px rgba(20, 20, 19, 0.08);\n    --dpui-modal-shadow: 0 24px 64px rgba(20, 20, 19, 0.2), 0 4px 12px rgba(20, 20, 19, 0.1);\n    --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #4176e6))) 36%, transparent);\n    --dpui-r-xs: var(--dsw-radius-xs, 4px);\n    --dpui-r-sm: var(--dsw-radius-sm, 8px);\n    --dpui-r-md: var(--dsw-radius-md, 12px);\n    --dpui-r-lg: var(--dsw-radius-lg, 16px);\n    --dpui-r-pill: 999px;\n    --dpui-fs-xs: calc(12px * var(--dpui-font-scale, 1));\n    --dpui-fs-sm: calc(13px * var(--dpui-font-scale, 1));\n    --dpui-fs-md: calc(14px * var(--dpui-font-scale, 1));\n    --dpui-fs-lg: calc(15px * var(--dpui-font-scale, 1));\n  }\n\n  /* Re-evaluate --dpui-font-scale at [data-dpui=\"v2\"] so subtree scaling works on :root, body, or UiRoot */\n  :where([data-dpui=\"v2\"]) {\n    --dpui-fs-xs: calc(12px * var(--dpui-font-scale, 1));\n    --dpui-fs-sm: calc(13px * var(--dpui-font-scale, 1));\n    --dpui-fs-md: calc(14px * var(--dpui-font-scale, 1));\n    --dpui-fs-lg: calc(15px * var(--dpui-font-scale, 1));\n  }\n\n  :where(body[data-ds-dark-theme], html[data-ds-dark-theme] body, html.dark body, body.dark) {\n    --dpui-track: var(--dsw-specific-selector, var(--dsw-alias-bg-layer-2, #353638));\n    --dpui-card: var(--dsw-alias-bg-layer-1, #232324);\n    --dpui-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.09));\n    --dpui-border-hover: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.18));\n    --dpui-plate: var(--dsw-alias-bg-layer-1, #232324);\n    --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #2c2c2e);\n    --dpui-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));\n    --dpui-active: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));\n    --dpui-selected: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));\n    --dpui-pill-shadow: none;\n    --dpui-switch-track: var(--dsw-specific-selector, rgba(255, 255, 255, 0.22));\n    --dpui-switch-thumb: #ffffff;\n    --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.5));\n    --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.24);\n    --dpui-shadow: 0 8px 28px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.45);\n    --dpui-modal-shadow: 0 24px 64px rgba(0, 0, 0, 0.56), 0 4px 12px rgba(0, 0, 0, 0.36);\n    --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #7aaaff))) 48%, transparent);\n  }\n\n  /* Explicit subtree theme override only when UiRoot forces a mode differing from document */\n  :where([data-dpui=\"v2\"][data-dpui-theme-force=\"light\"]) {\n    --dpui-track: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));\n    --dpui-card: var(--dsw-alias-bg-layer-1, #ffffff);\n    --dpui-border: var(--dsw-alias-border-l2, rgba(31, 35, 40, 0.12));\n    --dpui-border-hover: var(--dsw-alias-border-l3, rgba(31, 35, 40, 0.2));\n    --dpui-plate: var(--dsw-alias-bg-layer-1, #f6f8fa);\n    --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #eef1f5);\n    --dpui-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));\n    --dpui-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 10%, transparent));\n    --dpui-selected: var(--dsw-alias-bg-base, #ffffff);\n    --dpui-pill-shadow: 0 1px 2px rgba(20, 20, 19, 0.08);\n    --dpui-switch-track: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 14%, transparent));\n    --dpui-switch-thumb: var(--dsw-alias-bg-base, #ffffff);\n    --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));\n    --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.18);\n    --dpui-shadow: 0 10px 32px rgba(20, 20, 19, 0.16), 0 2px 8px rgba(20, 20, 19, 0.08);\n    --dpui-modal-shadow: 0 24px 64px rgba(20, 20, 19, 0.2), 0 4px 12px rgba(20, 20, 19, 0.1);\n    --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #4176e6))) 36%, transparent);\n  }\n\n  :where([data-dpui=\"v2\"][data-dpui-theme-force=\"dark\"]) {\n    --dpui-track: var(--dsw-specific-selector, var(--dsw-alias-bg-layer-2, #353638));\n    --dpui-card: var(--dsw-alias-bg-layer-1, #232324);\n    --dpui-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.09));\n    --dpui-border-hover: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.18));\n    --dpui-plate: var(--dsw-alias-bg-layer-1, #232324);\n    --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #2c2c2e);\n    --dpui-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));\n    --dpui-active: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));\n    --dpui-selected: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));\n    --dpui-pill-shadow: none;\n    --dpui-switch-track: var(--dsw-specific-selector, rgba(255, 255, 255, 0.22));\n    --dpui-switch-thumb: #ffffff;\n    --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.5));\n    --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.24);\n    --dpui-shadow: 0 8px 28px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.45);\n    --dpui-modal-shadow: 0 24px 64px rgba(0, 0, 0, 0.56), 0 4px 12px rgba(0, 0, 0, 0.36);\n    --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #7aaaff))) 48%, transparent);\n  }\n}\n\n@layer dpui.base {\n  /* --- src/primitives/styles/base.css --- */\n  [data-dpui=\"v2\"],\n  [data-dpui=\"v2\"] *,\n  [data-dpui=\"v2\"] *::before,\n  [data-dpui=\"v2\"] *::after {\n    box-sizing: border-box;\n  }\n\n  [data-dpui=\"v2\"] {\n    color: var(--dpui-text);\n    font-family: var(--dsw-font-family, inherit);\n    font-size: var(--dpui-fs-md);\n    line-height: 1.5;\n    -webkit-font-smoothing: antialiased;\n  }\n\n  [data-dpui=\"v2\"] [hidden] {\n    display: none !important;\n  }\n\n  [data-dpui=\"v2\"] :is(button, input, select, textarea, a, [tabindex]):focus-visible {\n    outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dpui-accent));\n    outline-offset: 2px;\n  }\n\n  [data-dpui-gutter=\"stable\"] {\n    scrollbar-gutter: stable;\n  }\n\n  @keyframes dp2-spin {\n    to {\n      transform: rotate(360deg);\n    }\n  }\n\n  @media (prefers-reduced-motion: reduce) {\n    [data-dpui=\"v2\"],\n    [data-dpui=\"v2\"] *,\n    [data-dpui=\"v2\"] *::before,\n    [data-dpui=\"v2\"] *::after {\n      animation: none !important;\n      transition: none !important;\n      scroll-behavior: auto !important;\n    }\n  }\n\n  body[data-dpui-motion=\"reduced\"] [data-dpui=\"v2\"],\n  body[data-dpui-motion=\"reduced\"] [data-dpui=\"v2\"] *,\n  body[data-dpui-motion=\"reduced\"] [data-dpui=\"v2\"] *::before,\n  body[data-dpui-motion=\"reduced\"] [data-dpui=\"v2\"] *::after {\n    animation: none !important;\n    transition: none !important;\n    scroll-behavior: auto !important;\n  }\n}\n\n@layer dpui.components {\n  /* --- src/primitives/basic/basic.css --- */\n  /* Shared material plate for interactive controls */\n  .dp2-button,\n  .dp2-input,\n  .dp2-textarea,\n  .dp2-select {\n    color: var(--dpui-text);\n    background: var(--dpui-plate);\n    border: 1px solid var(--dpui-border);\n    border-radius: var(--dpui-r-sm);\n    font: inherit;\n    font-size: var(--dpui-fs-sm);\n    line-height: 1.4;\n    transition:\n      background-color var(--dpui-dur-feedback) var(--dpui-ease),\n      border-color var(--dpui-dur-feedback) var(--dpui-ease),\n      color var(--dpui-dur-feedback) var(--dpui-ease),\n      box-shadow var(--dpui-dur-feedback) var(--dpui-ease),\n      opacity var(--dpui-dur-feedback) var(--dpui-ease);\n  }\n\n  /* Button */\n  .dp2-button {\n    position: relative;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    min-height: 32px;\n    padding: 6px 11px;\n    line-height: 18px;\n    font-weight: 500;\n    white-space: nowrap;\n    cursor: pointer;\n    user-select: none;\n  }\n\n  .dp2-button[data-size=\"sm\"] {\n    min-height: 28px;\n    padding: 4px 10px;\n    font-size: var(--dpui-fs-xs);\n    border-radius: var(--dpui-r-sm);\n  }\n\n  .dp2-button[data-icon-only=\"true\"] {\n    width: 32px;\n    padding: 0;\n  }\n\n  .dp2-button[data-icon-only=\"true\"][data-size=\"sm\"] {\n    width: 28px;\n  }\n\n  .dp2-button:hover:not(:disabled) {\n    border-color: var(--dpui-border-hover);\n    background: var(--dpui-plate-hover);\n  }\n\n  .dp2-button:active:not(:disabled) {\n    background: var(--dpui-active);\n  }\n\n  .dp2-button[data-variant=\"primary\"] {\n    background: var(--dpui-accent);\n    border-color: transparent;\n    color: var(--dpui-on-accent);\n  }\n\n  .dp2-button[data-variant=\"primary\"]:hover:not(:disabled) {\n    filter: brightness(1.06);\n  }\n\n  .dp2-button[data-variant=\"subtle\"] {\n    background: transparent;\n    border-color: var(--dpui-border);\n  }\n\n  .dp2-button[data-variant=\"subtle\"]:hover:not(:disabled) {\n    background: var(--dpui-hover);\n  }\n\n  .dp2-button[data-variant=\"ghost\"] {\n    background: transparent;\n    border-color: transparent;\n    box-shadow: none;\n    color: var(--dpui-muted);\n  }\n\n  .dp2-button[data-variant=\"ghost\"]:hover:not(:disabled) {\n    background: var(--dpui-hover);\n    color: var(--dpui-text);\n  }\n\n  .dp2-button[data-variant=\"danger\"] {\n    color: var(--dpui-error);\n    border-color: color-mix(in srgb, var(--dpui-error) 35%, transparent);\n    background: color-mix(in srgb, var(--dpui-error) 7%, transparent);\n    box-shadow: none;\n  }\n\n  .dp2-button[data-variant=\"danger\"]:hover:not(:disabled) {\n    background: color-mix(in srgb, var(--dpui-error) 14%, transparent);\n    border-color: color-mix(in srgb, var(--dpui-error) 55%, transparent);\n  }\n\n  .dp2-button[data-confirming=\"true\"] {\n    background: var(--dpui-error);\n    border-color: var(--dpui-error);\n    color: var(--dpui-on-color);\n  }\n\n  .dp2-button[data-confirming=\"true\"]:hover:not(:disabled) {\n    background: var(--dpui-error);\n    filter: brightness(1.06);\n  }\n\n  .dp2-button:disabled {\n    cursor: not-allowed;\n    opacity: 0.5;\n  }\n\n  .dp2-button-content {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n  }\n\n  .dp2-button-content-loading {\n    opacity: 0.72;\n  }\n\n  .dp2-button-spinner {\n    width: 12px;\n    height: 12px;\n    border-radius: var(--dpui-r-pill);\n    border: 1.5px solid currentColor;\n    border-right-color: transparent;\n    animation: dp2-spin var(--dpui-dur-bounce) linear infinite;\n  }\n\n  /* Switch with armed-motion guard (completely still on first paint) */\n  .dp2-switch {\n    position: relative;\n    display: inline-flex;\n    align-items: center;\n    flex: none;\n    width: 36px;\n    height: 20px;\n    padding: 2px;\n    border: 0;\n    border-radius: var(--dpui-r-pill);\n    corner-shape: round;\n    background: var(--dpui-switch-track);\n    cursor: pointer;\n  }\n\n  .dp2-switch[data-moved=\"true\"] {\n    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease);\n  }\n\n  .dp2-switch[data-checked=\"true\"] {\n    background: var(--dpui-accent);\n  }\n\n  .dp2-switch:disabled {\n    cursor: not-allowed;\n    opacity: 0.48;\n  }\n\n  .dp2-switch-thumb {\n    width: 16px;\n    height: 16px;\n    border-radius: var(--dpui-r-pill);\n    corner-shape: round;\n    background: var(--dpui-switch-thumb);\n    box-shadow: var(--dpui-shadow-sm);\n    transform: translateX(0);\n  }\n\n  .dp2-switch[data-checked=\"true\"] .dp2-switch-thumb {\n    background: var(--dpui-on-accent);\n    transform: translateX(16px);\n  }\n\n  .dp2-switch[data-moved=\"true\"][data-checked=\"true\"] .dp2-switch-thumb {\n    animation: dp2-switch-on var(--dpui-dur-bounce) var(--dpui-spring) both;\n  }\n\n  .dp2-switch[data-moved=\"true\"][data-checked=\"false\"] .dp2-switch-thumb {\n    animation: dp2-switch-off var(--dpui-dur-bounce) var(--dpui-spring) both;\n  }\n\n  @keyframes dp2-switch-on {\n    0% {\n      transform: translateX(0);\n    }\n    55% {\n      transform: translateX(calc(16px + var(--dpui-dist-switch-overshoot)));\n    }\n    80%,\n    100% {\n      transform: translateX(16px);\n    }\n  }\n\n  @keyframes dp2-switch-off {\n    0% {\n      transform: translateX(16px);\n    }\n    55% {\n      transform: translateX(calc(-1 * var(--dpui-dist-switch-overshoot)));\n    }\n    80%,\n    100% {\n      transform: translateX(0);\n    }\n  }\n\n  /* Form Inputs */\n  .dp2-input,\n  .dp2-textarea,\n  .dp2-select {\n    width: 100%;\n    min-width: 0;\n    min-height: 32px;\n    padding: 6px 10px;\n    line-height: 18px;\n  }\n\n  .dp2-input::placeholder,\n  .dp2-textarea::placeholder {\n    color: var(--dpui-caption);\n    opacity: 1;\n  }\n\n  .dp2-input:focus-visible,\n  .dp2-textarea:focus-visible,\n  .dp2-select:focus-visible {\n    border-color: var(--dpui-accent);\n    box-shadow: 0 0 0 2px var(--dpui-focus-ring);\n    outline: none;\n  }\n\n  .dp2-input:disabled,\n  .dp2-textarea:disabled,\n  .dp2-select:disabled {\n    cursor: not-allowed;\n    opacity: 0.55;\n  }\n\n  .dp2-textarea {\n    min-height: 76px;\n    padding: 8px 10px;\n    resize: vertical;\n  }\n\n  .dp2-select-wrap {\n    position: relative;\n    display: inline-flex;\n    width: 100%;\n    min-width: 0;\n  }\n\n  .dp2-select {\n    cursor: pointer;\n    padding-right: 26px;\n  }\n\n  .dp2-secret-input {\n    position: relative;\n    display: flex;\n    align-items: center;\n    width: 100%;\n    min-width: 0;\n  }\n\n  .dp2-secret-input-field {\n    padding-right: 60px;\n  }\n\n  .dp2-secret-input-toggle {\n    position: absolute;\n    right: 4px;\n    border: 0;\n    border-radius: var(--dpui-r-xs);\n    padding: 3px 7px;\n    background: transparent;\n    color: var(--dpui-muted);\n    font: inherit;\n    font-size: var(--dpui-fs-xs);\n    cursor: pointer;\n    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);\n  }\n\n  .dp2-secret-input-toggle:hover:not(:disabled) {\n    background: var(--dpui-hover);\n    color: var(--dpui-text);\n  }\n\n  .dp2-secret-input-toggle:disabled {\n    cursor: not-allowed;\n    opacity: 0.5;\n  }\n\n  /* Field */\n  .dp2-field {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    min-width: 0;\n  }\n\n  .dp2-field-label {\n    display: inline-flex;\n    align-items: center;\n    gap: 3px;\n    color: var(--dpui-text);\n    font-size: var(--dpui-fs-sm);\n    font-weight: 550;\n  }\n\n  .dp2-field-required {\n    color: var(--dpui-error);\n  }\n\n  .dp2-field-description {\n    color: var(--dpui-muted);\n    font-size: var(--dpui-fs-xs);\n    line-height: 1.45;\n  }\n\n  .dp2-field-error {\n    color: var(--dpui-error);\n    font-size: var(--dpui-fs-xs);\n    line-height: 1.45;\n  }\n\n  .dp2-field[data-invalid=\"true\"] .dp2-input,\n  .dp2-field[data-invalid=\"true\"] .dp2-textarea,\n  .dp2-field[data-invalid=\"true\"] .dp2-select {\n    border-color: var(--dpui-error);\n  }\n\n  /* Feedback: Tag, Chip, StatusDot, Notice */\n  .dp2-tag {\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n    padding: 1px 6px;\n    border-radius: var(--dpui-r-xs);\n    border: 0;\n    background: var(--dpui-hover);\n    color: var(--dpui-muted);\n    font-size: var(--dpui-fs-xs);\n    font-weight: 500;\n    line-height: 1.45;\n    white-space: nowrap;\n  }\n\n  .dp2-tag[data-tone=\"brand\"] {\n    color: var(--dpui-accent);\n    background: color-mix(in srgb, var(--dpui-accent) 12%, transparent);\n  }\n\n  .dp2-tag[data-tone=\"ok\"] {\n    color: var(--dpui-success);\n    background: color-mix(in srgb, var(--dpui-success) 12%, transparent);\n  }\n\n  .dp2-tag[data-tone=\"warn\"] {\n    color: var(--dpui-warning);\n    background: color-mix(in srgb, var(--dpui-warning) 12%, transparent);\n  }\n\n  .dp2-tag[data-tone=\"error\"] {\n    color: var(--dpui-error);\n    background: color-mix(in srgb, var(--dpui-error) 12%, transparent);\n  }\n\n  .dp2-chip {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    min-height: 28px;\n    padding: 3px 10px;\n    border: 1px solid var(--dpui-border);\n    border-radius: var(--dpui-r-sm);\n    background: var(--dpui-surface);\n    color: var(--dpui-muted);\n    font: inherit;\n    font-size: var(--dpui-fs-xs);\n    font-weight: 500;\n    cursor: pointer;\n    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), border-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);\n  }\n\n  .dp2-chip:hover:not(:disabled) {\n    background: var(--dpui-hover);\n    color: var(--dpui-text);\n  }\n\n  .dp2-chip[data-active=\"true\"] {\n    border-color: color-mix(in srgb, var(--dpui-accent) 42%, transparent);\n    background: color-mix(in srgb, var(--dpui-accent) 12%, transparent);\n    color: var(--dpui-accent);\n  }\n\n  .dp2-chip:disabled {\n    cursor: not-allowed;\n    opacity: 0.5;\n  }\n\n  .dp2-status-dot {\n    display: inline-block;\n    flex: none;\n    width: 7px;\n    height: 7px;\n    border-radius: var(--dpui-r-pill);\n    background: var(--dpui-idle);\n  }\n\n  .dp2-status-dot[data-tone=\"brand\"] { background: var(--dpui-accent); }\n  .dp2-status-dot[data-tone=\"ok\"] { background: var(--dpui-success); }\n  .dp2-status-dot[data-tone=\"warn\"] { background: var(--dpui-warning); }\n  .dp2-status-dot[data-tone=\"error\"] { background: var(--dpui-error); }\n  .dp2-status-dot[data-tone=\"default\"] { background: var(--dpui-muted); }\n\n  .dp2-notice {\n    display: flex;\n    align-items: flex-start;\n    gap: 8px;\n    padding: 10px 12px;\n    border-radius: var(--dpui-r-sm);\n    border: 1px solid var(--dpui-border);\n    background: var(--dpui-surface);\n    color: var(--dpui-text);\n    font-size: var(--dpui-fs-sm);\n    line-height: 1.48;\n  }\n\n  .dp2-notice[data-kind=\"ok\"] {\n    border-color: color-mix(in srgb, var(--dpui-success) 32%, transparent);\n    background: color-mix(in srgb, var(--dpui-success) 8%, transparent);\n  }\n\n  .dp2-notice[data-kind=\"warn\"] {\n    border-color: color-mix(in srgb, var(--dpui-warning) 34%, transparent);\n    background: color-mix(in srgb, var(--dpui-warning) 9%, transparent);\n  }\n\n  .dp2-notice[data-kind=\"error\"] {\n    border-color: color-mix(in srgb, var(--dpui-error) 34%, transparent);\n    background: color-mix(in srgb, var(--dpui-error) 9%, transparent);\n  }\n\n  .dp2-notice[data-kind=\"busy\"] {\n    border-color: color-mix(in srgb, var(--dpui-accent) 30%, transparent);\n    background: color-mix(in srgb, var(--dpui-accent) 8%, transparent);\n  }\n\n  /* CodeBlock & KeyValueRow */\n  .dp2-code-block-wrap {\n    position: relative;\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n  }\n\n  .dp2-code-block {\n    margin: 0;\n    padding: 10px 72px 10px 12px;\n    border: 1px solid var(--dpui-border);\n    border-radius: var(--dpui-r-sm);\n    background: var(--dpui-surface);\n    color: var(--dpui-text);\n    font-family: var(--dpui-font-mono);\n    font-size: var(--dpui-fs-xs);\n    line-height: 1.5;\n    overflow-x: auto;\n  }\n\n  .dp2-code-block-copy {\n    position: absolute;\n    top: 6px;\n    right: 6px;\n  }\n\n  .dp2-key-value {\n    display: flex;\n    align-items: baseline;\n    justify-content: space-between;\n    gap: 12px;\n    padding: 7px 0;\n    border-top: 0.5px solid var(--dpui-line);\n    font-size: var(--dpui-fs-sm);\n  }\n\n  .dp2-key-value:first-child {\n    border-top: 0;\n  }\n\n  .dp2-key-value-label {\n    color: var(--dpui-subtle);\n    flex: none;\n  }\n\n  .dp2-key-value-value {\n    color: var(--dpui-text);\n    text-align: right;\n    min-width: 0;\n    word-break: break-word;\n  }\n\n  /* Layout helpers */\n  .dp2-stack {\n    display: flex;\n    flex-direction: column;\n    gap: var(--dp2-stack-gap, 12px);\n    min-width: 0;\n  }\n\n  .dp2-row {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: var(--dp2-row-gap, 8px);\n    min-width: 0;\n  }\n\n  .dp2-row-between {\n    justify-content: space-between;\n  }\n\n  .dp2-row-nowrap {\n    flex-wrap: nowrap;\n  }\n\n  .dp2-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(var(--dp2-grid-min, 200px), 1fr));\n    gap: var(--dp2-grid-gap, 12px);\n    min-width: 0;\n  }\n\n  .dp2-card {\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    min-width: 0;\n    padding: 14px 16px;\n    border: 1px solid var(--dpui-border);\n    border-radius: var(--dpui-r-md);\n    background: var(--dpui-card);\n  }\n\n  .dp2-card[data-active=\"true\"] {\n    border-color: var(--dpui-accent);\n    box-shadow: 0 0 0 1px var(--dpui-accent);\n  }\n\n  /* --- src/primitives/navigation/navigation.css --- */\n  .dp2-segment-group {\n    position: relative;\n    display: inline-flex;\n    align-items: center;\n    gap: 2px;\n    min-width: 0;\n    padding: 2px;\n    border: 0;\n    border-radius: var(--dpui-r-sm);\n    background: var(--dpui-track);\n  }\n\n  .dp2-segment-group[data-has-highlight=\"true\"]::before {\n    content: '';\n    position: absolute;\n    z-index: 0;\n    inset: 0 auto auto 0;\n    width: var(--dp2-highlight-w);\n    height: var(--dp2-highlight-h);\n    border-radius: var(--dpui-r-xs);\n    background: var(--dpui-selected);\n    box-shadow: var(--dpui-pill-shadow);\n    pointer-events: none;\n    transform: translate(var(--dp2-highlight-x), var(--dp2-highlight-y));\n  }\n\n  .dp2-segment-group[data-has-highlight=\"true\"][data-pill-animated=\"true\"]::before {\n    transition:\n      transform var(--dpui-dur-slide) var(--dpui-ease-glide),\n      width var(--dpui-dur-slide) var(--dpui-ease-glide),\n      height var(--dpui-dur-slide) var(--dpui-ease-glide);\n  }\n\n  .dp2-segment {\n    position: relative;\n    z-index: 1;\n    min-width: 0;\n    min-height: 26px;\n    padding: 4px 10px;\n    border: 0;\n    border-radius: var(--dpui-r-xs);\n    background: transparent;\n    color: var(--dpui-muted);\n    font: inherit;\n    font-size: var(--dpui-fs-sm);\n    font-weight: 500;\n    line-height: 1.35;\n    cursor: pointer;\n    user-select: none;\n    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);\n  }\n\n  .dp2-segment-group:not([data-has-highlight=\"true\"]) > .dp2-segment[data-active=\"true\"] {\n    background: var(--dpui-selected);\n    box-shadow: var(--dpui-pill-shadow);\n  }\n\n  .dp2-segment:hover:not(:disabled),\n  .dp2-segment[data-active=\"true\"] {\n    color: var(--dpui-text);\n  }\n\n  .dp2-segment:disabled {\n    cursor: not-allowed;\n    opacity: 0.48;\n  }\n\n  /* --- src/primitives/overlay/overlay.css --- */\n  .dp2-popover,\n  .dp2-modal {\n    color: var(--dpui-text);\n    background: var(--dpui-card);\n    border: 1px solid var(--dpui-border);\n    border-radius: var(--dpui-r-md);\n    box-shadow: var(--dpui-shadow);\n    font-size: var(--dpui-fs-sm);\n  }\n\n  .dp2-popover {\n    position: fixed;\n    z-index: var(--dpui-layer-popover);\n    min-width: 240px;\n    max-width: min(380px, calc(100vw - 24px));\n    overflow: auto;\n    opacity: 0;\n    pointer-events: none;\n    transform: translateY(var(--dpui-dist-nudge)) scale(var(--dpui-scale-dropdown-exit));\n    scale: calc(var(--dpui-scale-dropdown) / var(--dpui-scale-dropdown-exit));\n    transition:\n      opacity var(--dpui-dur-exit) var(--dpui-ease-settle),\n      transform var(--dpui-dur-exit) var(--dpui-ease-settle),\n      scale var(--dpui-dur-none) linear var(--dpui-dur-exit),\n      visibility var(--dpui-dur-none) linear var(--dpui-dur-exit);\n    visibility: hidden;\n  }\n\n  .dp2-popover[data-placement=\"below\"] {\n    transform: translateY(calc(-1 * var(--dpui-dist-nudge))) scale(var(--dpui-scale-dropdown-exit));\n  }\n\n  .dp2-popover[data-open=\"true\"] {\n    opacity: 1;\n    pointer-events: auto;\n    transform: none;\n    scale: 1;\n    visibility: visible;\n    transition:\n      opacity var(--dpui-dur-open) var(--dpui-ease-settle),\n      transform var(--dpui-dur-open) var(--dpui-ease-settle),\n      scale var(--dpui-dur-open) var(--dpui-ease-settle),\n      visibility var(--dpui-dur-none) linear;\n  }\n\n  .dp2-modal-scrim {\n    position: fixed;\n    inset: 0;\n    z-index: var(--dpui-layer-modal);\n    display: grid;\n    place-items: center;\n    padding: 16px;\n    background: var(--dpui-scrim);\n    opacity: 0;\n    transition:\n      opacity var(--dpui-dur-exit) var(--dpui-ease),\n      visibility var(--dpui-dur-none) linear var(--dpui-dur-exit);\n    visibility: hidden;\n  }\n\n  .dp2-modal-scrim[data-open=\"true\"] {\n    opacity: 1;\n    visibility: visible;\n    transition:\n      opacity var(--dpui-dur-open) var(--dpui-ease),\n      visibility var(--dpui-dur-none) linear;\n  }\n\n  .dp2-modal {\n    display: flex;\n    flex-direction: column;\n    width: min(560px, 100%);\n    max-height: min(720px, calc(100vh - 32px));\n    border-radius: var(--dpui-r-lg);\n    background: var(--dpui-overlay);\n    box-shadow: var(--dpui-modal-shadow);\n    overflow: hidden;\n    transform: scale(var(--dpui-scale-dialog));\n    transition: transform var(--dpui-dur-exit) var(--dpui-ease-settle);\n  }\n\n  .dp2-modal[data-size=\"sm\"] {\n    width: min(400px, 100%);\n  }\n\n  .dp2-modal[data-size=\"lg\"] {\n    width: min(720px, 100%);\n  }\n\n  .dp2-modal-scrim[data-open=\"true\"] .dp2-modal {\n    transform: none;\n    transition: transform var(--dpui-dur-open) var(--dpui-ease-settle);\n  }\n\n  .dp2-overlay-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 12px;\n    padding: 12px 14px;\n    border-bottom: 0.5px solid var(--dpui-line);\n  }\n\n  .dp2-overlay-title {\n    min-width: 0;\n    color: var(--dpui-text);\n    font-size: var(--dpui-fs-md);\n    font-weight: 600;\n  }\n\n  .dp2-popover .dp2-overlay-title {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n\n  .dp2-overlay-actions {\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n    flex: none;\n  }\n\n  .dp2-overlay-body {\n    padding: 14px;\n    overflow: auto;\n  }\n\n  .dp2-overlay-foot {\n    display: flex;\n    align-items: center;\n    justify-content: flex-end;\n    gap: 8px;\n    padding: 10px 14px;\n    border-top: 0.5px solid var(--dpui-line);\n  }\n\n  .dp2-overlay-close {\n    flex: none;\n    border: 0;\n    border-radius: var(--dpui-r-sm);\n    padding: 4px 8px;\n    color: var(--dpui-subtle);\n    background: transparent;\n    font: inherit;\n    font-size: var(--dpui-fs-xs);\n    cursor: pointer;\n    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);\n  }\n\n  .dp2-overlay-close:hover {\n    background: var(--dpui-hover);\n    color: var(--dpui-text);\n  }\n\n  .dp2-popover-item {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    width: 100%;\n    min-height: 32px;\n    border: 0;\n    border-radius: var(--dpui-r-xs);\n    padding: 2px 7px;\n    color: var(--dpui-text);\n    background: transparent;\n    font: inherit;\n    font-size: var(--dpui-fs-sm);\n    text-align: left;\n    cursor: pointer;\n    transition: background-color var(--dpui-dur-feedback) var(--dpui-ease);\n  }\n\n  .dp2-popover-item:hover:not(:disabled) {\n    background: var(--dpui-hover);\n  }\n\n  .dp2-popover-item:disabled {\n    cursor: not-allowed;\n    opacity: 0.5;\n  }\n\n  .dp2-popover-item-icon {\n    display: inline-flex;\n    align-items: center;\n    color: var(--dpui-muted);\n    margin-top: 2px;\n  }\n\n  .dp2-popover-item-text {\n    display: flex;\n    flex-direction: column;\n    gap: 2px;\n    min-width: 0;\n  }\n\n  .dp2-popover-item-label {\n    color: var(--dpui-text);\n    font-weight: 500;\n  }\n\n  .dp2-popover-item-desc {\n    color: var(--dpui-subtle);\n    font-size: var(--dpui-fs-xs);\n  }\n\n  .dp2-popover-divider {\n    margin: 6px 0;\n    border: 0;\n    border-top: 0.5px solid var(--dpui-line);\n  }\n\n  /* --- src/patterns/settings/settings.css --- */\n  .dp2-settings-root,\n  .dp2-settings-page,\n  .dp2-settings-page * {\n    min-width: 0;\n  }\n\n  .dp2-settings-page {\n    display: flex;\n    flex-direction: column;\n    gap: 16px;\n    width: 100%;\n    color: var(--dpui-text);\n    font-family: var(--dsw-font-family, inherit);\n    font-size: var(--dpui-fs-md);\n  }\n\n  .dp2-settings-page[data-variant=\"section\"] {\n    padding-top: 16px;\n  }\n\n  .dp2-settings-page[data-variant=\"card\"] {\n    padding: 18px 20px;\n    border: 1px solid var(--dpui-border);\n    border-radius: var(--dpui-r-md);\n    background: var(--dpui-surface);\n  }\n\n  .dp2-settings-header {\n    display: flex;\n    align-items: flex-start;\n    justify-content: space-between;\n    gap: 12px 16px;\n  }\n\n  .dp2-settings-header-text {\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    min-width: 0;\n  }\n\n  .dp2-settings-header-actions {\n    display: flex;\n    align-items: center;\n    flex: none;\n    gap: 8px;\n  }\n\n  .dp2-settings-title {\n    margin: 0;\n    color: var(--dpui-text);\n    font-family: var(--dsw-font-family, inherit);\n    font-size: var(--dpui-fs-lg);\n    font-weight: 600;\n    line-height: 1.35;\n  }\n\n  .dp2-settings-description {\n    margin: 0;\n    color: var(--dpui-subtle);\n    font-size: var(--dpui-fs-xs);\n    line-height: 1.5;\n  }\n\n  .dp2-settings-fieldset {\n    min-inline-size: 0;\n    margin: 0;\n    padding: 0;\n    border: 0;\n  }\n\n  .dp2-settings-content,\n  .dp2-settings-group-content,\n  .dp2-settings-panels {\n    display: flex;\n    flex-direction: column;\n  }\n\n  .dp2-settings-group {\n    padding: 24px 0 4px;\n    border-top: 0.5px solid var(--dpui-line);\n  }\n\n  .dp2-settings-group:first-child {\n    padding-top: 16px;\n    border-top: 0;\n  }\n\n  .dp2-settings-group-title {\n    margin: 0 0 4px;\n    color: var(--dpui-muted);\n    font-size: var(--dpui-fs-xs);\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    line-height: 18px;\n  }\n\n  .dp2-settings-row {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 12px 8px;\n    padding: 16px 0;\n    border-top: 0.5px solid var(--dpui-line);\n  }\n\n  .dp2-settings-row:first-child,\n  .dp2-notice + .dp2-settings-row {\n    border-top: 0;\n  }\n\n  .dp2-settings-row[data-layout=\"block\"] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 12px;\n  }\n\n  .dp2-settings-row[data-sub=\"true\"] {\n    border-top: 0;\n    padding-top: 0;\n  }\n\n  .dp2-settings-row[data-sub=\"true\"]:not([data-layout=\"block\"]) {\n    margin-left: 8px;\n    padding: 6px 0 10px 14px;\n    border-left: 1.5px solid var(--dpui-border);\n  }\n\n  .dp2-settings-row[data-sub=\"true\"][data-nested=\"true\"]:not([data-layout=\"block\"]) {\n    margin-left: 22px;\n  }\n\n  /* When disabled, dim primary text & controls while keeping explanatory note readable */\n  .dp2-settings-row[data-disabled=\"true\"] .dp2-settings-row-head,\n  .dp2-settings-row[data-disabled=\"true\"] .dp2-settings-row-description,\n  .dp2-settings-row[data-disabled=\"true\"] .dp2-settings-row-control {\n    opacity: 0.5;\n  }\n\n  .dp2-settings-row[data-disabled=\"true\"] .dp2-settings-row-control {\n    pointer-events: none;\n  }\n\n  .dp2-settings-row-text {\n    flex: 1 1 140px;\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    padding-right: 40px;\n  }\n\n  .dp2-settings-row[data-control-width=\"wide\"] .dp2-settings-row-text {\n    flex: 1 1 220px;\n  }\n\n  .dp2-settings-row[data-layout=\"block\"] .dp2-settings-row-text {\n    flex: none;\n    padding-right: 0;\n  }\n\n  .dp2-settings-row-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 12px;\n  }\n\n  .dp2-settings-row-title-wrap {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    min-width: 0;\n  }\n\n  .dp2-settings-row-lead,\n  .dp2-settings-row-aside {\n    display: inline-flex;\n    align-items: center;\n    flex: none;\n    gap: 6px;\n  }\n\n  .dp2-settings-row-title {\n    color: var(--dpui-text);\n    font-size: var(--dpui-fs-md);\n    font-weight: 400;\n    line-height: 22px;\n  }\n\n  .dp2-settings-row-description {\n    color: var(--dpui-subtle);\n    font-size: var(--dpui-fs-xs);\n    line-height: 18px;\n  }\n\n  .dp2-settings-row-note {\n    color: var(--dpui-muted);\n    font-size: var(--dpui-fs-xs);\n    line-height: 18px;\n  }\n\n  .dp2-settings-row-note[data-tone=\"accent\"] {\n    color: var(--dpui-accent);\n  }\n\n  .dp2-settings-row-note[data-tone=\"warn\"] {\n    color: var(--dpui-warning);\n  }\n\n  .dp2-settings-row-control {\n    flex: none;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n  }\n\n  .dp2-settings-row[data-layout=\"block\"] .dp2-settings-row-control {\n    width: 100%;\n    display: block;\n  }\n\n  .dp2-settings-tabs {\n    container-type: inline-size;\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n  }\n\n  .dp2-settings-tab-list {\n    display: flex;\n    width: 100%;\n  }\n\n  .dp2-settings-tab {\n    flex: 1 1 0;\n    min-width: max-content;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n  }\n\n  .dp2-settings-tab-icon {\n    display: inline-flex;\n    align-items: center;\n  }\n\n  .dp2-settings-tab-label {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n\n  .dp2-settings-tab-badge {\n    color: var(--dpui-muted);\n    font-size: var(--dpui-fs-xs);\n  }\n\n  .dp2-settings-panels {\n    position: relative;\n  }\n\n  .dp2-settings-panel {\n    display: flex;\n    flex-direction: column;\n    outline: none;\n  }\n\n  .dp2-settings-panel[data-active=\"true\"][data-direction=\"forward\"] {\n    --dp2-panel-shift: var(--dpui-dist-travel);\n    animation: dp2-settings-panel-in var(--dpui-dur-open) var(--dpui-ease-settle) both;\n  }\n\n  .dp2-settings-panel[data-active=\"true\"][data-direction=\"back\"] {\n    --dp2-panel-shift: calc(-1 * var(--dpui-dist-travel));\n    animation: dp2-settings-panel-in var(--dpui-dur-open) var(--dpui-ease-settle) both;\n  }\n\n  .dp2-preview-cards {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n    gap: 8px;\n    width: 100%;\n  }\n\n  .dp2-preview-card {\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    min-width: 0;\n    padding: 12px;\n    border: 1px solid var(--dpui-border);\n    border-radius: var(--dpui-r-md);\n    background: var(--dpui-card);\n    color: var(--dpui-text);\n    font: inherit;\n    text-align: left;\n    cursor: pointer;\n    transition:\n      border-color var(--dpui-dur-feedback) var(--dpui-ease),\n      box-shadow var(--dpui-dur-feedback) var(--dpui-ease);\n  }\n\n  .dp2-preview-card:hover:not(:disabled):not([data-active=\"true\"]) {\n    border-color: var(--dpui-border-hover);\n  }\n\n  .dp2-preview-card[data-active=\"true\"] {\n    border-color: var(--dpui-accent);\n    box-shadow: 0 0 0 1px var(--dpui-accent);\n  }\n\n  .dp2-preview-card:disabled {\n    cursor: not-allowed;\n    opacity: 0.48;\n  }\n\n  .dp2-preview-card-label {\n    font-size: var(--dpui-fs-sm);\n    font-weight: 600;\n  }\n\n  .dp2-preview-card-content {\n    color: var(--dpui-muted);\n    font-size: var(--dpui-fs-xs);\n  }\n\n  .dp2-dirty-bar {\n    position: sticky;\n    bottom: 0;\n    z-index: var(--dpui-layer-sticky);\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 12px;\n    padding: 10px 14px;\n    border: 1px solid var(--dpui-border);\n    border-radius: var(--dpui-r-md);\n    background: var(--dpui-overlay);\n    box-shadow: var(--dpui-shadow);\n    animation: dp2-dirty-in var(--dpui-dur-open) var(--dpui-spring) both;\n  }\n\n  .dp2-dirty-message {\n    color: var(--dpui-text);\n    font-size: var(--dpui-fs-sm);\n    font-weight: 500;\n  }\n\n  .dp2-dirty-actions {\n    display: flex;\n    flex: none;\n    gap: 8px;\n  }\n\n  [data-readonly=\"true\"] .dp2-dirty-bar {\n    display: none;\n  }\n\n  @container (max-width: 39em) {\n    .dp2-settings-tab-list {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));\n    }\n\n    .dp2-settings-tab {\n      min-width: 0;\n    }\n  }\n\n  @keyframes dp2-settings-panel-in {\n    from {\n      opacity: 0;\n      filter: blur(var(--dpui-blur-enter));\n      transform: translateX(var(--dp2-panel-shift, var(--dpui-dist-travel)));\n    }\n    to {\n      opacity: 1;\n      filter: none;\n      transform: none;\n    }\n  }\n\n  @keyframes dp2-dirty-in {\n    from {\n      opacity: 0;\n      transform: translateY(var(--dpui-dist-nudge));\n    }\n    to {\n      opacity: 1;\n      transform: none;\n    }\n  }\n\n  /* --- src/patterns/models/models.css --- */\n  .dp2-model-list {\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    width: 100%;\n    min-width: 0;\n  }\n\n  .dp2-model-toolbar {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 8px 12px;\n  }\n\n  .dp2-model-search {\n    position: relative;\n    flex: 1 1 200px;\n    min-width: 0;\n  }\n\n  .dp2-model-search .dp2-input {\n    padding-right: 54px;\n  }\n\n  .dp2-model-search-clear {\n    position: absolute;\n    top: 50%;\n    right: 4px;\n    transform: translateY(-50%);\n    border: 0;\n    border-radius: var(--dpui-r-xs);\n    padding: 2px 6px;\n    background: transparent;\n    color: var(--dpui-muted);\n    font: inherit;\n    font-size: var(--dpui-fs-xs);\n    cursor: pointer;\n  }\n\n  .dp2-model-search-clear:hover {\n    background: var(--dpui-hover);\n    color: var(--dpui-text);\n  }\n\n  .dp2-model-toolbar-actions {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 6px;\n  }\n\n  .dp2-model-toolbar-actions .dp2-button {\n    min-height: 32px;\n    border-radius: var(--dpui-r-sm);\n  }\n\n  .dp2-model-count {\n    color: var(--dpui-subtle);\n    font-size: var(--dpui-fs-xs);\n    font-variant-numeric: tabular-nums;\n    margin-right: 4px;\n  }\n\n  .dp2-model-empty {\n    padding: 20px 12px;\n    border-top: 0.5px solid var(--dpui-line);\n    color: var(--dpui-muted);\n    font-size: var(--dpui-fs-sm);\n    text-align: center;\n  }\n\n  .dp2-model-groups {\n    display: flex;\n    flex-direction: column;\n  }\n\n  .dp2-model-group {\n    border-top: 0.5px solid var(--dpui-line);\n  }\n\n  .dp2-model-group-head {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    width: 100%;\n    padding: 10px 0 6px;\n    border: 0;\n    background: transparent;\n    color: var(--dpui-muted);\n    font: inherit;\n    font-size: var(--dpui-fs-xs);\n    font-weight: 650;\n    letter-spacing: 0.03em;\n    text-align: left;\n  }\n\n  .dp2-model-group-toggle {\n    cursor: pointer;\n    transition: color var(--dpui-dur-feedback) var(--dpui-ease);\n  }\n\n  .dp2-model-group-toggle:hover {\n    color: var(--dpui-text);\n  }\n\n  .dp2-model-group-chevron {\n    width: 12px;\n    text-align: center;\n  }\n\n  .dp2-model-group-label {\n    flex: 1 1 auto;\n    min-width: 0;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n\n  .dp2-model-group-count {\n    flex: none;\n    font-variant-numeric: tabular-nums;\n    font-weight: 500;\n  }\n\n  .dp2-model-items {\n    display: flex;\n    flex-direction: column;\n  }\n\n  .dp2-model-row {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 16px;\n    padding: 12px 0;\n    border-top: 0.5px solid var(--dpui-line);\n  }\n\n  .dp2-model-row:first-child {\n    border-top: 0;\n  }\n\n  .dp2-model-row[data-disabled=\"true\"] {\n    opacity: 0.52;\n  }\n\n  .dp2-model-row-info {\n    display: flex;\n    flex-direction: column;\n    gap: 3px;\n    flex: 1 1 auto;\n    min-width: 0;\n  }\n\n  .dp2-model-row-title-line {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 6px;\n  }\n\n  .dp2-model-row-name {\n    color: var(--dpui-text);\n    font-size: var(--dpui-fs-md);\n    font-weight: 500;\n    line-height: 20px;\n  }\n\n  .dp2-model-row-desc,\n  .dp2-model-row-meta {\n    color: var(--dpui-subtle);\n    font-size: var(--dpui-fs-xs);\n    line-height: 18px;\n  }\n\n  .dp2-model-row-trailing {\n    display: flex;\n    align-items: center;\n    flex: none;\n    gap: 8px;\n  }\n\n  .dp2-model-row-actions {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n  }\n\n  /* --- src/patterns/quota/quota.css --- */\n  /* Progress bars */\n  .dp2-quota-bar,\n  .dp2-segmented-quota {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    min-width: 0;\n  }\n\n  .dp2-quota-bar[data-disabled=\"true\"] {\n    opacity: 0.52;\n  }\n\n  .dp2-quota-bar-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n    font-size: var(--dpui-fs-xs);\n  }\n\n  .dp2-quota-bar-label {\n    color: var(--dpui-text);\n    font-weight: 500;\n    min-width: 0;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n\n  .dp2-quota-bar-value {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n    flex: none;\n    color: var(--dpui-muted);\n    font-variant-numeric: tabular-nums;\n  }\n\n  .dp2-quota-bar-badge {\n    padding: 0 5px;\n  }\n\n  .dp2-quota-track,\n  .dp2-segmented-quota-track {\n    position: relative;\n    display: flex;\n    width: 100%;\n    height: 6px;\n    border-radius: var(--dpui-r-pill);\n    background: var(--dpui-track);\n    overflow: hidden;\n  }\n\n  .dp2-quota-bar[data-size=\"sm\"] .dp2-quota-track {\n    height: 4px;\n  }\n\n  .dp2-quota-fill,\n  .dp2-segmented-quota-slice {\n    height: 100%;\n    background: var(--dpui-accent);\n    transition: width var(--dpui-dur-slide) var(--dpui-ease);\n  }\n\n  .dp2-quota-fill {\n    border-radius: var(--dpui-r-pill);\n  }\n\n  .dp2-quota-fill[data-tone=\"ok\"],\n  .dp2-segmented-quota-slice[data-tone=\"ok\"] {\n    background: var(--dpui-success);\n  }\n\n  .dp2-quota-fill[data-tone=\"warn\"],\n  .dp2-segmented-quota-slice[data-tone=\"warn\"] {\n    background: var(--dpui-warning);\n  }\n\n  .dp2-quota-fill[data-tone=\"error\"],\n  .dp2-segmented-quota-slice[data-tone=\"error\"] {\n    background: var(--dpui-error);\n  }\n\n  .dp2-quota-fill[data-tone=\"idle\"],\n  .dp2-quota-fill[data-tone=\"default\"],\n  .dp2-segmented-quota-slice[data-tone=\"idle\"],\n  .dp2-segmented-quota-slice[data-tone=\"default\"] {\n    background: var(--dpui-idle);\n  }\n\n  .dp2-quota-bar-subtitle {\n    color: var(--dpui-subtle);\n    font-size: var(--dpui-fs-xs);\n    line-height: 1.45;\n  }\n\n  .dp2-segmented-quota-legend {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 6px 12px;\n    font-size: var(--dpui-fs-xs);\n  }\n\n  .dp2-segmented-quota-legend-item {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    color: var(--dpui-subtle);\n  }\n\n  .dp2-segmented-quota-legend-label {\n    color: var(--dpui-text);\n  }\n\n  .dp2-segmented-quota-legend-value {\n    font-variant-numeric: tabular-nums;\n  }\n\n  /* Composer pill trigger — compact and restrained for DSH composer bars */\n  .dp2-quota-pill {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    height: 26px;\n    padding: 0 9px;\n    border: 1px solid var(--dpui-border);\n    border-radius: var(--dpui-r-pill);\n    background: transparent;\n    color: var(--dpui-muted);\n    font: inherit;\n    font-size: var(--dpui-fs-xs);\n    font-weight: 500;\n    font-variant-numeric: tabular-nums;\n    line-height: 1;\n    white-space: nowrap;\n    cursor: pointer;\n    transition:\n      background-color var(--dpui-dur-feedback) var(--dpui-ease),\n      border-color var(--dpui-dur-feedback) var(--dpui-ease),\n      color var(--dpui-dur-feedback) var(--dpui-ease);\n  }\n\n  .dp2-quota-pill:hover:not(:disabled),\n  .dp2-quota-pill[aria-expanded=\"true\"] {\n    background: var(--dpui-hover);\n    border-color: var(--dpui-border);\n    color: var(--dpui-text);\n  }\n\n  .dp2-quota-pill:disabled {\n    cursor: not-allowed;\n    opacity: 0.48;\n  }\n\n  .dp2-quota-pill-label {\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n  }\n\n  .dp2-quota-pill-bars {\n    display: inline-flex;\n    flex-direction: column;\n    justify-content: center;\n    flex: none;\n    width: 28px;\n    gap: 2px;\n  }\n\n  .dp2-quota-pill-bars[data-sparse=\"true\"] {\n    gap: 3px;\n  }\n\n  .dp2-quota-mini-bar {\n    display: block;\n    width: 100%;\n    height: 3px;\n    border-radius: var(--dpui-r-pill);\n    background: var(--dpui-track);\n    overflow: hidden;\n  }\n\n  .dp2-quota-pill-bars[data-count=\"3\"] .dp2-quota-mini-bar {\n    height: 4px;\n  }\n\n  .dp2-quota-pill-bars[data-count=\"2\"] .dp2-quota-mini-bar {\n    height: 5px;\n  }\n\n  .dp2-quota-pill-bars[data-count=\"1\"] .dp2-quota-mini-bar {\n    height: 6px;\n  }\n\n  .dp2-quota-mini-fill {\n    display: block;\n    height: 100%;\n    border-radius: var(--dpui-r-pill);\n    background: var(--dpui-accent);\n    transition: width var(--dpui-dur-slide) var(--dpui-ease);\n  }\n\n  .dp2-quota-mini-bar[data-tone=\"ok\"] .dp2-quota-mini-fill {\n    background: var(--dpui-success);\n  }\n\n  .dp2-quota-mini-bar[data-tone=\"warn\"] .dp2-quota-mini-fill {\n    background: var(--dpui-warning);\n  }\n\n  .dp2-quota-mini-bar[data-tone=\"error\"] .dp2-quota-mini-fill {\n    background: var(--dpui-error);\n  }\n\n  .dp2-quota-mini-bar[data-tone=\"idle\"] .dp2-quota-mini-fill,\n  .dp2-quota-mini-bar[data-tone=\"default\"] .dp2-quota-mini-fill {\n    background: var(--dpui-idle);\n  }\n\n  .dp2-quota-pill-flag {\n    color: var(--dpui-warning);\n    font-size: var(--dpui-fs-xs);\n  }\n\n  .dp2-quota-popover {\n    min-width: 280px;\n  }\n\n  .dp2-quota-popover-body {\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n  }\n\n  .dp2-quota-popover-footer {\n    display: flex;\n    justify-content: flex-end;\n    padding-top: 8px;\n    border-top: 0.5px solid var(--dpui-line);\n  }\n\n  /* TurnUsageLine — compact, pure-presentational single-line usage summary */\n  .dp2-turn-usage {\n    display: inline-flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 6px;\n    max-width: 100%;\n    min-width: 0;\n    color: var(--dpui-subtle);\n    font-size: var(--dpui-fs-xs);\n    line-height: 1.4;\n    font-variant-numeric: tabular-nums;\n  }\n\n  .dp2-turn-usage[data-loading=\"true\"] {\n    opacity: 0.64;\n  }\n\n  .dp2-turn-usage-leading {\n    display: inline-flex;\n    align-items: center;\n    flex: none;\n    color: var(--dpui-caption);\n  }\n\n  .dp2-turn-usage-items {\n    display: inline-flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 4px 8px;\n    min-width: 0;\n  }\n\n  .dp2-turn-usage-item {\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n    min-width: 0;\n    max-width: 100%;\n  }\n\n  .dp2-turn-usage-item + .dp2-turn-usage-item::before {\n    content: \"·\";\n    margin-right: 4px;\n    color: var(--dpui-caption);\n  }\n\n  .dp2-turn-usage-item[data-tone=\"ok\"] .dp2-turn-usage-value {\n    color: var(--dpui-success);\n  }\n\n  .dp2-turn-usage-item[data-tone=\"warn\"] .dp2-turn-usage-value {\n    color: var(--dpui-warning);\n  }\n\n  .dp2-turn-usage-item[data-tone=\"error\"] .dp2-turn-usage-value {\n    color: var(--dpui-error);\n  }\n\n  .dp2-turn-usage-item[data-tone=\"brand\"] .dp2-turn-usage-value {\n    color: var(--dpui-accent);\n  }\n\n  .dp2-turn-usage-item[data-tone=\"idle\"] .dp2-turn-usage-value {\n    color: var(--dpui-idle);\n  }\n\n  .dp2-turn-usage-label {\n    color: var(--dpui-caption);\n    white-space: nowrap;\n  }\n\n  .dp2-turn-usage-value {\n    color: var(--dpui-muted);\n    min-width: 0;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n\n  .dp2-turn-usage-approx {\n    color: var(--dpui-caption);\n    flex: none;\n  }\n\n  .dp2-turn-usage-loading {\n    color: var(--dpui-caption);\n  }\n\n  .dp2-turn-usage-refresh {\n    flex: none;\n    padding: 2px 6px;\n    min-height: 22px;\n    font-size: var(--dpui-fs-xs);\n    color: var(--dpui-subtle);\n  }\n\n  .dp2-turn-usage-refresh:hover:not(:disabled) {\n    color: var(--dpui-text);\n    background: var(--dpui-hover);\n  }\n}\n";
		// node_modules/dsh-provider-ui/dist/tokens/generated/tokens.js
		const PROVIDER_UI_STYLE_REVISION = "2026-12-15.1";
		const MOTION_DURATION_MS = {
			"none": 0,
			"instant": 80,
			"feedback": 120,
			"exit": 120,
			"open": 250,
			"slide": 220,
			"bounce": 280
		};
		const MOTION_DURATION_VARS = {
			none: "--dpui-dur-none",
			instant: "--dpui-dur-instant",
			feedback: "--dpui-dur-feedback",
			exit: "--dpui-dur-exit",
			open: "--dpui-dur-open",
			slide: "--dpui-dur-slide",
			bounce: "--dpui-dur-bounce"
		};
		// node_modules/dsh-provider-ui/dist/core/stylesheet.js
		const STYLE_ATTR = "data-dpui-style";
		const REV_ATTR = "data-dpui-rev";
		const REF_COUNT_KEY = Symbol.for("dsh-provider-ui.style-refcount.v2");
		const globalRef = globalThis;
		function refMap() {
			if (!globalRef[REF_COUNT_KEY]) globalRef[REF_COUNT_KEY] = { counts: /* @__PURE__ */ new WeakMap() };
			return globalRef[REF_COUNT_KEY].counts;
		}
		function compareRevisions(a, b) {
			return a.localeCompare(b, "en", { numeric: true });
		}
		/**
		* Mount the versioned `@layer dpui` stylesheet into `doc.head`.
		* Safe across multiple bundled copies: reference-counted per Document, and
		* upgrades in-place if a newer revision mounts on the same page.
		*/
		function mountProviderUiStyles(doc = typeof document === "undefined" ? void 0 : document) {
			if (!doc || !doc.head) return () => void 0;
			const counts = refMap();
			const prevCount = counts.get(doc) ?? 0;
			counts.set(doc, prevCount + 1);
			const selector = `style[${STYLE_ATTR}="v2"]`;
			let styleEl = doc.head.querySelector(selector);
			if (!styleEl) {
				styleEl = doc.createElement("style");
				styleEl.setAttribute(STYLE_ATTR, "v2");
				styleEl.setAttribute(REV_ATTR, PROVIDER_UI_STYLE_REVISION);
				styleEl.textContent = PROVIDER_UI_STYLES;
				doc.head.appendChild(styleEl);
			} else if (compareRevisions("2026-12-15.1", styleEl.getAttribute(REV_ATTR) ?? "") > 0) {
				styleEl.setAttribute(REV_ATTR, PROVIDER_UI_STYLE_REVISION);
				styleEl.textContent = PROVIDER_UI_STYLES;
			}
			let released = false;
			return () => {
				if (released) return;
				released = true;
				const current = counts.get(doc) ?? 0;
				if (current <= 1) {
					counts.delete(doc);
					(doc.head?.querySelector(selector))?.remove();
				} else counts.set(doc, current - 1);
			};
		}
		// node_modules/dsh-provider-ui/dist/core/motion.js
		function parseCssTimeMs(raw) {
			const trimmed = raw.trim();
			if (!trimmed) return null;
			if (trimmed.endsWith("ms")) {
				const val = Number.parseFloat(trimmed.slice(0, -2));
				return Number.isFinite(val) && val >= 0 ? val : null;
			}
			if (trimmed.endsWith("s")) {
				const val = Number.parseFloat(trimmed.slice(0, -1));
				return Number.isFinite(val) && val >= 0 ? val * 1e3 : null;
			}
			const val = Number.parseFloat(trimmed);
			return Number.isFinite(val) && val >= 0 ? val : null;
		}
		/**
		* Detect whether motion should be reduced, honouring both the OS media query
		* and `body[data-dpui-motion="reduced"]`.
		*/
		function isReducedMotion(element) {
			const doc = element?.ownerDocument ?? (typeof document === "undefined" ? void 0 : document);
			if ((doc?.body)?.getAttribute("data-dpui-motion") === "reduced") return true;
			const win = doc?.defaultView ?? (typeof window === "undefined" ? void 0 : window);
			if (win && typeof win.matchMedia === "function") try {
				return win.matchMedia("(prefers-reduced-motion: reduce)").matches;
			} catch {
				return false;
			}
			return false;
		}
		/**
		* Read a motion duration in milliseconds directly from the element's computed
		* CSS custom property, falling back to the single-source token table.
		* Returns `0` when reduced motion is active.
		*/
		function motionMs(element, name) {
			if (isReducedMotion(element)) return 0;
			const fallback = MOTION_DURATION_MS[name];
			if (!element) return fallback;
			const win = element.ownerDocument?.defaultView ?? (typeof window === "undefined" ? void 0 : window);
			if (!win || typeof win.getComputedStyle !== "function") return fallback;
			try {
				return parseCssTimeMs(win.getComputedStyle(element).getPropertyValue(MOTION_DURATION_VARS[name])) ?? fallback;
			} catch {
				return fallback;
			}
		}
		// node_modules/dsh-provider-ui/dist/core/scroller-gutter.js
		const GUTTER_ATTR = "data-dpui-gutter";
		const GUTTER_COUNT_KEY = Symbol.for("dsh-provider-ui.scroller-gutter.v2");
		const globalGutter = globalThis;
		function gutterCounts() {
			if (!globalGutter[GUTTER_COUNT_KEY]) globalGutter[GUTTER_COUNT_KEY] = /* @__PURE__ */ new WeakMap();
			return globalGutter[GUTTER_COUNT_KEY];
		}
		function findScrollContainer(start) {
			let node = start?.parentElement ?? null;
			const win = start?.ownerDocument?.defaultView ?? (typeof window === "undefined" ? void 0 : window);
			if (!win || typeof win.getComputedStyle !== "function") return null;
			while (node && node !== start?.ownerDocument?.documentElement) {
				const overflowY = win.getComputedStyle(node).overflowY;
				if (overflowY === "auto" || overflowY === "scroll") return node;
				node = node.parentElement;
			}
			return null;
		}
		/**
		* Reference-counted `scrollbar-gutter: stable` marker on the nearest vertical
		* scroll container, preventing horizontal layout jitter when switching between
		* short and tall settings tabs.
		*/
		function useStableScrollerGutter(ref, enabled = true) {
			(0, react.useEffect)(() => {
				if (!enabled) return;
				const scroller = findScrollContainer(ref.current);
				if (!scroller) return;
				const counts = gutterCounts();
				const prev = counts.get(scroller) ?? 0;
				counts.set(scroller, prev + 1);
				if (prev === 0) scroller.setAttribute(GUTTER_ATTR, "stable");
				return () => {
					const current = counts.get(scroller) ?? 0;
					if (current <= 1) {
						counts.delete(scroller);
						scroller.removeAttribute(GUTTER_ATTR);
					} else counts.set(scroller, current - 1);
				};
			}, [enabled, ref]);
		}
		// node_modules/dsh-provider-ui/dist/core/overlay/index.js
		/**
		* Small, dependency-free overlay primitives shared by provider bundles.
		*
		* This module deliberately contains no React or DSH imports. Consumers may
		* bundle it more than once; the coordination registry is therefore stored on
		* `Symbol.for` so every copy in a page observes the same stack.
		*/
		const ZOOM_ATTRIBUTE = "data-dpui-page-zoom";
		function parseCssZoom(raw) {
			if (!raw || raw === "normal") return null;
			const value = raw.endsWith("%") ? Number.parseFloat(raw) / 100 : Number.parseFloat(raw);
			return Number.isFinite(value) && value > 0 ? value : null;
		}
		/** Read the effective page CSS zoom factor, defaulting to 1. */
		function pageZoomFactor(doc = typeof document === "undefined" ? void 0 : document) {
			if (!doc) return 1;
			const attrRaw = doc.body?.getAttribute(ZOOM_ATTRIBUTE) ?? doc.documentElement?.getAttribute(ZOOM_ATTRIBUTE);
			if (attrRaw) {
				const value = Number.parseFloat(attrRaw);
				if (Number.isFinite(value) && value > 0) return value;
			}
			const win = doc.defaultView ?? (typeof window === "undefined" ? void 0 : window);
			if (win && typeof win.getComputedStyle === "function") {
				const bodyZoom = doc.body ? parseCssZoom(win.getComputedStyle(doc.body).zoom) : null;
				if (bodyZoom !== null && bodyZoom !== 1) return bodyZoom;
				const rootZoom = doc.documentElement ? parseCssZoom(win.getComputedStyle(doc.documentElement).zoom) : null;
				if (rootZoom !== null && rootZoom !== 1) return rootZoom;
			}
			return 1;
		}
		/** Convert a DOMRect from viewport CSS pixels into the page's fixed-position coordinate space. */
		function inPageRect(rect, factor = pageZoomFactor()) {
			if (!Number.isFinite(factor) || factor <= 0 || factor === 1) return rect;
			return {
				top: rect.top / factor,
				right: rect.right / factor,
				bottom: rect.bottom / factor,
				left: rect.left / factor,
				width: rect.width === void 0 ? void 0 : rect.width / factor,
				height: rect.height === void 0 ? void 0 : rect.height / factor
			};
		}
		/** Convert a viewport size into the page's fixed-position coordinate space. */
		function inPageViewport(viewport, factor = pageZoomFactor()) {
			const safeFactor = Number.isFinite(factor) && factor > 0 ? factor : 1;
			return {
				width: viewport.width / safeFactor,
				height: viewport.height / safeFactor
			};
		}
		/** Return the viewport in the page's fixed-position coordinate space. */
		function pageViewport(win = typeof window === "undefined" ? void 0 : window, factor = pageZoomFactor(win?.document)) {
			return inPageViewport({
				width: win?.innerWidth ?? 0,
				height: win?.innerHeight ?? 0
			}, factor);
		}
		function finite(value, fallback) {
			return Number.isFinite(value) ? value : fallback;
		}
		/**
		* Resolve an anchored overlay position. The requested side is preferred,
		* then the opposite side is tried when it has more room; both axes are
		* clamped to the viewport margin. `maxHeight` caps vertical growth to the
		* available room on the selected side so overlays scroll instead of clipping.
		*/
		function resolveOverlayPosition(anchor, overlay, viewport, options = {}) {
			const margin = Math.max(0, finite(options.margin ?? 12, 12));
			const gap = Math.max(0, finite(options.gap ?? 8, 8));
			const requested = options.side ?? "above";
			const align = options.align ?? "end";
			const width = Math.max(0, finite(overlay.width, 0));
			const height = Math.max(0, finite(overlay.height, 0));
			const vw = Math.max(0, finite(viewport.width, 0));
			const vh = Math.max(0, finite(viewport.height, 0));
			const space = {
				above: Math.max(0, anchor.top - gap - margin),
				below: Math.max(0, vh - anchor.bottom - gap - margin),
				left: Math.max(0, anchor.left - gap - margin),
				right: Math.max(0, vw - anchor.right - gap - margin)
			};
			const opposite = {
				above: "below",
				below: "above",
				left: "right",
				right: "left"
			};
			const primaryNeed = requested === "left" || requested === "right" ? width : height;
			const alternate = opposite[requested];
			const side = space[requested] >= primaryNeed || space[requested] >= space[alternate] ? requested : alternate;
			const minHeight = Math.max(0, finite(options.minHeight ?? 120, 120));
			const maxAvailable = side === "above" || side === "below" ? space[side] : Math.max(0, vh - margin * 2);
			const effectiveCap = Math.min(options.maxHeight ?? 520, Math.max(minHeight, maxAvailable));
			const maxHeight = Math.max(0, Math.min(effectiveCap, Math.max(minHeight, vh - margin * 2)));
			const clampedHeight = Math.min(height, maxHeight);
			const horizontalAlignLeft = align === "end" ? anchor.right - width : anchor.left;
			const horizontalOrigin = align === "end" ? "right" : "left";
			let left = horizontalAlignLeft;
			let top = anchor.bottom + gap;
			let transformOrigin = `${horizontalOrigin} top`;
			if (side === "above") {
				left = horizontalAlignLeft;
				top = anchor.top - clampedHeight - gap;
				transformOrigin = `${horizontalOrigin} bottom`;
			} else if (side === "below") {
				left = horizontalAlignLeft;
				top = anchor.bottom + gap;
				transformOrigin = `${horizontalOrigin} top`;
			} else if (side === "left") {
				left = anchor.left - width - gap;
				top = anchor.bottom - clampedHeight;
				transformOrigin = "right bottom";
			} else {
				left = anchor.right + gap;
				top = anchor.bottom - clampedHeight;
				transformOrigin = "left bottom";
			}
			const maxLeft = Math.max(margin, vw - width - margin);
			const maxTop = Math.max(margin, vh - clampedHeight - margin);
			left = Math.min(Math.max(margin, left), maxLeft);
			top = Math.min(Math.max(margin, top), maxTop);
			return {
				left,
				top,
				maxHeight,
				side,
				transformOrigin
			};
		}
		const REGISTRY_KEY = Symbol.for("dsh-provider-ui.overlay-registry.v2");
		const globalObject = globalThis;
		function registry() {
			const existing = globalObject[REGISTRY_KEY];
			if (existing) return existing;
			const created = {
				popovers: /* @__PURE__ */ new Map(),
				modals: []
			};
			globalObject[REGISTRY_KEY] = created;
			return created;
		}
		/** Open one popover and close all popovers owned by other static copies. */
		function acquirePopover(id, close) {
			const state = registry();
			for (const [key, entry] of Array.from(state.popovers.entries())) if (key !== id) entry.close();
			state.popovers.set(id, {
				id,
				close
			});
			let released = false;
			return () => {
				if (released) return;
				released = true;
				if (state.popovers.get(id)?.close === close) state.popovers.delete(id);
			};
		}
		// node_modules/dsh-provider-ui/dist/context/index.js
		const UiContext = (0, react.createContext)({
			isMobile: false,
			embedded: false,
			messages: DEFAULT_UI_MESSAGES
		});
		function useUi() {
			return (0, react.useContext)(UiContext);
		}
		function UiProvider({ portal, viewport, theme, isMobile, embedded, close, messages, children }) {
			const parent = (0, react.useContext)(UiContext);
			const mergedMessages = (0, react.useMemo)(() => messages ? {
				...parent.messages,
				...messages
			} : parent.messages, [messages, parent.messages]);
			const value = (0, react.useMemo)(() => ({
				portal: portal ?? parent.portal,
				viewport: viewport ?? parent.viewport,
				theme: theme ?? parent.theme,
				isMobile: isMobile ?? parent.isMobile,
				embedded: embedded ?? parent.embedded,
				close: close ?? parent.close,
				messages: mergedMessages
			}), [
				close,
				embedded,
				isMobile,
				mergedMessages,
				parent,
				portal,
				theme,
				viewport
			]);
			return (0, react_jsx_runtime.jsx)(UiContext.Provider, {
				value,
				children
			});
		}
		function detectDocumentTheme(doc) {
			if (!doc) return void 0;
			const root = doc.documentElement;
			const body = doc.body;
			if (root?.hasAttribute("data-ds-dark-theme") || body?.hasAttribute("data-ds-dark-theme") || root?.classList.contains("dark") || body?.classList.contains("dark")) return "dark";
		}
		/**
		* Style scope root (`data-dpui="v2"`). Auto-mounts the versioned `@layer dpui`
		* stylesheet with document-scoped reference counting and propagates resolved
		* light/dark theme surface tokens.
		*/
		function UiRoot({ theme: themeProp, contents = false, className, style, ref, children, ...rest }) {
			const ui = useUi();
			const [detectedTheme, setDetectedTheme] = (0, react.useState)(() => typeof document === "undefined" ? void 0 : detectDocumentTheme(document));
			(0, react.useInsertionEffect)(() => mountProviderUiStyles(), []);
			(0, react.useEffect)(() => {
				const sync = () => setDetectedTheme(detectDocumentTheme(document));
				sync();
				const observer = new window.MutationObserver(sync);
				for (const root of [document.documentElement, document.body]) observer.observe(root, { attributeFilter: ["class", "data-ds-dark-theme"] });
				return () => observer.disconnect();
			}, []);
			const docTheme = detectedTheme ?? "light";
			const explicitTheme = themeProp ?? ui.theme;
			const resolvedTheme = explicitTheme ?? detectedTheme;
			const forcedTheme = explicitTheme && explicitTheme !== docTheme ? explicitTheme : void 0;
			const mergedStyle = contents ? {
				display: "contents",
				...style
			} : style;
			return (0, react_jsx_runtime.jsx)("div", {
				...rest,
				ref,
				className: className ? `dp2-root ${className}` : "dp2-root",
				"data-dpui": "v2",
				"data-dpui-theme": resolvedTheme,
				"data-dpui-theme-force": forcedTheme,
				style: mergedStyle,
				children
			});
		}
		// node_modules/dsh-provider-ui/dist/primitives/basic/components.js
		const join = (...parts) => parts.filter(Boolean).join(" ");
		function toAriaLabel(label, fallback) {
			return typeof label === "string" && label.length > 0 ? label : fallback;
		}
		function Button({ variant = "default", size = "md", loading = false, iconOnly = false, disabled, className, type = "button", children, ref, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("button", {
				...rest,
				ref,
				type,
				className: join("dp2-button", className),
				"data-variant": variant,
				"data-size": size,
				"data-icon-only": iconOnly ? "true" : void 0,
				"data-loading": loading ? "true" : void 0,
				disabled: disabled || loading,
				"aria-busy": loading || void 0,
				children: [loading ? (0, react_jsx_runtime.jsx)("span", {
					className: "dp2-button-spinner",
					"aria-hidden": "true"
				}) : null, (0, react_jsx_runtime.jsx)("span", {
					className: loading ? "dp2-button-content dp2-button-content-loading" : "dp2-button-content",
					children
				})]
			});
		}
		function ConfirmButton({ label, confirmLabel, onConfirm, disabled, resetMs = 3e3, onKeyDown, variant = "danger", ...rest }) {
			const { messages } = useUi();
			const [armed, setArmed] = (0, react.useState)(false);
			const timer = (0, react.useRef)(null);
			const clear = (0, react.useCallback)(() => {
				if (timer.current !== null) clearTimeout(timer.current);
				timer.current = null;
			}, []);
			(0, react.useEffect)(() => clear, [clear]);
			(0, react.useEffect)(() => {
				if (disabled && armed) {
					clear();
					setArmed(false);
				}
			}, [
				armed,
				clear,
				disabled
			]);
			const click = () => {
				if (disabled) return;
				if (armed) {
					clear();
					setArmed(false);
					onConfirm();
					return;
				}
				setArmed(true);
				clear();
				timer.current = setTimeout(() => {
					timer.current = null;
					setArmed(false);
				}, resetMs);
			};
			const keyDown = (event) => {
				if (armed && event.key === "Escape") {
					event.preventDefault();
					event.stopPropagation();
					clear();
					setArmed(false);
				}
				onKeyDown?.(event);
			};
			return (0, react_jsx_runtime.jsx)(Button, {
				...rest,
				variant,
				disabled,
				onClick: click,
				onKeyDown: keyDown,
				"aria-live": "polite",
				"data-confirming": armed ? "true" : void 0,
				children: armed ? confirmLabel ?? messages.confirm : label
			});
		}
		function Switch({ checked, onChange, disabled, className, ref, ...rest }) {
			const [moved, setMoved] = (0, react.useState)(false);
			return (0, react_jsx_runtime.jsx)("button", {
				...rest,
				ref,
				type: "button",
				role: "switch",
				className: join("dp2-switch", className),
				"aria-checked": checked,
				disabled,
				"data-checked": checked ? "true" : "false",
				"data-moved": moved ? "true" : void 0,
				onClick: () => {
					if (disabled) return;
					setMoved(true);
					onChange(!checked);
				},
				children: (0, react_jsx_runtime.jsx)("span", {
					className: "dp2-switch-thumb",
					"aria-hidden": "true"
				})
			});
		}
		function TextInput({ className, ref, ...rest }) {
			return (0, react_jsx_runtime.jsx)("input", {
				...rest,
				ref,
				className: join("dp2-input", className)
			});
		}
		function SecretInput({ showLabel, hideLabel, className, disabled, ref, ...rest }) {
			const { messages } = useUi();
			const [visible, setVisible] = (0, react.useState)(false);
			const currentContent = visible ? hideLabel ?? messages.hideSecret : showLabel ?? messages.showSecret;
			const currentAria = visible ? toAriaLabel(hideLabel, messages.hideSecret) : toAriaLabel(showLabel, messages.showSecret);
			return (0, react_jsx_runtime.jsxs)("span", {
				className: "dp2-secret-input",
				"data-disabled": disabled ? "true" : void 0,
				children: [(0, react_jsx_runtime.jsx)("input", {
					...rest,
					ref,
					disabled,
					type: visible ? "text" : "password",
					className: join("dp2-input", "dp2-secret-input-field", className)
				}), (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "dp2-secret-input-toggle",
					disabled,
					"aria-label": currentAria,
					"aria-pressed": visible,
					onClick: () => setVisible((value) => !value),
					children: (0, react_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: currentContent
					})
				})]
			});
		}
		function Tag({ tone = "default", className, ...rest }) {
			return (0, react_jsx_runtime.jsx)("span", {
				...rest,
				className: join("dp2-tag", className),
				"data-tone": tone
			});
		}
		function StatusDot({ tone = "idle", className, ...rest }) {
			return (0, react_jsx_runtime.jsx)("span", {
				...rest,
				"aria-hidden": "true",
				className: join("dp2-status-dot", className),
				"data-tone": tone
			});
		}
		function Notice({ kind = "info", role, className, ...rest }) {
			return (0, react_jsx_runtime.jsx)("div", {
				...rest,
				className: join("dp2-notice", className),
				"data-kind": kind,
				role: role ?? (kind === "error" ? "alert" : "status")
			});
		}
		function CodeBlock({ copyText, copyLabel, copiedLabel, copyFailedLabel, onCopy, onCopyError, children, className, ...rest }) {
			const { messages } = useUi();
			const [state, setState] = (0, react.useState)("idle");
			const timer = (0, react.useRef)(null);
			(0, react.useEffect)(() => () => {
				if (timer.current !== null) clearTimeout(timer.current);
			}, []);
			const text = copyText ?? (typeof children === "string" ? children : "");
			const reset = () => {
				if (timer.current !== null) clearTimeout(timer.current);
				timer.current = setTimeout(() => setState("idle"), 1500);
			};
			const copyValue = async () => {
				try {
					if (typeof navigator === "undefined" || !navigator.clipboard || typeof navigator.clipboard.writeText !== "function") throw new Error("clipboard-unavailable");
					await navigator.clipboard.writeText(text);
					setState("copied");
					onCopy?.(text);
				} catch (error) {
					setState("failed");
					onCopyError?.(error);
				}
				reset();
			};
			const label = state === "copied" ? copiedLabel ?? messages.copied : state === "failed" ? copyFailedLabel ?? messages.copyFailed : copyLabel ?? messages.copy;
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "dp2-code-block-wrap",
				children: [(0, react_jsx_runtime.jsx)("pre", {
					className: join("dp2-code-block", className),
					...rest,
					children: (0, react_jsx_runtime.jsx)("code", { children })
				}), (0, react_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "subtle",
					className: "dp2-code-block-copy",
					"data-copy-state": state,
					onClick: () => void copyValue(),
					"aria-live": "polite",
					children: label
				})]
			});
		}
		function KeyValueRow({ label, value, className, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("div", {
				...rest,
				className: join("dp2-key-value", className),
				children: [(0, react_jsx_runtime.jsx)("span", {
					className: "dp2-key-value-label",
					children: label
				}), (0, react_jsx_runtime.jsx)("span", {
					className: "dp2-key-value-value",
					children: value
				})]
			});
		}
		function Stack({ gap, className, style, ...rest }) {
			return (0, react_jsx_runtime.jsx)("div", {
				...rest,
				className: join("dp2-stack", className),
				style: {
					...style,
					...gap ? { "--dp2-stack-gap": gap } : void 0
				}
			});
		}
		function Row({ gap, between = false, wrap = true, className, style, ...rest }) {
			return (0, react_jsx_runtime.jsx)("div", {
				...rest,
				className: join("dp2-row", between && "dp2-row-between", !wrap && "dp2-row-nowrap", className),
				style: {
					...style,
					...gap ? { "--dp2-row-gap": gap } : void 0
				}
			});
		}
		function Card({ as = "section", active = false, className, ...rest }) {
			return (0, react_jsx_runtime.jsx)(as, {
				...rest,
				className: join("dp2-card", className),
				"data-active": active ? "true" : void 0
			});
		}
		// node_modules/dsh-provider-ui/dist/primitives/navigation/SegmentedControl.js
		/** Shared sliding-pill track used by both SegmentedControl and SettingsTabs. */
		function SegmentGroup({ className, children, ref, ...rest }) {
			return (0, react_jsx_runtime.jsx)("div", {
				ref,
				className: className ? `dp2-segment-group ${className}` : "dp2-segment-group",
				...rest,
				children
			});
		}
		function activeElement(group) {
			return group.querySelector("[data-active=\"true\"]");
		}
		/**
		* Measures the active segment and writes CSS custom properties for the sliding
		* highlight pill.
		* - Separates DOM reads from writes to avoid layout thrashing.
		* - Compensates for ancestor CSS scale transforms so pills stay aligned during
		*   modal/panel entrance transitions.
		* - Sets `data-has-highlight="true"` before enabling `data-pill-animated="true"`
		*   on the next frame so initial mount is completely still (zero fly-in from 0,0).
		*/
		function useSlidingHighlight(activeKey) {
			const groupRef = (0, react.useRef)(null);
			const frameRef = (0, react.useRef)(null);
			const animFrameRef = (0, react.useRef)(null);
			const lastGeoRef = (0, react.useRef)(null);
			const armedRef = (0, react.useRef)(false);
			const cancelFrames = (0, react.useCallback)(() => {
				if (frameRef.current !== null && typeof cancelAnimationFrame === "function") {
					cancelAnimationFrame(frameRef.current);
					frameRef.current = null;
				}
				if (animFrameRef.current !== null && typeof cancelAnimationFrame === "function") {
					cancelAnimationFrame(animFrameRef.current);
					animFrameRef.current = null;
				}
			}, []);
			const measureAndPlace = (0, react.useCallback)(() => {
				const group = groupRef.current;
				if (!group) return;
				const item = activeElement(group);
				if (!item) {
					lastGeoRef.current = null;
					armedRef.current = false;
					group.removeAttribute("data-has-highlight");
					group.removeAttribute("data-pill-animated");
					return;
				}
				const groupRect = group.getBoundingClientRect();
				const itemRect = item.getBoundingClientRect();
				if (groupRect.width <= 0 || itemRect.width <= 0 || itemRect.height <= 0) return;
				const scale = group.offsetWidth > 0 ? groupRect.width / group.offsetWidth : 1;
				const safeScale = Number.isFinite(scale) && scale > 0 ? scale : 1;
				const x = Math.round(((itemRect.left - groupRect.left) / safeScale - group.clientLeft) * 100) / 100;
				const y = Math.round(((itemRect.top - groupRect.top) / safeScale - group.clientTop) * 100) / 100;
				const w = Math.round(itemRect.width / safeScale * 100) / 100;
				const h = Math.round(itemRect.height / safeScale * 100) / 100;
				const prev = lastGeoRef.current;
				if (prev && prev.x === x && prev.y === y && prev.w === w && prev.h === h) return;
				lastGeoRef.current = {
					x,
					y,
					w,
					h
				};
				group.style.setProperty("--dp2-highlight-x", `${x}px`);
				group.style.setProperty("--dp2-highlight-y", `${y}px`);
				group.style.setProperty("--dp2-highlight-w", `${w}px`);
				group.style.setProperty("--dp2-highlight-h", `${h}px`);
				group.setAttribute("data-has-highlight", "true");
				if (!armedRef.current) {
					armedRef.current = true;
					if (typeof requestAnimationFrame === "function") animFrameRef.current = requestAnimationFrame(() => {
						animFrameRef.current = null;
						groupRef.current?.setAttribute("data-pill-animated", "true");
					});
				}
			}, []);
			const reflow = (0, react.useCallback)(() => {
				if (typeof requestAnimationFrame !== "function") {
					measureAndPlace();
					return;
				}
				if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
				frameRef.current = requestAnimationFrame(() => {
					frameRef.current = null;
					measureAndPlace();
				});
			}, [measureAndPlace]);
			const release = (0, react.useCallback)(() => {
				cancelFrames();
				lastGeoRef.current = null;
				armedRef.current = false;
				const group = groupRef.current;
				if (!group) return;
				group.removeAttribute("data-has-highlight");
				group.removeAttribute("data-pill-animated");
				group.style.removeProperty("--dp2-highlight-x");
				group.style.removeProperty("--dp2-highlight-y");
				group.style.removeProperty("--dp2-highlight-w");
				group.style.removeProperty("--dp2-highlight-h");
			}, [cancelFrames]);
			(0, react.useLayoutEffect)(() => {
				measureAndPlace();
			}, [activeKey, measureAndPlace]);
			(0, react.useLayoutEffect)(() => {
				const group = groupRef.current;
				if (!group) return release;
				const observer = typeof ResizeObserver === "function" ? new ResizeObserver(reflow) : null;
				observer?.observe(group);
				for (const child of Array.from(group.children)) observer?.observe(child);
				let cancelled = false;
				if (typeof document !== "undefined" && document.fonts?.ready) document.fonts.ready.then(() => {
					if (!cancelled) reflow();
				});
				return () => {
					cancelled = true;
					observer?.disconnect();
					release();
				};
			}, [reflow, release]);
			return {
				ref: groupRef,
				handle: {
					reflow,
					release
				}
			};
		}
		// node_modules/dsh-provider-ui/dist/primitives/overlay/index.js
		function mergeRefs(...refs) {
			return (value) => {
				for (const ref of refs) if (typeof ref === "function") ref(value);
				else if (ref && "current" in ref) ref.current = value;
			};
		}
		function useAnimatedPresence(open, ref) {
			const [present, setPresent] = (0, react.useState)(open);
			const [visible, setVisible] = (0, react.useState)(open);
			const timer = (0, react.useRef)(void 0);
			(0, react.useEffect)(() => () => {
				if (timer.current !== void 0) clearTimeout(timer.current);
			}, []);
			(0, react.useEffect)(() => {
				if (open) {
					if (timer.current !== void 0) {
						clearTimeout(timer.current);
						timer.current = void 0;
					}
					setPresent(true);
					queueMicrotask(() => setVisible(true));
					return;
				}
				if (!present) return;
				setVisible(false);
				const node = ref.current;
				const duration = node ? motionMs(node, "exit") : 0;
				if (duration <= 0) {
					setPresent(false);
					return;
				}
				timer.current = setTimeout(() => {
					timer.current = void 0;
					setPresent(false);
				}, duration);
			}, [
				open,
				present,
				ref
			]);
			return {
				present,
				visible
			};
		}
		function canOpen(element) {
			return element !== null && !element.closest("[inert]");
		}
		function overlayStyle(position, visible) {
			return {
				...position ? {
					left: `${position.left}px`,
					top: `${position.top}px`,
					maxHeight: `${position.maxHeight}px`,
					transformOrigin: position.transformOrigin
				} : {},
				...visible ? {} : { pointerEvents: "none" }
			};
		}
		function Popover({ trigger, title, children, open: controlledOpen, defaultOpen = false, onOpenChange, closeLabel, showClose = true, headerAction, className, side = "above", align = "end" }) {
			const ui = useUi();
			const resolvedCloseLabel = closeLabel ?? ui.messages.close;
			const triggerRef = (0, react.useRef)(null);
			const panelRef = (0, react.useRef)(null);
			const openerRef = (0, react.useRef)(null);
			const [uncontrolledOpen, setUncontrolledOpen] = (0, react.useState)(defaultOpen);
			const isControlled = controlledOpen !== void 0;
			const open = isControlled ? controlledOpen : uncontrolledOpen;
			const [position, setPosition] = (0, react.useState)(null);
			const { present, visible } = useAnimatedPresence(open, panelRef);
			const id = `dp2-popover-${(0, react.useId)()}`;
			const titleId = `${id}-title`;
			const hasStringTitle = typeof title === "string" && title.trim().length > 0;
			const releaseRef = (0, react.useRef)(null);
			const setOpen = (0, react.useCallback)((next) => {
				if (next && !canOpen(triggerRef.current)) return;
				if (next) openerRef.current = triggerRef.current;
				if (!isControlled) setUncontrolledOpen(next);
				onOpenChange?.(next);
			}, [isControlled, onOpenChange]);
			const measure = (0, react.useCallback)(() => {
				const anchor = triggerRef.current;
				const panel = panelRef.current;
				if (!anchor || !panel || typeof window === "undefined") return;
				const factor = pageZoomFactor(anchor.ownerDocument);
				const anchorRect = inPageRect(anchor.getBoundingClientRect(), factor);
				const viewport = ui.viewport ? inPageViewport(ui.viewport, factor) : pageViewport(window, factor);
				setPosition(resolveOverlayPosition(anchorRect, {
					width: panel.offsetWidth || 280,
					height: panel.offsetHeight || 160
				}, viewport, {
					side,
					align
				}));
			}, [
				align,
				side,
				ui.viewport
			]);
			(0, react.useLayoutEffect)(() => {
				if (!present) return;
				measure();
				const panel = panelRef.current;
				const anchor = triggerRef.current;
				const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
				if (observer) {
					if (panel) observer.observe(panel);
					if (anchor) observer.observe(anchor);
				}
				const onReposition = () => measure();
				window.addEventListener("resize", onReposition);
				window.addEventListener("scroll", onReposition, true);
				return () => {
					observer?.disconnect();
					window.removeEventListener("resize", onReposition);
					window.removeEventListener("scroll", onReposition, true);
				};
			}, [measure, present]);
			(0, react.useEffect)(() => {
				if (!present || !open) return;
				releaseRef.current?.();
				releaseRef.current = acquirePopover(id, () => setOpen(false));
				return () => {
					releaseRef.current?.();
					releaseRef.current = null;
				};
			}, [
				id,
				open,
				present,
				setOpen
			]);
			const handleEscape = (0, react.useCallback)((event) => {
				if (event.key !== "Escape") return;
				event.preventDefault();
				setOpen(false);
				queueMicrotask(() => openerRef.current?.focus());
			}, [setOpen]);
			(0, react.useEffect)(() => {
				if (!present || !open || typeof document === "undefined") return;
				const onPointerDown = (event) => {
					const target = event.target;
					if (!target || triggerRef.current?.contains(target) || panelRef.current?.contains(target)) return;
					setOpen(false);
				};
				document.addEventListener("pointerdown", onPointerDown, true);
				if (!ui.portal) document.addEventListener("keydown", handleEscape, true);
				return () => {
					document.removeEventListener("pointerdown", onPointerDown, true);
					if (!ui.portal) document.removeEventListener("keydown", handleEscape, true);
				};
			}, [
				handleEscape,
				open,
				present,
				setOpen,
				ui.portal
			]);
			const existingRef = trigger.props.ref;
			const existingOnClick = trigger.props.onClick;
			const triggerWithHandlers = react.default.cloneElement(trigger, {
				ref: mergeRefs(existingRef, triggerRef),
				"aria-haspopup": "dialog",
				"aria-expanded": open,
				onClick: (event) => {
					existingOnClick?.(event);
					if (!event.defaultPrevented) setOpen(!open);
				}
			});
			const panel = present ? (0, react_jsx_runtime.jsxs)("div", {
				ref: panelRef,
				className: className ? `dp2-popover ${className}` : "dp2-popover",
				"data-open": visible ? "true" : "false",
				"data-placement": position?.side ?? side,
				role: "dialog",
				"aria-label": hasStringTitle ? title : void 0,
				"aria-labelledby": hasStringTitle ? void 0 : titleId,
				style: overlayStyle(position, visible),
				tabIndex: -1,
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: "dp2-overlay-head",
					children: [(0, react_jsx_runtime.jsx)("strong", {
						id: titleId,
						className: "dp2-overlay-title",
						title: hasStringTitle ? title : void 0,
						children: title
					}), headerAction !== void 0 || showClose ? (0, react_jsx_runtime.jsxs)("div", {
						className: "dp2-overlay-actions",
						children: [headerAction, showClose ? (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dp2-overlay-close",
							"aria-label": resolvedCloseLabel,
							onClick: () => {
								setOpen(false);
								queueMicrotask(() => openerRef.current?.focus());
							},
							children: resolvedCloseLabel
						}) : null]
					}) : null]
				}), (0, react_jsx_runtime.jsx)("div", {
					className: "dp2-overlay-body",
					children
				})]
			}) : null;
			const Portal = ui.portal;
			const renderedPanel = panel ? Portal ? (0, react_jsx_runtime.jsx)(Portal, {
				onKeyDownCapture: handleEscape,
				children: (0, react_jsx_runtime.jsx)(UiRoot, {
					contents: true,
					children: panel
				})
			}) : panel : null;
			return (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [triggerWithHandlers, renderedPanel] });
		}
		// node_modules/dsh-provider-ui/dist/patterns/settings/DirtyBar.js
		function DirtyBar({ dirty, saving = false, onSave, onDiscard, saveLabel, discardLabel, savingLabel, disabled = false, className, children, ...rest }) {
			const { messages } = useUi();
			if (!dirty) return null;
			const resolvedSave = saveLabel ?? messages.save;
			const resolvedDiscard = discardLabel ?? messages.discard;
			const resolvedSaving = savingLabel ?? messages.saving;
			return (0, react_jsx_runtime.jsxs)("div", {
				className: className ? `dp2-dirty-bar ${className}` : "dp2-dirty-bar",
				role: "region",
				"aria-live": "polite",
				...rest,
				children: [(0, react_jsx_runtime.jsx)("span", {
					className: "dp2-dirty-message",
					children: children ?? (saving ? resolvedSaving : messages.unsavedChanges)
				}), (0, react_jsx_runtime.jsxs)("div", {
					className: "dp2-dirty-actions",
					children: [(0, react_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						disabled: disabled || saving,
						onClick: onDiscard,
						children: resolvedDiscard
					}), (0, react_jsx_runtime.jsx)(Button, {
						variant: "primary",
						loading: saving,
						disabled,
						onClick: onSave,
						children: saving ? resolvedSaving : resolvedSave
					})]
				})]
			});
		}
		// node_modules/dsh-provider-ui/dist/patterns/settings/SettingsGroup.js
		function SettingsGroup({ title, children, className, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("section", {
				className: className ? `dp2-settings-group ${className}` : "dp2-settings-group",
				...rest,
				children: [(0, react_jsx_runtime.jsx)("div", {
					role: "heading",
					"aria-level": 3,
					className: "dp2-settings-group-title",
					children: title
				}), (0, react_jsx_runtime.jsx)("div", {
					className: "dp2-settings-group-content",
					children
				})]
			});
		}
		// node_modules/dsh-provider-ui/dist/patterns/settings/SettingsPage.js
		function SettingsPageBody({ title, description, actions, children, readOnly = false, variant, className }) {
			const ui = useUi();
			const pageRef = (0, react.useRef)(null);
			useStableScrollerGutter(pageRef, true);
			const resolvedVariant = variant ?? (ui.embedded ? "embedded" : "section");
			const hasHeader = title !== void 0 || description !== void 0 || actions !== void 0;
			return (0, react_jsx_runtime.jsxs)("div", {
				ref: pageRef,
				className: className ? `dp2-settings-page ${className}` : "dp2-settings-page",
				"data-variant": resolvedVariant,
				"data-embedded": ui.embedded ? "true" : "false",
				"data-readonly": readOnly ? "true" : void 0,
				children: [hasHeader ? (0, react_jsx_runtime.jsxs)("header", {
					className: "dp2-settings-header",
					children: [(0, react_jsx_runtime.jsxs)("div", {
						className: "dp2-settings-header-text",
						children: [title !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
							role: "heading",
							"aria-level": 2,
							className: "dp2-settings-title",
							children: title
						}) : null, description !== void 0 ? (0, react_jsx_runtime.jsx)("p", {
							className: "dp2-settings-description",
							children: description
						}) : null]
					}), actions !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
						className: "dp2-settings-header-actions",
						children: actions
					}) : null]
				}) : null, (0, react_jsx_runtime.jsx)("fieldset", {
					className: "dp2-settings-fieldset",
					disabled: readOnly,
					children: (0, react_jsx_runtime.jsx)("div", {
						className: "dp2-settings-content",
						children
					})
				})]
			});
		}
		function SettingsPage(props) {
			return (0, react_jsx_runtime.jsx)(UiRoot, {
				className: "dp2-settings-root",
				children: (0, react_jsx_runtime.jsx)(SettingsPageBody, { ...props })
			});
		}
		// node_modules/dsh-provider-ui/dist/patterns/settings/SettingsRow.js
		function SettingsRow({ title, description, control, aside, lead, children, note, noteTone = "muted", sub = false, nested = false, disabled = false, layout = "inline", controlWidth = "compact", className, ...rest }) {
			const content = control ?? children;
			const classes = ["dp2-settings-row", className].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				"data-layout": layout,
				"data-control-width": controlWidth,
				"data-sub": sub ? "true" : void 0,
				"data-nested": nested ? "true" : void 0,
				"data-disabled": disabled ? "true" : void 0,
				...rest,
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: "dp2-settings-row-text",
					children: [
						(0, react_jsx_runtime.jsxs)("div", {
							className: "dp2-settings-row-head",
							children: [(0, react_jsx_runtime.jsxs)("div", {
								className: "dp2-settings-row-title-wrap",
								children: [lead !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
									className: "dp2-settings-row-lead",
									children: lead
								}) : null, (0, react_jsx_runtime.jsx)("div", {
									className: "dp2-settings-row-title",
									children: title
								})]
							}), aside !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
								className: "dp2-settings-row-aside",
								children: aside
							}) : null]
						}),
						description !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
							className: "dp2-settings-row-description",
							children: description
						}) : null,
						note !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
							className: "dp2-settings-row-note",
							"data-tone": noteTone,
							children: note
						}) : null
					]
				}), content !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
					className: "dp2-settings-row-control",
					children: content
				}) : null]
			});
		}
		// node_modules/dsh-provider-ui/dist/patterns/settings/SettingsTabs.js
		function firstEnabled(tabs) {
			return tabs.find((tab) => !tab.disabled)?.id;
		}
		function SettingsTabs({ tabs, value, onChange, ariaLabel = "Settings sections", className }) {
			const [internalValue, setInternalValue] = (0, react.useState)(() => value ?? firstEnabled(tabs));
			const activeValue = value ?? internalValue ?? firstEnabled(tabs);
			const activeIndex = tabs.findIndex((tab) => tab.id === activeValue);
			const prevIndexRef = (0, react.useRef)(activeIndex);
			const [direction, setDirection] = (0, react.useState)("none");
			const baseId = (0, react.useId)();
			const { ref } = useSlidingHighlight(activeValue);
			const buttonsRef = (0, react.useRef)([]);
			if (activeIndex >= 0 && prevIndexRef.current >= 0 && activeIndex !== prevIndexRef.current) {
				const nextDir = activeIndex > prevIndexRef.current ? "forward" : "back";
				prevIndexRef.current = activeIndex;
				if (direction !== nextDir) setDirection(nextDir);
			}
			const pick = (next) => {
				const nextIndex = tabs.findIndex((tab) => tab.id === next);
				if (nextIndex < 0 || tabs[nextIndex]?.disabled) return;
				if (nextIndex !== activeIndex) {
					setDirection(nextIndex >= activeIndex ? "forward" : "back");
					prevIndexRef.current = nextIndex;
				}
				if (value === void 0) setInternalValue(next);
				onChange?.(next);
			};
			const move = (event, index) => {
				let next = -1;
				const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
				if (step) for (let offset = 1; offset <= tabs.length; offset += 1) {
					const candidate = (index + step * offset + tabs.length) % tabs.length;
					if (!tabs[candidate]?.disabled) {
						next = candidate;
						break;
					}
				}
				else if (event.key === "Home") next = tabs.findIndex((tab) => !tab.disabled);
				else if (event.key === "End") {
					for (let candidate = tabs.length - 1; candidate >= 0; candidate -= 1) if (!tabs[candidate]?.disabled) {
						next = candidate;
						break;
					}
				}
				if (next < 0) return;
				event.preventDefault();
				buttonsRef.current[next]?.focus();
				const tab = tabs[next];
				if (tab) pick(tab.id);
			};
			return (0, react_jsx_runtime.jsxs)("div", {
				className: className ? `dp2-settings-tabs ${className}` : "dp2-settings-tabs",
				children: [(0, react_jsx_runtime.jsx)(SegmentGroup, {
					ref,
					role: "tablist",
					"aria-label": ariaLabel,
					className: "dp2-settings-tab-list",
					children: tabs.map((tab, index) => {
						const active = tab.id === activeValue;
						return (0, react_jsx_runtime.jsxs)("button", {
							ref: (node) => {
								buttonsRef.current[index] = node;
							},
							type: "button",
							role: "tab",
							id: `${baseId}-${tab.id}-tab`,
							className: "dp2-segment dp2-settings-tab",
							"aria-selected": active,
							"aria-controls": `${baseId}-${tab.id}-panel`,
							"data-active": active ? "true" : void 0,
							tabIndex: active ? 0 : -1,
							disabled: tab.disabled,
							onClick: () => pick(tab.id),
							onKeyDown: (event) => move(event, index),
							children: [
								tab.icon ? (0, react_jsx_runtime.jsx)("span", {
									className: "dp2-settings-tab-icon",
									"aria-hidden": "true",
									children: tab.icon
								}) : null,
								(0, react_jsx_runtime.jsx)("span", {
									className: "dp2-settings-tab-label",
									children: tab.label
								}),
								tab.badge !== void 0 ? (0, react_jsx_runtime.jsx)("span", {
									className: "dp2-settings-tab-badge",
									children: tab.badge
								}) : null
							]
						}, tab.id);
					})
				}), (0, react_jsx_runtime.jsx)("div", {
					className: "dp2-settings-panels",
					children: tabs.map((tab) => {
						const active = tab.id === activeValue;
						if (!active && !tab.keepMounted) return null;
						return (0, react_jsx_runtime.jsx)("section", {
							id: `${baseId}-${tab.id}-panel`,
							"aria-labelledby": `${baseId}-${tab.id}-tab`,
							className: "dp2-settings-panel",
							"data-active": active ? "true" : void 0,
							"data-direction": active && direction !== "none" ? direction : void 0,
							role: "tabpanel",
							"aria-hidden": !active,
							hidden: !active,
							tabIndex: 0,
							children: tab.content
						}, tab.id);
					})
				})]
			});
		}
		// node_modules/dsh-provider-ui/dist/patterns/models/ModelList.js
		function toSet(input) {
			return input instanceof Set ? input : new Set(input);
		}
		function matchesQuery(model, query) {
			const q = query.trim().toLowerCase();
			if (!q) return true;
			if (model.id.toLowerCase().includes(q)) return true;
			if (model.name.toLowerCase().includes(q)) return true;
			if (model.group && model.group.toLowerCase().includes(q)) return true;
			if (typeof model.description === "string" && model.description.toLowerCase().includes(q)) return true;
			if (model.tags) {
				for (const tag of model.tags) if ((typeof tag === "string" ? tag : tag.label).toLowerCase().includes(q)) return true;
			}
			return false;
		}
		function ModelList({ models, enabledIds, onToggle, onBatchToggle, search: controlledSearch, onSearchChange, searchable = true, searchPlaceholder, collapsibleGroups = true, defaultCollapsedGroups = [], onRefresh, refreshing = false, refreshLabel, refreshingLabel, enableAllLabel, disableAllLabel, clearLabel, emptyState, noMatchesState, renderActions, className }) {
			const { messages } = useUi();
			const [internalSearch, setInternalSearch] = (0, react.useState)("");
			const [collapsed, setCollapsed] = (0, react.useState)(() => new Set(defaultCollapsedGroups));
			const query = controlledSearch ?? internalSearch;
			const setQuery = (next) => {
				if (controlledSearch === void 0) setInternalSearch(next);
				onSearchChange?.(next);
			};
			const enabledSet = (0, react.useMemo)(() => toSet(enabledIds), [enabledIds]);
			const filtered = (0, react.useMemo)(() => models.filter((model) => matchesQuery(model, query)), [models, query]);
			const buckets = (0, react.useMemo)(() => {
				const map = /* @__PURE__ */ new Map();
				for (const model of filtered) {
					const groupName = model.group?.trim() || "";
					const key = groupName || "__ungrouped__";
					const existing = map.get(key);
					if (existing) existing.items.push(model);
					else map.set(key, {
						key,
						label: groupName || void 0,
						items: [model]
					});
				}
				return Array.from(map.values());
			}, [filtered]);
			const totalEnabled = (0, react.useMemo)(() => models.reduce((count, model) => count + (enabledSet.has(model.id) ? 1 : 0), 0), [enabledSet, models]);
			const actionableFiltered = (0, react.useMemo)(() => filtered.filter((model) => !model.disabled), [filtered]);
			const canEnableAny = actionableFiltered.some((model) => !enabledSet.has(model.id));
			const canDisableAny = actionableFiltered.some((model) => enabledSet.has(model.id));
			const toggleGroup = (key) => {
				setCollapsed((prev) => {
					const next = new Set(prev);
					if (next.has(key)) next.delete(key);
					else next.add(key);
					return next;
				});
			};
			const showToolbar = searchable || onRefresh || onBatchToggle || models.length > 0;
			return (0, react_jsx_runtime.jsxs)("div", {
				className: className ? `dp2-model-list ${className}` : "dp2-model-list",
				children: [showToolbar ? (0, react_jsx_runtime.jsxs)("div", {
					className: "dp2-model-toolbar",
					children: [searchable ? (0, react_jsx_runtime.jsxs)("div", {
						className: "dp2-model-search",
						children: [(0, react_jsx_runtime.jsx)(TextInput, {
							type: "search",
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: searchPlaceholder ?? messages.searchModels,
							"aria-label": searchPlaceholder ?? messages.searchModels
						}), query.length > 0 ? (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dp2-model-search-clear",
							"aria-label": clearLabel ?? messages.clear,
							onClick: () => setQuery(""),
							children: clearLabel ?? messages.clear
						}) : null]
					}) : null, (0, react_jsx_runtime.jsxs)("div", {
						className: "dp2-model-toolbar-actions",
						children: [
							(0, react_jsx_runtime.jsxs)("span", {
								className: "dp2-model-count",
								"aria-live": "polite",
								children: [
									messages.enabled,
									" ",
									totalEnabled,
									"/",
									models.length
								]
							}),
							onBatchToggle && actionableFiltered.length > 0 ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "subtle",
								disabled: !canEnableAny,
								onClick: () => onBatchToggle(actionableFiltered.filter((m) => !enabledSet.has(m.id)).map((m) => m.id), true),
								children: enableAllLabel ?? messages.enableAll
							}), (0, react_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "subtle",
								disabled: !canDisableAny,
								onClick: () => onBatchToggle(actionableFiltered.filter((m) => enabledSet.has(m.id)).map((m) => m.id), false),
								children: disableAllLabel ?? messages.disableAll
							})] }) : null,
							onRefresh ? (0, react_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "default",
								loading: refreshing,
								onClick: onRefresh,
								children: refreshing ? refreshingLabel ?? messages.refreshing : refreshLabel ?? messages.refresh
							}) : null
						]
					})]
				}) : null, models.length === 0 ? (0, react_jsx_runtime.jsx)("div", {
					className: "dp2-model-empty",
					children: emptyState ?? messages.noModels
				}) : filtered.length === 0 ? (0, react_jsx_runtime.jsx)("div", {
					className: "dp2-model-empty",
					children: noMatchesState ?? messages.noMatches
				}) : (0, react_jsx_runtime.jsx)("div", {
					className: "dp2-model-groups",
					children: buckets.map((bucket) => {
						const isCollapsed = bucket.label !== void 0 && collapsibleGroups && collapsed.has(bucket.key);
						const groupEnabled = bucket.items.reduce((count, model) => count + (enabledSet.has(model.id) ? 1 : 0), 0);
						return (0, react_jsx_runtime.jsxs)("section", {
							className: "dp2-model-group",
							"data-collapsed": isCollapsed ? "true" : void 0,
							children: [bucket.label !== void 0 ? collapsibleGroups ? (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "dp2-model-group-head dp2-model-group-toggle",
								"aria-expanded": !isCollapsed,
								onClick: () => toggleGroup(bucket.key),
								children: [
									(0, react_jsx_runtime.jsx)("span", {
										className: "dp2-model-group-chevron",
										"aria-hidden": "true",
										children: isCollapsed ? "▸" : "▾"
									}),
									(0, react_jsx_runtime.jsx)("span", {
										className: "dp2-model-group-label",
										children: bucket.label
									}),
									(0, react_jsx_runtime.jsxs)("span", {
										className: "dp2-model-group-count",
										children: [
											groupEnabled,
											"/",
											bucket.items.length
										]
									})
								]
							}) : (0, react_jsx_runtime.jsxs)("div", {
								className: "dp2-model-group-head",
								children: [(0, react_jsx_runtime.jsx)("span", {
									className: "dp2-model-group-label",
									children: bucket.label
								}), (0, react_jsx_runtime.jsxs)("span", {
									className: "dp2-model-group-count",
									children: [
										groupEnabled,
										"/",
										bucket.items.length
									]
								})]
							}) : null, !isCollapsed ? (0, react_jsx_runtime.jsx)("div", {
								className: "dp2-model-items",
								role: "list",
								children: bucket.items.map((model) => {
									const enabled = enabledSet.has(model.id);
									return (0, react_jsx_runtime.jsxs)("div", {
										className: "dp2-model-row",
										role: "listitem",
										"data-enabled": enabled ? "true" : "false",
										"data-disabled": model.disabled ? "true" : void 0,
										children: [(0, react_jsx_runtime.jsxs)("div", {
											className: "dp2-model-row-info",
											children: [
												(0, react_jsx_runtime.jsxs)("div", {
													className: "dp2-model-row-title-line",
													children: [(0, react_jsx_runtime.jsx)("span", {
														className: "dp2-model-row-name",
														children: model.name
													}), model.tags?.map((tag, idx) => {
														const spec = typeof tag === "string" ? { label: tag } : tag;
														return (0, react_jsx_runtime.jsx)(Tag, {
															tone: spec.tone,
															children: spec.label
														}, `${spec.label}-${idx}`);
													})]
												}),
												model.description !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
													className: "dp2-model-row-desc",
													children: model.description
												}) : null,
												model.meta !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
													className: "dp2-model-row-meta",
													children: model.meta
												}) : null
											]
										}), (0, react_jsx_runtime.jsxs)("div", {
											className: "dp2-model-row-trailing",
											children: [renderActions ? (0, react_jsx_runtime.jsx)("div", {
												className: "dp2-model-row-actions",
												children: renderActions(model, enabled)
											}) : null, (0, react_jsx_runtime.jsx)(Switch, {
												checked: enabled,
												disabled: model.disabled,
												"aria-label": model.name,
												onChange: (next) => onToggle(model.id, next)
											})]
										})]
									}, model.id);
								})
							}) : null]
						}, bucket.key);
					})
				})]
			});
		}
		// node_modules/dsh-provider-ui/dist/patterns/quota/Quota.js
		/**
		* Resolve a semantic quota tone from remaining percentage (0..100).
		* Explicitly distinguishes real `0` (`'error'`) from unknown `null`/`undefined`/`NaN` (`'idle'`),
		* as well as `disabled` (`'idle'`) and `stale` (`'warn'`).
		*/
		function resolveQuotaTone(remainingPercent, options = {}) {
			if (options.disabled) return "idle";
			if (options.stale) return "warn";
			if (remainingPercent === null || remainingPercent === void 0 || !Number.isFinite(remainingPercent)) return "idle";
			const errorAt = options.errorThreshold ?? 10;
			const warnAt = options.warnThreshold ?? 30;
			if (remainingPercent <= errorAt) return "error";
			if (remainingPercent <= warnAt) return "warn";
			return "ok";
		}
		function clampPercent(value) {
			return Math.max(0, Math.min(100, value));
		}
		function QuotaProgressBar({ label, valueText, subtitle, percent, tone, stale = false, disabled = false, size = "md", className }) {
			const { messages } = useUi();
			const known = percent !== null && percent !== void 0 && Number.isFinite(percent);
			const clamped = known ? clampPercent(percent) : 0;
			const resolvedTone = tone ?? resolveQuotaTone(percent, {
				stale,
				disabled
			});
			const stateLabel = disabled ? messages.disabled : stale ? messages.stale : !known ? messages.unavailable : void 0;
			return (0, react_jsx_runtime.jsxs)("div", {
				className: className ? `dp2-quota-bar ${className}` : "dp2-quota-bar",
				"data-size": size,
				"data-tone": resolvedTone,
				"data-known": known ? "true" : "false",
				"data-stale": stale ? "true" : void 0,
				"data-disabled": disabled ? "true" : void 0,
				children: [
					label !== void 0 || valueText !== void 0 || stateLabel !== void 0 ? (0, react_jsx_runtime.jsxs)("div", {
						className: "dp2-quota-bar-head",
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: "dp2-quota-bar-label",
							children: label
						}), (0, react_jsx_runtime.jsxs)("span", {
							className: "dp2-quota-bar-value",
							children: [valueText ?? (known ? `${Math.round(clamped)}%` : stateLabel), stale && valueText !== void 0 ? (0, react_jsx_runtime.jsx)(Tag, {
								tone: "warn",
								className: "dp2-quota-bar-badge",
								children: messages.stale
							}) : null]
						})]
					}) : null,
					(0, react_jsx_runtime.jsx)("div", {
						className: "dp2-quota-track",
						role: "progressbar",
						"aria-valuemin": 0,
						"aria-valuemax": 100,
						"aria-valuenow": known ? Math.round(clamped) : void 0,
						"aria-valuetext": typeof valueText === "string" ? valueText : stateLabel,
						"aria-label": typeof label === "string" ? label : void 0,
						children: (0, react_jsx_runtime.jsx)("div", {
							className: "dp2-quota-fill",
							"data-tone": resolvedTone,
							style: { width: known ? `${clamped}%` : "0%" }
						})
					}),
					subtitle !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
						className: "dp2-quota-bar-subtitle",
						children: subtitle
					}) : null
				]
			});
		}
		/**
		* Compact composer-bar quota trigger + anchored popover.
		* Automatically consumes `portal` and `viewport` from `UiContext` (populated
		* by `registerComposerQuotaSlot`) and participates in cross-bundle popover
		* mutex and CSS zoom compensation.
		*/
		function ComposerQuotaPill({ label, title, percent, miniBars, tone, stale = false, unavailable = false, disabled = false, open, defaultOpen, onOpenChange, onRefresh, refreshing = false, refreshLabel, refreshPlacement = "footer", showClose = true, headerAction, closeLabel, side = "above", align = "end", ariaLabel, className, popoverClassName, children }) {
			const { messages } = useUi();
			const knownPercent = !unavailable && percent !== null && percent !== void 0 && Number.isFinite(percent) ? clampPercent(percent) : void 0;
			const resolvedTone = tone ?? resolveQuotaTone(knownPercent ?? null, {
				stale,
				disabled
			});
			const pillBars = miniBars !== void 0 ? miniBars.slice(0, 5) : knownPercent !== void 0 ? [{
				percent: knownPercent,
				tone: resolvedTone
			}] : [];
			const pillTrigger = (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: className ? `dp2-quota-pill ${className}` : "dp2-quota-pill",
				"data-tone": resolvedTone,
				"data-stale": stale ? "true" : void 0,
				"data-unavailable": unavailable ? "true" : void 0,
				disabled,
				"aria-label": ariaLabel,
				children: [
					(0, react_jsx_runtime.jsx)(StatusDot, { tone: resolvedTone }),
					(0, react_jsx_runtime.jsx)("span", {
						className: "dp2-quota-pill-label",
						children: label
					}),
					pillBars.length > 0 ? (0, react_jsx_runtime.jsx)("span", {
						className: "dp2-quota-pill-bars",
						"data-count": pillBars.length,
						"data-sparse": pillBars.length <= 2 ? "true" : void 0,
						"aria-hidden": "true",
						children: pillBars.map((bar, idx) => {
							const barPercent = bar.percent !== null && bar.percent !== void 0 && Number.isFinite(bar.percent) ? clampPercent(bar.percent) : null;
							const barTone = bar.tone ?? resolveQuotaTone(barPercent, { disabled: bar.disabled });
							return (0, react_jsx_runtime.jsx)("span", {
								className: "dp2-quota-mini-bar",
								"data-tone": barTone,
								"data-disabled": bar.disabled ? "true" : void 0,
								children: (0, react_jsx_runtime.jsx)("span", {
									className: "dp2-quota-mini-fill",
									style: { width: barPercent === null ? "0%" : `${barPercent}%` }
								})
							}, `${bar.label ?? "bar"}-${idx}`);
						})
					}) : null,
					stale ? (0, react_jsx_runtime.jsx)("span", {
						className: "dp2-quota-pill-flag",
						children: messages.stale
					}) : null
				]
			});
			const refreshButton = onRefresh ? (0, react_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: refreshPlacement === "header" && showClose ? "ghost" : "subtle",
				loading: refreshing,
				onClick: onRefresh,
				children: refreshing ? messages.refreshing : refreshLabel ?? messages.refresh
			}) : null;
			const resolvedHeaderAction = refreshPlacement === "header" && refreshButton ? headerAction !== void 0 ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [headerAction, refreshButton] }) : refreshButton : headerAction;
			return (0, react_jsx_runtime.jsx)(UiRoot, {
				contents: true,
				children: (0, react_jsx_runtime.jsx)(Popover, {
					trigger: pillTrigger,
					title,
					open,
					defaultOpen,
					onOpenChange,
					closeLabel,
					showClose,
					headerAction: resolvedHeaderAction,
					side,
					align,
					className: popoverClassName ? `dp2-quota-popover ${popoverClassName}` : "dp2-quota-popover",
					children: (0, react_jsx_runtime.jsxs)("div", {
						className: "dp2-quota-popover-body",
						children: [children, refreshPlacement === "footer" && refreshButton ? (0, react_jsx_runtime.jsx)("div", {
							className: "dp2-quota-popover-footer",
							children: refreshButton
						}) : null]
					})
				})
			});
		}
		// node_modules/dsh-provider-ui/dist/adapters/dsh/slots.js
		const SETTINGS_SECTION_SLOT = "settings.section";
		const SETTINGS_SECTION_ICON_SLOT = "settings.section.icon";
		const PLUGIN_BUNDLE_CONFIG_SLOT = "plugins.bundle.config";
		const PLUGIN_ROW_CONFIG_SLOT = "plugins.row.config";
		const COMPOSER_QUOTA_SLOT = "conversation.input.right";
		const MODEL_MENU_OPTIONS_SLOT = "conversation.input.model.options";
		const MODEL_MENU_PANE_SLOT = "conversation.input.model.pane";
		function mount(ctx, install) {
			const fiber = ctx.inject([
				"slots",
				"theme",
				"uiResponsive"
			], ({ slots }) => {
				const releases = [];
				const cleanup = () => {
					for (const release of releases.splice(0).reverse()) release();
				};
				try {
					install((options, component) => {
						const name = options.name;
						releases.push(slots.inject(name, () => slots.register(options, component)));
					});
				} catch (error) {
					cleanup();
					throw error;
				}
				return cleanup;
			});
			return () => fiber.dispose();
		}
		function bridge(Component, meta, embedded) {
			function BridgedSlotEntry(props) {
				const portal = props.useDocumentPortal();
				const viewport = props.useDocumentViewport();
				const scheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
				const isMobile = props.useMobile();
				const messages = typeof meta.messages === "function" ? meta.messages() : meta.messages;
				const close = !embedded && "close" in props && typeof props.close === "function" ? props.close : void 0;
				return (0, react_jsx_runtime.jsx)(UiProvider, {
					portal,
					viewport,
					theme: meta.theme ?? scheme,
					isMobile,
					embedded,
					close: close ? () => close() : void 0,
					messages,
					children: (0, react_jsx_runtime.jsx)(Component, { ...props })
				});
			}
			BridgedSlotEntry.displayName = `DpuiBridge(${Component.displayName || Component.name || "Slot"})`;
			return BridgedSlotEntry;
		}
		function registerSessionListSlot(ctx, name, meta, Component, embedded) {
			const { id, order, label, priority, locale, inject } = meta;
			const Entry = bridge(Component, meta, embedded);
			return mount(ctx, (add) => add({
				name,
				id,
				order,
				label,
				priority,
				locale,
				inject
			}, Entry));
		}
		function registerSessionKeyedSlot(ctx, name, meta, Component, embedded) {
			const { key, priority, locale, inject } = meta;
			const Entry = bridge(Component, meta, embedded);
			return mount(ctx, (add) => add({
				name,
				key,
				priority,
				locale,
				inject
			}, Entry));
		}
		function registerProviderSettings(ctx, meta, Component) {
			const { id, order, label, priority, locale, inject, icon: Icon } = meta;
			const common = {
				priority,
				locale,
				inject
			};
			const Section = bridge((props) => (0, react_jsx_runtime.jsx)(Component, { ...props }), meta, false);
			const Page = bridge(Component, meta, true);
			const Summary = meta.rowKey && meta.summary ? bridge(meta.summary, meta, true) : void 0;
			return mount(ctx, (add) => {
				add({
					name: SETTINGS_SECTION_SLOT,
					id,
					order,
					label,
					...common
				}, Section);
				if (Icon) add({
					name: SETTINGS_SECTION_ICON_SLOT,
					id,
					priority
				}, (props) => (0, react_jsx_runtime.jsx)(Icon, { ...props }));
				if (meta.bundleKey) add({
					name: PLUGIN_BUNDLE_CONFIG_SLOT,
					key: meta.bundleKey,
					...common
				}, (props) => props.view === "page" ? (0, react_jsx_runtime.jsx)(Page, {
					...props,
					view: "page"
				}) : null);
				if (meta.rowKey) add({
					name: PLUGIN_ROW_CONFIG_SLOT,
					key: meta.rowKey,
					...common
				}, (props) => props.view === "page" ? (0, react_jsx_runtime.jsx)(Page, {
					...props,
					view: "page"
				}) : Summary ? (0, react_jsx_runtime.jsx)(Summary, {
					...props,
					view: "summary"
				}) : null);
			});
		}
		/** Register a session-scoped control before the composer submit action. */
		function registerComposerQuotaSlot(ctx, meta, Component) {
			return registerSessionListSlot(ctx, COMPOSER_QUOTA_SLOT, meta, Component, false);
		}
		/** Register a root-menu option inside the composer model picker. Render interactive items with menuitem/menuitemradio/switch roles. */
		function registerModelMenuOptionSlot(ctx, meta, Component) {
			return registerSessionListSlot(ctx, MODEL_MENU_OPTIONS_SLOT, meta, Component, false);
		}
		/** Register a keyed detail pane inside the composer model picker. */
		function registerModelMenuPaneSlot(ctx, meta, Component) {
			return registerSessionKeyedSlot(ctx, MODEL_MENU_PANE_SLOT, meta, Component, true);
		}
		// src/shared/guards.ts
		/**
		* 零 Node 依赖的基础运行时类型守卫与通用微工具（Host 与 Web Client 共用）。
		*/
		function isRecord(value) {
			return typeof value === "object" && value !== null && !Array.isArray(value);
		}
		function errorMessage(error) {
			return error instanceof Error ? error.message : String(error);
		}
		// src/shared/retry.ts
		/**
		* 零 Node 依赖的共享重试原语（Host Typert 注册与 Client `$mount` 共用）。
		*/
		function isAlreadyRegisteredError(error) {
			return /already registered|already mounted|conflicts with an existing remote namespace/i.test(errorMessage(error));
		}
		/**
		* 针对 HMR 重载期间短暂出现的 `already registered` 冲突执行有界退避重试。
		* 返回幂等清理函数，负责取消定时器并在句柄就绪时释放。
		*/
		function startConflictRetry(options) {
			let disposed = false;
			let handle;
			let timer;
			let attempts = 0;
			const scheduleNext = (error) => {
				attempts += 1;
				if (attempts === 1) options.onFirstConflict?.(error);
				if (attempts >= options.maxAttempts) {
					options.onExhausted?.(error);
					return;
				}
				timer = setTimeout(() => {
					run(false);
				}, options.intervalMs);
				if (options.unrefTimer && typeof timer === "object" && timer !== null && "unref" in timer) timer.unref?.();
			};
			const run = (isInitial) => {
				timer = void 0;
				if (disposed || handle !== void 0) return;
				let outcome;
				try {
					outcome = options.attempt(isInitial);
				} catch (error) {
					if (disposed) return;
					if (isAlreadyRegisteredError(error)) {
						scheduleNext(error);
						return;
					}
					options.onFatal?.(error, isInitial);
					if (isInitial) throw error;
					return;
				}
				if (!(outcome !== null && (typeof outcome === "object" || typeof outcome === "function") && "then" in outcome && typeof outcome.then === "function")) {
					handle = outcome;
					return;
				}
				Promise.resolve(outcome).then((resolved) => {
					if (disposed) {
						Promise.resolve(options.release(resolved)).catch(() => void 0);
						return;
					}
					handle = resolved;
				}, (error) => {
					if (disposed) return;
					if (isAlreadyRegisteredError(error)) {
						scheduleNext(error);
						return;
					}
					options.onFatal?.(error, isInitial);
				});
			};
			run(true);
			return () => {
				disposed = true;
				if (timer !== void 0) {
					clearTimeout(timer);
					timer = void 0;
				}
				const current = handle;
				handle = void 0;
				if (current !== void 0) return options.release(current);
			};
		}
		// src/shared/rpc-contract.ts
		const PACKAGE_NAME = "dsh-bundle-antigravity-acp";
		const REMOTE_SERVICE_NAME = "antigravity";
		const PROVIDER_ID = "antigravity-acp";
		/** 兼容精确 `llm-antigravity-acp` 与带前缀 `include:llm-antigravity-acp`。 */
		function isMatchingSettingsNamespaceId(ns, activeNs) {
			if (!ns) return true;
			if (activeNs && ns === activeNs) return true;
			return ns === "llm-antigravity-acp" || ns.endsWith(`:llm-antigravity-acp`);
		}
		/** 从设置文档命名空间列表中定位本插件的条目。 */
		function matchSettingsNamespace(namespaces) {
			if (!namespaces?.length) return void 0;
			return namespaces.find((item) => item?.ns === "llm-antigravity-acp") ?? namespaces.find((item) => typeof item?.ns === "string" && item.ns.endsWith(`:llm-antigravity-acp`));
		}
		const QUOTA_ERROR_CODES = [
			"cli-missing",
			"token-missing",
			"verification-required",
			"request-failed",
			"bad-response"
		];
		const ACCOUNT_AUTH_PHASES = [
			"idle",
			"preparing",
			"waiting",
			"exchanging",
			"done",
			"failed",
			"cancelled"
		];
		const CLI_INSTALL_PHASES = [
			"manifest",
			"downloading",
			"verifying",
			"writing"
		];
		const ANTIGRAVITY_EVENT_KINDS = [
			"accounts-changed",
			"auth-changed",
			"quota-invalidated",
			"quota-updated",
			"models-changed",
			"cli-install-progress"
		];
		const QUOTA_ERROR_CODE_SET = new Set(QUOTA_ERROR_CODES);
		const AUTH_PHASE_SET = new Set(ACCOUNT_AUTH_PHASES);
		const CLI_INSTALL_PHASE_SET = new Set(CLI_INSTALL_PHASES);
		const EVENT_KIND_SET = new Set(ANTIGRAVITY_EVENT_KINDS);
		function strictCodec(typeSymbol, parse) {
			const schema = { parse };
			return {
				mode: "strict",
				typeSymbol,
				create: () => schema
			};
		}
		function assertOptionalString(value, label) {
			if (value === void 0) return void 0;
			if (typeof value !== "string") throw new TypeError(`Invalid ${label}`);
			return value;
		}
		function assertOptionalFiniteNumber(value, label) {
			if (value === void 0) return void 0;
			if (typeof value !== "number" || !Number.isFinite(value)) throw new TypeError(`Invalid ${label}`);
			return value;
		}
		function parseQuotaBucket(value) {
			if (!isRecord(value)) throw new TypeError("Invalid QuotaBucket");
			if (typeof value.name !== "string") throw new TypeError("Invalid QuotaBucket.name");
			if (typeof value.disabled !== "boolean") throw new TypeError("Invalid QuotaBucket.disabled");
			const description = assertOptionalString(value.description, "QuotaBucket.description");
			const win = assertOptionalString(value.window, "QuotaBucket.window");
			const remainingFraction = assertOptionalFiniteNumber(value.remainingFraction, "QuotaBucket.remainingFraction");
			const remainingPct = assertOptionalFiniteNumber(value.remainingPct, "QuotaBucket.remainingPct");
			const remainingAmount = assertOptionalFiniteNumber(value.remainingAmount, "QuotaBucket.remainingAmount");
			const resetTime = assertOptionalString(value.resetTime, "QuotaBucket.resetTime");
			return {
				name: value.name,
				...description === void 0 ? {} : { description },
				...win === void 0 ? {} : { window: win },
				...remainingFraction === void 0 ? {} : { remainingFraction },
				...remainingPct === void 0 ? {} : { remainingPct },
				...remainingAmount === void 0 ? {} : { remainingAmount },
				...resetTime === void 0 ? {} : { resetTime },
				disabled: value.disabled
			};
		}
		function parseQuotaGroup(value) {
			if (!isRecord(value)) throw new TypeError("Invalid QuotaGroup");
			if (typeof value.name !== "string") throw new TypeError("Invalid QuotaGroup.name");
			if (!Array.isArray(value.buckets)) throw new TypeError("Invalid QuotaGroup.buckets");
			const id = assertOptionalString(value.id, "QuotaGroup.id");
			const description = assertOptionalString(value.description, "QuotaGroup.description");
			let models;
			if (value.models !== void 0) {
				if (!Array.isArray(value.models) || !value.models.every((m) => typeof m === "string")) throw new TypeError("Invalid QuotaGroup.models");
				models = value.models;
			}
			return {
				...id === void 0 ? {} : { id },
				name: value.name,
				...description === void 0 ? {} : { description },
				...models === void 0 ? {} : { models },
				buckets: value.buckets.map(parseQuotaBucket)
			};
		}
		function parseReadQuotaRequest(value) {
			if (value === void 0 || value === null) return void 0;
			if (!isRecord(value)) throw new TypeError("Invalid ReadQuotaRequest");
			const { force, model, accountId, mode } = value;
			if (force !== void 0 && typeof force !== "boolean") throw new TypeError("Invalid ReadQuotaRequest.force");
			if (model !== void 0 && (typeof model !== "string" || !model.trim())) throw new TypeError("Invalid ReadQuotaRequest.model");
			if (accountId !== void 0 && (typeof accountId !== "string" || !accountId.trim())) throw new TypeError("Invalid ReadQuotaRequest.accountId");
			if (mode !== void 0 && mode !== "swr" && mode !== "sync") throw new TypeError("Invalid ReadQuotaRequest.mode");
			return {
				...force === void 0 ? {} : { force },
				...model === void 0 ? {} : { model: model.trim() },
				...accountId === void 0 ? {} : { accountId: accountId.trim() },
				...mode === void 0 ? {} : { mode }
			};
		}
		function parseQuotaSnapshot(value) {
			if (!isRecord(value)) throw new TypeError("Invalid QuotaSnapshot");
			if (value.status !== "ok" && value.status !== "error" && value.status !== "loading") throw new TypeError("Invalid QuotaSnapshot.status");
			if (typeof value.updatedAt !== "string") throw new TypeError("Invalid QuotaSnapshot.updatedAt");
			if (!Array.isArray(value.groups)) throw new TypeError("Invalid QuotaSnapshot.groups");
			const accountId = assertOptionalString(value.accountId, "QuotaSnapshot.accountId");
			const plan = assertOptionalString(value.plan, "QuotaSnapshot.plan");
			const requestedModel = assertOptionalString(value.requestedModel, "QuotaSnapshot.requestedModel");
			if (value.stale !== void 0 && typeof value.stale !== "boolean") throw new TypeError("Invalid QuotaSnapshot.stale");
			if (value.refreshing !== void 0 && typeof value.refreshing !== "boolean") throw new TypeError("Invalid QuotaSnapshot.refreshing");
			let error;
			if (value.error !== void 0) {
				if (!isRecord(value.error)) throw new TypeError("Invalid QuotaSnapshot.error");
				if (typeof value.error.code !== "string" || !QUOTA_ERROR_CODE_SET.has(value.error.code)) throw new TypeError("Invalid QuotaSnapshot.error.code");
				if (typeof value.error.message !== "string") throw new TypeError("Invalid QuotaSnapshot.error.message");
				const verificationUrl = assertOptionalString(value.error.verificationUrl, "QuotaSnapshot.error.verificationUrl");
				error = {
					code: value.error.code,
					message: value.error.message,
					...verificationUrl === void 0 ? {} : { verificationUrl }
				};
			}
			return {
				status: value.status,
				updatedAt: value.updatedAt,
				...accountId === void 0 ? {} : { accountId },
				...plan === void 0 ? {} : { plan },
				groups: value.groups.map(parseQuotaGroup),
				...requestedModel === void 0 ? {} : { requestedModel },
				...value.stale === void 0 ? {} : { stale: value.stale },
				...value.refreshing === void 0 ? {} : { refreshing: value.refreshing },
				...error === void 0 ? {} : { error }
			};
		}
		function parseListModelsRequest(value) {
			if (value === void 0 || value === null) return void 0;
			if (!isRecord(value)) throw new TypeError("Invalid ListModelsRequest");
			if (value.force !== void 0 && typeof value.force !== "boolean") throw new TypeError("Invalid ListModelsRequest.force");
			return value.force === void 0 ? {} : { force: value.force };
		}
		function parseModelsResult(value) {
			if (!isRecord(value)) throw new TypeError("Invalid ModelsResult");
			if (value.status !== "ok" && value.status !== "error") throw new TypeError("Invalid ModelsResult.status");
			if (!Array.isArray(value.models)) throw new TypeError("Invalid ModelsResult.models");
			const models = value.models.map((item) => {
				if (!isRecord(item) || typeof item.id !== "string" || typeof item.name !== "string") throw new TypeError("Invalid ModelsResult.models item");
				return {
					id: item.id,
					name: item.name
				};
			});
			const message = assertOptionalString(value.message, "ModelsResult.message");
			return {
				status: value.status,
				models,
				...message === void 0 ? {} : { message }
			};
		}
		function parseStartLoginRequest(value) {
			if (!isRecord(value)) throw new TypeError("Invalid StartLoginRequest");
			if (value.mode !== "add" && value.mode !== "relogin") throw new TypeError("Invalid StartLoginRequest.mode");
			const { id, alias } = value;
			if (id !== void 0 && (typeof id !== "string" || !id.trim())) throw new TypeError("Invalid StartLoginRequest.id");
			if (alias !== void 0 && typeof alias !== "string") throw new TypeError("Invalid StartLoginRequest.alias");
			if (value.mode === "relogin" && !id) throw new TypeError("StartLoginRequest.id is required for relogin");
			return {
				mode: value.mode,
				...id === void 0 ? {} : { id: id.trim() },
				...alias === void 0 ? {} : { alias: alias.slice(0, 80) }
			};
		}
		function parseImportRefreshTokenRequest(value) {
			if (!isRecord(value)) throw new TypeError("Invalid ImportRefreshTokenRequest");
			const mode = value.mode === void 0 ? "add" : value.mode;
			if (mode !== "add" && mode !== "relogin") throw new TypeError("Invalid ImportRefreshTokenRequest.mode");
			const { id, alias, refreshToken } = value;
			if (id !== void 0 && (typeof id !== "string" || !id.trim())) throw new TypeError("Invalid ImportRefreshTokenRequest.id");
			if (alias !== void 0 && typeof alias !== "string") throw new TypeError("Invalid ImportRefreshTokenRequest.alias");
			if (mode === "relogin" && !id) throw new TypeError("ImportRefreshTokenRequest.id is required for relogin");
			if (typeof refreshToken !== "string" || !refreshToken.trim()) throw new TypeError("Invalid ImportRefreshTokenRequest.refreshToken");
			return {
				mode,
				...id === void 0 ? {} : { id: id.trim() },
				...alias === void 0 ? {} : { alias: alias.slice(0, 80) },
				refreshToken: refreshToken.slice(0, 8192)
			};
		}
		function parseSubmitCallbackRequest(value) {
			if (!isRecord(value) || typeof value.callbackUrl !== "string") throw new TypeError("Invalid SubmitCallbackRequest");
			return { callbackUrl: value.callbackUrl.slice(0, 4096) };
		}
		function parseAccountIdRequest(value) {
			if (!isRecord(value) || typeof value.id !== "string" || !value.id.trim()) throw new TypeError("Invalid AccountIdRequest");
			return { id: value.id.trim() };
		}
		function parseAccountView(value) {
			if (!isRecord(value)) throw new TypeError("Invalid AccountView");
			if (typeof value.id !== "string") throw new TypeError("Invalid AccountView.id");
			if (typeof value.alias !== "string") throw new TypeError("Invalid AccountView.alias");
			const email = assertOptionalString(value.email, "AccountView.email");
			if (typeof value.system !== "boolean") throw new TypeError("Invalid AccountView.system");
			if (typeof value.active !== "boolean") throw new TypeError("Invalid AccountView.active");
			if (typeof value.ready !== "boolean") throw new TypeError("Invalid AccountView.ready");
			if (typeof value.createdAt !== "number" || !Number.isFinite(value.createdAt)) throw new TypeError("Invalid AccountView.createdAt");
			return {
				id: value.id,
				alias: value.alias,
				...email === void 0 ? {} : { email },
				system: value.system,
				active: value.active,
				ready: value.ready,
				createdAt: value.createdAt
			};
		}
		function parseAccountAuthView(value) {
			if (!isRecord(value)) throw new TypeError("Invalid AccountAuthView");
			if (typeof value.phase !== "string" || !AUTH_PHASE_SET.has(value.phase)) throw new TypeError("Invalid AccountAuthView.phase");
			const message = assertOptionalString(value.message, "AccountAuthView.message");
			const authUrl = assertOptionalString(value.authUrl, "AccountAuthView.authUrl");
			const accountId = assertOptionalString(value.accountId, "AccountAuthView.accountId");
			const startedAt = assertOptionalFiniteNumber(value.startedAt, "AccountAuthView.startedAt");
			return {
				phase: value.phase,
				...message === void 0 ? {} : { message },
				...authUrl === void 0 ? {} : { authUrl },
				...accountId === void 0 ? {} : { accountId },
				...startedAt === void 0 ? {} : { startedAt }
			};
		}
		function parseAccountsResult(value) {
			if (!isRecord(value)) throw new TypeError("Invalid AccountsResult");
			if (!Array.isArray(value.accounts)) throw new TypeError("Invalid AccountsResult.accounts");
			if (typeof value.activeAccountId !== "string") throw new TypeError("Invalid AccountsResult.activeAccountId");
			if (typeof value.cliInstalled !== "boolean") throw new TypeError("Invalid AccountsResult.cliInstalled");
			const message = assertOptionalString(value.message, "AccountsResult.message");
			return {
				accounts: value.accounts.map(parseAccountView),
				activeAccountId: value.activeAccountId,
				auth: parseAccountAuthView(value.auth),
				cliInstalled: value.cliInstalled,
				...message === void 0 ? {} : { message }
			};
		}
		function parseInstallCliResult(value) {
			if (!isRecord(value) || typeof value.installed !== "boolean" || typeof value.message !== "string") throw new TypeError("Invalid InstallCliResult");
			return {
				installed: value.installed,
				message: value.message
			};
		}
		function parseMaintainStorageRequest(value) {
			if (!isRecord(value) || value.action !== "compact" && value.action !== "clean-old") throw new TypeError("Invalid MaintainStorageRequest");
			return { action: value.action };
		}
		function parseStorageStatsResult(value) {
			if (!isRecord(value)) throw new TypeError("Invalid StorageStatsResult");
			if (value.status !== "ok" && value.status !== "error") throw new TypeError("Invalid StorageStatsResult.status");
			if (typeof value.count !== "number" || !Number.isFinite(value.count)) throw new TypeError("Invalid StorageStatsResult.count");
			if (typeof value.totalSize !== "string") throw new TypeError("Invalid StorageStatsResult.totalSize");
			const backupsSize = assertOptionalString(value.backupsSize, "StorageStatsResult.backupsSize");
			const message = assertOptionalString(value.message, "StorageStatsResult.message");
			return {
				status: value.status,
				count: value.count,
				totalSize: value.totalSize,
				...backupsSize === void 0 ? {} : { backupsSize },
				...message === void 0 ? {} : { message }
			};
		}
		function assertOptionalNonNegativeNumber(value, field) {
			if (value === void 0) return void 0;
			if (typeof value !== "number" || !Number.isFinite(value) || value < 0) throw new TypeError(`Invalid ${field}`);
			return value;
		}
		function parseCliInstallProgress(value) {
			if (!isRecord(value)) throw new TypeError("Invalid CliInstallProgress");
			if (typeof value.phase !== "string" || !CLI_INSTALL_PHASE_SET.has(value.phase)) throw new TypeError("Invalid CliInstallProgress.phase");
			const version = assertOptionalString(value.version, "CliInstallProgress.version");
			const downloadedBytes = assertOptionalNonNegativeNumber(value.downloadedBytes, "CliInstallProgress.downloadedBytes");
			const totalBytes = assertOptionalNonNegativeNumber(value.totalBytes, "CliInstallProgress.totalBytes");
			const percent = assertOptionalNonNegativeNumber(value.percent, "CliInstallProgress.percent");
			if (percent !== void 0 && percent > 100) throw new TypeError("Invalid CliInstallProgress.percent");
			const bytesPerSecond = assertOptionalNonNegativeNumber(value.bytesPerSecond, "CliInstallProgress.bytesPerSecond");
			return {
				phase: value.phase,
				...version === void 0 ? {} : { version },
				...downloadedBytes === void 0 ? {} : { downloadedBytes },
				...totalBytes === void 0 ? {} : { totalBytes },
				...percent === void 0 ? {} : { percent },
				...bytesPerSecond === void 0 ? {} : { bytesPerSecond }
			};
		}
		function parseAntigravityEvent(value) {
			if (!isRecord(value)) throw new TypeError("Invalid AntigravityEvent");
			if (typeof value.kind !== "string" || !EVENT_KIND_SET.has(value.kind)) throw new TypeError("Invalid AntigravityEvent.kind");
			const accountId = assertOptionalString(value.accountId, "AntigravityEvent.accountId");
			const snapshot = value.snapshot === void 0 ? void 0 : parseQuotaSnapshot(value.snapshot);
			const message = assertOptionalString(value.message, "AntigravityEvent.message");
			const installProgress = value.installProgress === void 0 ? void 0 : parseCliInstallProgress(value.installProgress);
			if (typeof value.timestamp !== "number" || !Number.isFinite(value.timestamp)) throw new TypeError("Invalid AntigravityEvent.timestamp");
			return {
				kind: value.kind,
				...accountId === void 0 ? {} : { accountId },
				...snapshot === void 0 ? {} : { snapshot },
				...message === void 0 ? {} : { message },
				...installProgress === void 0 ? {} : { installProgress },
				timestamp: value.timestamp
			};
		}
		const accountsResultCodec = strictCodec(`${PACKAGE_NAME}#AccountsResult`, parseAccountsResult);
		const storageStatsCodec = strictCodec(`${PACKAGE_NAME}#StorageStatsResult`, parseStorageStatsResult);
		const ANTIGRAVITY_RPC_SPEC = {
			readQuota: {
				kind: "unary",
				req: {
					typeSymbol: `${PACKAGE_NAME}#ReadQuotaRequest`,
					parse: parseReadQuotaRequest,
					optional: true
				},
				res: strictCodec(`${PACKAGE_NAME}#QuotaSnapshot`, parseQuotaSnapshot)
			},
			listModels: {
				kind: "unary",
				req: {
					typeSymbol: `${PACKAGE_NAME}#ListModelsRequest`,
					parse: parseListModelsRequest,
					optional: true
				},
				res: strictCodec(`${PACKAGE_NAME}#ModelsResult`, parseModelsResult)
			},
			listAccounts: {
				kind: "unary",
				res: accountsResultCodec
			},
			startAccountLogin: {
				kind: "unary",
				req: {
					typeSymbol: `${PACKAGE_NAME}#StartLoginRequest`,
					parse: parseStartLoginRequest
				},
				res: accountsResultCodec
			},
			importAccountRefreshToken: {
				kind: "unary",
				req: {
					typeSymbol: `${PACKAGE_NAME}#ImportRefreshTokenRequest`,
					parse: parseImportRefreshTokenRequest
				},
				res: accountsResultCodec
			},
			submitAccountCallback: {
				kind: "unary",
				req: {
					typeSymbol: `${PACKAGE_NAME}#SubmitCallbackRequest`,
					parse: parseSubmitCallbackRequest
				},
				res: accountsResultCodec
			},
			cancelAccountLogin: {
				kind: "unary",
				res: accountsResultCodec
			},
			activateAccount: {
				kind: "unary",
				req: {
					typeSymbol: `${PACKAGE_NAME}#AccountIdRequest`,
					parse: parseAccountIdRequest
				},
				res: accountsResultCodec
			},
			removeAccount: {
				kind: "unary",
				req: {
					typeSymbol: `${PACKAGE_NAME}#AccountIdRequest`,
					parse: parseAccountIdRequest
				},
				res: accountsResultCodec
			},
			installCli: {
				kind: "unary",
				res: strictCodec(`${PACKAGE_NAME}#InstallCliResult`, parseInstallCliResult)
			},
			getStorageStats: {
				kind: "unary",
				res: storageStatsCodec
			},
			maintainStorage: {
				kind: "unary",
				req: {
					typeSymbol: `${PACKAGE_NAME}#MaintainStorageRequest`,
					parse: parseMaintainStorageRequest
				},
				res: storageStatsCodec
			},
			watchEvents: {
				kind: "stream",
				res: strictCodec(`${PACKAGE_NAME}#AntigravityEvent`, parseAntigravityEvent)
			}
		};
		function buildInvocationDescriptor(method, spec) {
			if (spec.kind === "stream") return {
				id: `${PACKAGE_NAME}#${REMOTE_SERVICE_NAME}/${method}`,
				service: REMOTE_SERVICE_NAME,
				namespace: REMOTE_SERVICE_NAME,
				method,
				mode: "stream",
				invocation: { kind: "direct" },
				parameters: [],
				cancellation: { parameter: "signal" },
				result: spec.res
			};
			return {
				id: `${PACKAGE_NAME}#${REMOTE_SERVICE_NAME}/${method}`,
				service: REMOTE_SERVICE_NAME,
				namespace: REMOTE_SERVICE_NAME,
				method,
				invocation: { kind: "direct" },
				parameters: spec.req ? [{
					name: "request",
					wire: "request",
					source: "json",
					...spec.req.optional ? { acceptsUndefined: true } : {},
					codec: strictCodec(spec.req.typeSymbol, spec.req.parse)
				}] : [],
				result: spec.res
			};
		}
		const ANTIGRAVITY_REMOTE_INVOCATIONS = Object.entries(ANTIGRAVITY_RPC_SPEC).map(([method, spec]) => buildInvocationDescriptor(method, spec));
		// locale/en.json
		var ui$1 = {
			"settings.pageTitle": "Antigravity ACP",
			"settings.pageDesc": "Manage official agy CLI accounts, model visibility, proxy, and session recovery settings.",
			"settings.tablist": "Antigravity settings tabs",
			"settings.tab.account": "Accounts",
			"settings.tab.models": "Models",
			"settings.tab.advanced": "Connection & Advanced",
			"settings.noDescribe": "Host does not provide settings.describe; plugin settings cannot be edited.",
			"settings.saving": "Saving…",
			"settings.saved": "Saved; active sessions are unaffected.",
			"settings.saveAdvanced": "Save advanced settings",
			"settings.discard": "Discard changes",
			"settings.readonly": "Settings are read-only or the plugin config entry was not found.",
			"settings.invalidAdvanced": "Fix invalid settings before saving, or discard changes.",
			"ui.copy": "Copy",
			"ui.confirm": "Confirm",
			"ui.save": "Save",
			"ui.unsavedChanges": "Unsaved changes",
			"ui.noMatches": "No matches",
			"ui.clear": "Clear",
			"ui.enabled": "Enabled",
			"ui.stale": "Stale",
			"ui.unavailable": "Unavailable",
			"accounts.newAliasPlaceholder": "New account label (optional)",
			"accounts.newAliasLabel": "New account label",
			"accounts.addLogin": "Add account",
			"accounts.importRt": "Import RT",
			"accounts.importRtTitle": "Import account via Refresh Token",
			"accounts.importRtHint": "Only for migrating your own signed-in Antigravity account; do not share or pool accounts. Paste a raw refresh_token or JSON containing refresh_token; the official agy CLI will verify it and fetch the email.",
			"accounts.importRtLabel": "Refresh Token or credential JSON",
			"accounts.importRtPlaceholder": "Paste refresh_token or JSON…",
			"accounts.showToken": "Show",
			"accounts.hideToken": "Hide",
			"accounts.importRtSubmit": "Import",
			"accounts.importRtCancel": "Cancel",
			"accounts.installCli": "Install official CLI",
			"accounts.installingCli": "Installing…",
			"accounts.installingCliNotice": "Downloading and verifying official agy CLI…",
			"accounts.installCliProgress": "Official CLI installation progress",
			"accounts.installStageManifest": "Fetching release manifest…",
			"accounts.installStageDownloading": "Downloading official agy CLI…",
			"accounts.installStageDownloadingVersion": "Downloading official agy CLI {version}",
			"accounts.installStageVerifying": "Verifying checksum (SHA-512)…",
			"accounts.installStageWriting": "Installing binary…",
			"accounts.retry": "Retry",
			"accounts.authInProgress": "Sign-in in progress",
			"accounts.waitingAuth": "Waiting for Google sign-in…",
			"accounts.cancelLogin": "Cancel sign-in",
			"accounts.copyAuthUrl": "Copy sign-in URL",
			"accounts.copied": "Copied",
			"accounts.copyFailed": "Copy failed; select manually",
			"accounts.openAuthPage": "Open Google sign-in page",
			"accounts.callbackLabel": "OAuth callback URL or authorization code",
			"accounts.callbackPlaceholder": "Paste callback URL (https://antigravity.google/oauth-callback?...) or code",
			"accounts.submitCallback": "Submit callback",
			"accounts.activeTag": "Active",
			"accounts.readyTag": "Signed in",
			"accounts.notReadyTag": "Not signed in",
			"accounts.useAccount": "Use account",
			"accounts.relogin": "Sign in again",
			"accounts.delete": "Delete",
			"accounts.confirmDelete": "Confirm delete",
			"accounts.loginSuccess": "Signed in",
			"accounts.loginFailed": "Sign-in failed",
			"accounts.planPrefix": "Plan: ",
			"accounts.planQuota": "Plan quota",
			"accounts.refreshQuota": "Refresh quota",
			"accounts.refreshing": "Refreshing…",
			"accounts.notReadyQuotaHint": "Not signed in; quota will load after signing in.",
			"accounts.groupTitle": "Connected accounts",
			"models.hint": "Toggles apply immediately to the DSH model picker (no manual save needed).",
			"models.searchPlaceholder": "Search model name or ID…",
			"models.refresh": "Refresh catalog",
			"models.refreshing": "Refreshing…",
			"models.selectAll": "Show all",
			"models.selectNone": "Hide all",
			"models.empty": "Model catalog is empty; click Refresh catalog or start a chat first.",
			"models.otherFamily": "Other",
			"models.notInCatalog": "Not in catalog",
			"models.allHiddenWarn": "Hiding all models removes Antigravity from the model picker.",
			"advanced.hint": "These settings hot-reload immediately on save (no DSH restart required).",
			"advanced.group.connection": "Connection & CLI",
			"advanced.group.behavior": "Sessions & UI",
			"advanced.group.compaction": "Auto-compaction",
			"advanced.group.timeouts": "Recycle & cancel grace",
			"advanced.proxyUrl.label": "Outbound proxy URL",
			"advanced.proxyUrl.placeholder": "http://127.0.0.1:7890 (empty inherits host proxy)",
			"advanced.proxyUrl.desc": "Supports HTTP/HTTPS/SOCKS5; always bypasses localhost / 127.0.0.1 / ::1.",
			"advanced.agyCliPath.label": "Official agy CLI path",
			"advanced.agyCliPath.placeholder": "Empty checks AGY_CLI_BIN, PATH, and default install paths",
			"advanced.resumeSessions.label": "Resume sessions across restarts (resumeSessions)",
			"advanced.resumeSessions.desc": "Reattach ACP sessions via session/resume after restart or idle recycle.",
			"advanced.showComposerQuota.label": "Show quota pill beside composer (showComposerQuota)",
			"advanced.showComposerQuota.desc": "Hides the Antigravity quota pill next to the composer and stops its 5-minute background polling.",
			"advanced.enableNativeImageGeneration.label": "Enable built-in Nano Banana image generation (enableNativeImageGeneration)",
			"advanced.enableNativeImageGeneration.desc": "Allows calling agy's native generate_image tool with strict path guards; disabled by default (requires agy >= 1.5.27).",
			"advanced.autoCompactOverride.label": "Auto-compact threshold (autoCompactOverride)",
			"advanced.autoCompactOverride.placeholder": "256K (default)",
			"advanced.autoCompactOverride.desc": "Default 256K. Passed as AGY_CLI_AUTO_COMPACT_OVERRIDE to the managed agy acp process; accepts a token count (e.g. 700000), K/M shorthand (e.g. 800K, 0.5M), or a percentage (e.g. 80%).",
			"advanced.autoCompactOverride.invalid": "Enter a positive token count (e.g. 700000), K/M shorthand (e.g. 800K, 0.5M), or a percentage (e.g. 80%). Empty is not allowed; the effective default is 256K.",
			"advanced.idleRecycleMs.label": "Idle recycle timeout (ms)",
			"advanced.idleRecycleMs.desc": "Default 900000 (15 min), range 0–3600000; 0 disables recycling.",
			"advanced.cancelGraceMs.label": "Cancel grace period (ms)",
			"advanced.cancelGraceMs.desc": "Default 30000, range 0–60000; 0 recycles immediately on cancel.",
			"advanced.invalidRange": "Enter an integer within the allowed range.",
			"advanced.storage.title": "CLI conversation storage",
			"advanced.storage.desc": "Inspect disk usage under agy conversations for the active account. One-shot auxiliary sessions are cleaned automatically; compact idle history or prune sessions older than 30 days on demand.",
			"advanced.storage.loading": "Loading conversation storage stats…",
			"advanced.storage.readFailed": "Failed to read stats",
			"advanced.storage.summary": "{count} saved conversations ({size})",
			"advanced.storage.summaryWithBackups": "{count} saved conversations ({size}, backups {backups})",
			"advanced.storage.refresh": "Refresh stats",
			"advanced.storage.compact": "Compact idle sessions",
			"advanced.storage.compacting": "Compacting…",
			"advanced.storage.cleanOld": "Clean >30d sessions",
			"advanced.storage.confirmCleanOld": "Confirm clean (keep latest 50)",
			"advanced.storage.cleaning": "Cleaning…",
			"quota.window5h": "5h",
			"quota.windowWeekly": "Weekly",
			"quota.windowDefault": "Quota",
			"quota.resetSoon": "Resets soon",
			"quota.resetMin": "Resets in {m}m",
			"quota.resetHourMin": "Resets in {h}h {m}m",
			"quota.resetHour": "Resets in {h}h",
			"quota.resetDayHour": "Resets in {d}d {h}h",
			"quota.loadingQuota": "Loading quota…",
			"quota.noData": "No quota data provided",
			"quota.disabled": "Disabled",
			"quota.disabledWindow": "Window unavailable",
			"quota.unknown": "Unknown",
			"quota.readFailed": "Failed",
			"quota.reading": "Loading",
			"quota.otherGroup": "Other quota",
			"quota.popoverTitle": "Antigravity quota",
			"quota.refresh": "Refresh",
			"quota.close": "Close",
			"quota.remainingSuffix": " remaining",
			"quota.remainingCount": "{n} remaining",
			"quota.noBuckets": "No quota windows",
			"quota.fallbackHint": "Shared quota group",
			"quota.openVerification": "Verify account with Google",
			"quota.separator": ": ",
			"modelMenu.optionLabel": "Account & quota",
			"modelMenu.paneTitle": "Antigravity accounts & quota",
			"modelMenu.accountsTitle": "Switch account",
			"modelMenu.accountsLoading": "Loading accounts…",
			"modelMenu.accountsEmpty": "No accounts available. Sign in from Settings.",
			"modelMenu.quotaTitle": "Current quota",
			"modelMenu.switching": "Switching…",
			"remote.methodUnavailable": "Remote method unavailable",
			"remote.requestTimeout": "Host request timed out; please retry",
			"remote.unknownError": "Unknown error"
		};
		// locale/zh.json
		var ui = {
			"settings.pageTitle": "Antigravity ACP",
			"settings.pageDesc": "管理官方 agy CLI 账号登录、模型可见性、代理与会话恢复配置。",
			"settings.tablist": "Antigravity 设置分页",
			"settings.tab.account": "账号",
			"settings.tab.models": "模型",
			"settings.tab.advanced": "连接与高级",
			"settings.noDescribe": "宿主未提供 settings.describe，无法编辑插件设置",
			"settings.saving": "保存中…",
			"settings.saved": "已保存；进行中的会话不受影响。",
			"settings.saveAdvanced": "保存高级配置",
			"settings.discard": "放弃修改",
			"settings.readonly": "当前配置只读或未找到插件配置条目，无法在线保存。",
			"settings.invalidAdvanced": "存在无效配置，请修正后再保存，或点击放弃修改回退。",
			"ui.copy": "复制",
			"ui.confirm": "确认",
			"ui.save": "保存",
			"ui.unsavedChanges": "有未保存的更改",
			"ui.noMatches": "未找到匹配项",
			"ui.clear": "清除",
			"ui.enabled": "已启用",
			"ui.stale": "缓存",
			"ui.unavailable": "不可用",
			"accounts.newAliasPlaceholder": "新账号备注名（可选）",
			"accounts.newAliasLabel": "新账号备注名",
			"accounts.addLogin": "新增账号登录",
			"accounts.importRt": "导入 RT",
			"accounts.importRtTitle": "通过 Refresh Token 导入账号",
			"accounts.importRtHint": "仅限迁移本人已登录的 Antigravity 账号，禁止跨人共享或池化。粘贴纯 refresh_token 或包含 refresh_token 的 JSON，将交由官方 agy CLI 刷新校验并获取邮箱。",
			"accounts.importRtLabel": "Refresh Token 或凭证 JSON",
			"accounts.importRtPlaceholder": "粘贴 refresh_token 或完整 JSON…",
			"accounts.showToken": "显示",
			"accounts.hideToken": "隐藏",
			"accounts.importRtSubmit": "确认导入",
			"accounts.importRtCancel": "取消",
			"accounts.installCli": "安装官方 CLI",
			"accounts.installingCli": "安装中…",
			"accounts.installingCliNotice": "正在下载并校验官方 agy CLI…",
			"accounts.installCliProgress": "官方 CLI 安装进度",
			"accounts.installStageManifest": "正在读取官方发布信息…",
			"accounts.installStageDownloading": "正在下载官方 agy CLI…",
			"accounts.installStageDownloadingVersion": "正在下载官方 agy CLI {version}",
			"accounts.installStageVerifying": "正在校验安装包（SHA-512）…",
			"accounts.installStageWriting": "正在写入安装目录…",
			"accounts.retry": "重试",
			"accounts.authInProgress": "进行中的授权流程",
			"accounts.waitingAuth": "等待完成 Google 授权…",
			"accounts.cancelLogin": "取消登录",
			"accounts.copyAuthUrl": "复制授权链接",
			"accounts.copied": "已复制",
			"accounts.copyFailed": "复制失败，请手动选中",
			"accounts.openAuthPage": "打开 Google 授权页面",
			"accounts.callbackLabel": "授权回调地址或授权码",
			"accounts.callbackPlaceholder": "粘贴浏览器跳转后的回调地址（https://antigravity.google/oauth-callback?...）或授权码",
			"accounts.submitCallback": "提交回调",
			"accounts.activeTag": "当前使用",
			"accounts.readyTag": "已登录",
			"accounts.notReadyTag": "未登录",
			"accounts.useAccount": "使用此账号",
			"accounts.relogin": "重新登录",
			"accounts.delete": "删除",
			"accounts.confirmDelete": "确认删除",
			"accounts.loginSuccess": "登录成功",
			"accounts.loginFailed": "登录失败",
			"accounts.planPrefix": "套餐：",
			"accounts.planQuota": "套餐额度",
			"accounts.refreshQuota": "刷新额度",
			"accounts.refreshing": "刷新中…",
			"accounts.notReadyQuotaHint": "未登录，完成登录后将自动读取额度",
			"accounts.groupTitle": "已连接账号",
			"models.hint": "点击开关即时生效，立即同步至 DSH 模型选择器（无需手动保存）",
			"models.searchPlaceholder": "搜索模型名称或 ID…",
			"models.refresh": "刷新模型目录",
			"models.refreshing": "刷新目录中…",
			"models.selectAll": "全部显示",
			"models.selectNone": "全部隐藏",
			"models.empty": "模型目录为空；请点击「刷新模型目录」或先发起一次对话。",
			"models.otherFamily": "其它",
			"models.notInCatalog": "不在当前目录",
			"models.allHiddenWarn": "全部隐藏后，Antigravity 将从模型选择器中消失。",
			"advanced.hint": "以下配置支持热更新，保存后立即生效（无需重启 DSH）。",
			"advanced.group.connection": "连接与 CLI",
			"advanced.group.behavior": "会话与界面",
			"advanced.group.compaction": "自动压缩",
			"advanced.group.timeouts": "回收与取消宽限",
			"advanced.proxyUrl.label": "出网代理地址",
			"advanced.proxyUrl.placeholder": "http://127.0.0.1:7890（留空继承宿主代理）",
			"advanced.proxyUrl.desc": "支持 HTTP/HTTPS/SOCKS5；始终自动绕过 localhost / 127.0.0.1 / ::1。",
			"advanced.agyCliPath.label": "官方 agy CLI 路径",
			"advanced.agyCliPath.placeholder": "留空依次查 AGY_CLI_BIN、PATH 和默认安装目录",
			"advanced.resumeSessions.label": "跨进程恢复会话（resumeSessions）",
			"advanced.resumeSessions.desc": "重启或空闲回收后通过 session/resume 接回原 ACP 会话。",
			"advanced.showComposerQuota.label": "在输入框旁显示额度药丸（showComposerQuota）",
			"advanced.showComposerQuota.desc": "关闭后隐藏对话输入框旁的 Antigravity 额度标签，并停止其 5 分钟后台定时轮询。",
			"advanced.enableNativeImageGeneration.label": "启用内置 Nano Banana 生图（enableNativeImageGeneration）",
			"advanced.enableNativeImageGeneration.desc": "允许模型调用 agy 原生 generate_image 生成/编辑图片；关闭时完全剔除并拒绝（需 agy >= 1.5.27）。",
			"advanced.autoCompactOverride.label": "自动压缩阈值（autoCompactOverride）",
			"advanced.autoCompactOverride.placeholder": "256K（默认）",
			"advanced.autoCompactOverride.desc": "默认 256K；以 AGY_CLI_AUTO_COMPACT_OVERRIDE 传给受管 agy acp 进程。接受 token 数（如 700000）、K/M 简写（如 800K、0.5M）或百分比（如 80%）。",
			"advanced.autoCompactOverride.invalid": "请输入正数：token 数（如 700000）、K/M 简写（如 800K、0.5M）或百分比（如 80%）。不能留空；默认值为 256K。",
			"advanced.idleRecycleMs.label": "空闲回收时长（毫秒）",
			"advanced.idleRecycleMs.desc": "默认 900000（15 分钟），范围 0–3600000；0 表示不回收。",
			"advanced.cancelGraceMs.label": "取消宽限期（毫秒）",
			"advanced.cancelGraceMs.desc": "默认 30000，范围 0–60000；0 表示取消后立即回收。",
			"advanced.invalidRange": "请输入允许范围内的整数。",
			"advanced.storage.title": "CLI 会话磁盘存储",
			"advanced.storage.desc": "查看当前账号在 agy conversations 中累积的历史会话体积。一次性辅助会话会自动清理；可按需压缩冗余或清理 30 天前旧会话。",
			"advanced.storage.loading": "正在统计会话存储占用…",
			"advanced.storage.readFailed": "读取失败",
			"advanced.storage.summary": "已保存 {count} 个会话（共 {size}）",
			"advanced.storage.summaryWithBackups": "已保存 {count} 个会话（共 {size}，备份 {backups}）",
			"advanced.storage.refresh": "刷新统计",
			"advanced.storage.compact": "压缩冗余历史",
			"advanced.storage.compacting": "压缩中…",
			"advanced.storage.cleanOld": "清理 30 天前旧会话",
			"advanced.storage.confirmCleanOld": "确认清理（保留最近 50 个）",
			"advanced.storage.cleaning": "清理中…",
			"quota.window5h": "5h",
			"quota.windowWeekly": "周",
			"quota.windowDefault": "额度",
			"quota.resetSoon": "即将重置",
			"quota.resetMin": "{m} 分钟后重置",
			"quota.resetHourMin": "{h} 小时 {m} 分后重置",
			"quota.resetHour": "{h} 小时后重置",
			"quota.resetDayHour": "{d} 天 {h} 小时后重置",
			"quota.loadingQuota": "正在读取额度…",
			"quota.noData": "未返回额度数据",
			"quota.disabled": "已停用",
			"quota.disabledWindow": "窗口不可用",
			"quota.unknown": "未知",
			"quota.readFailed": "读取失败",
			"quota.reading": "读取中",
			"quota.otherGroup": "其他额度",
			"quota.popoverTitle": "Antigravity 额度",
			"quota.refresh": "刷新",
			"quota.close": "关闭",
			"quota.remainingSuffix": "剩余",
			"quota.remainingCount": "余 {n} 次",
			"quota.noBuckets": "暂无额度窗口数据",
			"quota.fallbackHint": "共享主族额度",
			"quota.openVerification": "前往 Google 完成账号验证",
			"quota.separator": "：",
			"modelMenu.optionLabel": "账号与额度",
			"modelMenu.paneTitle": "Antigravity 账号与额度",
			"modelMenu.accountsTitle": "切换账号",
			"modelMenu.accountsLoading": "正在读取账号列表…",
			"modelMenu.accountsEmpty": "暂无可用账号，请前往设置页登录。",
			"modelMenu.quotaTitle": "当前额度",
			"modelMenu.switching": "切换中…",
			"remote.methodUnavailable": "远程方法不可用",
			"remote.requestTimeout": "请求 Host 超时，请稍后重试",
			"remote.unknownError": "未知错误"
		};
		// src/client/i18n.ts
		const CLIENT_LOCALE_NS = "dsh-bundle-antigravity-acp";
		const CLIENT_LOCALE_ZH = ui;
		const CLIENT_LOCALE_EN = ui$1;
		function formatTemplate(template, params) {
			if (!params) return template;
			return template.replace(/\{(\w+)\}/g, (_match, name) => params[name] === void 0 ? `{${name}}` : String(params[name]));
		}
		function createStaticTranslator(lang = "zh") {
			const dict = lang === "en" ? CLIENT_LOCALE_EN : CLIENT_LOCALE_ZH;
			return (key, params) => formatTemplate(dict[key] ?? CLIENT_LOCALE_ZH[key] ?? key, params);
		}
		function registerClientLocales(locale) {
			if (!locale) return () => void 0;
			const disposers = [];
			for (const [lang, dict] of [["zh", CLIENT_LOCALE_ZH], ["en", CLIENT_LOCALE_EN]]) try {
				disposers.push(locale.register(CLIENT_LOCALE_NS, lang, dict));
			} catch {}
			return () => {
				for (const dispose of disposers) dispose();
			};
		}
		function buildProviderUiMessages(t) {
			return {
				showSecret: t("accounts.showToken"),
				hideSecret: t("accounts.hideToken"),
				copy: t("ui.copy"),
				copied: t("accounts.copied"),
				copyFailed: t("accounts.copyFailed"),
				confirm: t("ui.confirm"),
				close: t("quota.close"),
				save: t("ui.save"),
				discard: t("settings.discard"),
				saving: t("settings.saving"),
				unsavedChanges: t("ui.unsavedChanges"),
				refresh: t("quota.refresh"),
				refreshing: t("accounts.refreshing"),
				searchModels: t("models.searchPlaceholder"),
				noModels: t("models.empty"),
				noMatches: t("ui.noMatches"),
				clear: t("ui.clear"),
				enableAll: t("models.selectAll"),
				disableAll: t("models.selectNone"),
				enabled: t("ui.enabled"),
				stale: t("ui.stale"),
				unavailable: t("ui.unavailable"),
				disabled: t("quota.disabled")
			};
		}
		function resolveProviderUiMessages(locale) {
			const fallback = createStaticTranslator((locale?.getSnapshot()?.active ?? "zh").toLowerCase().startsWith("en") ? "en" : "zh");
			const bound = locale?.bind(CLIENT_LOCALE_NS);
			const t = (key, params) => {
				if (bound) {
					const translated = bound(key, params);
					if (translated && translated !== key) return formatTemplate(translated, params);
				}
				return fallback(key, params);
			};
			return buildProviderUiMessages(t);
		}
		function resolveLangFromSnapshot(snapshotKey) {
			return (snapshotKey.split(":")[0] ?? "zh").toLowerCase().startsWith("en") ? "en" : "zh";
		}
		function useClientTranslator(locale) {
			const subscribe = react.default.useCallback((onStoreChange) => locale ? locale.subscribe(onStoreChange) : () => void 0, [locale]);
			const getSnapshot = react.default.useCallback(() => {
				if (!locale) return "zh:0";
				const snap = locale.getSnapshot();
				return `${snap.active}:${snap.revision}`;
			}, [locale]);
			const snapshotKey = react.default.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
			return react.default.useMemo(() => {
				const fallback = createStaticTranslator(resolveLangFromSnapshot(snapshotKey));
				const bound = locale?.bind(CLIENT_LOCALE_NS);
				return (key, params) => {
					if (bound) {
						const translated = bound(key, params);
						if (translated && translated !== key) return formatTemplate(translated, params);
					}
					return fallback(key, params);
				};
			}, [locale, snapshotKey]);
		}
		// src/shared/model-families.ts
		const TIER_SUFFIX_RE = /-(none|low|medium|high|xhigh|max)$/i;
		// src/shared/model-groups.ts
		/**
		* Host 与 Web Client 共享的模型展示分组、上游驱动额度分组与隐藏列表规范化（纯函数，无 Node 依赖）。
		*
		* 设计边界：
		* - 模型列表展示分组（`modelDisplayGroup`）仅负责 UI 归类，按厂商/主前缀动态推导，不写死特定子系列；
		* - 额度分组（`groupedQuotas`）完全以上游返回的 `QuotaGroup` 为准，保留原始组名、描述与模型归属列表；
		* - 模型到额度组的匹配（`resolveQuotaGroupForModel`）采用 4 级匹配：
		*   1. 上游 `models` 显式声明（`exact`）
		*   2. 模型高特异性子词元匹配组名/描述（`specific`，如上游有独立 Argon 组时优先命中）
		*   3. 主家族词元匹配组名/描述（`family-fallback`，无独立组时透明回退至所属主家族组）
		*   4. 未命中返回 `undefined`。
		*/
		/** 拆词时忽略的泛化修饰词（避免 `pro` / `preview` 等词误匹配无关额度组）。 */
		const GENERIC_MODEL_TOKENS = /* @__PURE__ */ new Set([
			"pro",
			"preview",
			"latest",
			"exp",
			"experimental",
			"beta",
			"alpha",
			"chat",
			"thinking",
			"model",
			"models",
			"oss"
		]);
		const DISPLAY_GROUP_PRIORITY = [
			"gemini",
			"claude",
			"gpt"
		];
		const CANONICAL_DISPLAY_NAMES = {
			gemini: "Gemini",
			claude: "Claude",
			gpt: "GPT"
		};
		/** 去掉模型 ID 末尾的思考档位后缀（如 `-xhigh`）。 */
		function stripModelTierSuffix(modelId) {
			return modelId.trim().replace(TIER_SUFFIX_RE, "");
		}
		/**
		* 为设置页模型列表推导展示分组（与额度池解耦，按主前缀动态归类）。
		*/
		function modelDisplayGroup(id, fallbackName = "其它") {
			const trimmed = id?.trim();
			if (!trimmed) return {
				key: "other",
				name: fallbackName
			};
			const lower = trimmed.toLowerCase();
			if (/gemini/i.test(lower)) return {
				key: "gemini",
				name: "Gemini"
			};
			if (/claude/i.test(lower)) return {
				key: "claude",
				name: "Claude"
			};
			if (/(?:^|[^a-z0-9])gpt(?:[^a-z0-9]|$)/i.test(lower)) return {
				key: "gpt",
				name: "GPT"
			};
			const firstToken = lower.split(/[^a-z0-9]+/).find((token) => /[a-z]/.test(token));
			if (!firstToken) return {
				key: "other",
				name: fallbackName
			};
			const canonical = CANONICAL_DISPLAY_NAMES[firstToken];
			if (canonical) return {
				key: firstToken,
				name: canonical
			};
			return {
				key: firstToken,
				name: firstToken.charAt(0).toUpperCase() + firstToken.slice(1)
			};
		}
		/** 设置页模型分组排序权重（常见厂商靠前，未知动态分组按字典序，other 垫底）。 */
		function compareModelDisplayGroups(a, b) {
			if (a.key === b.key) return 0;
			if (a.key === "other") return 1;
			if (b.key === "other") return -1;
			const ai = DISPLAY_GROUP_PRIORITY.indexOf(a.key);
			const bi = DISPLAY_GROUP_PRIORITY.indexOf(b.key);
			if (ai !== -1 && bi !== -1) return ai - bi;
			if (ai !== -1) return -1;
			if (bi !== -1) return 1;
			return a.name.localeCompare(b.name);
		}
		/** 规范化隐藏模型列表：去空白、去重、字典序排序，确保脏值比较与序列化稳定。 */
		function canonicalHiddenModels(input) {
			if (!Array.isArray(input)) return [];
			const unique = /* @__PURE__ */ new Set();
			for (const item of input) {
				if (typeof item !== "string") continue;
				const trimmed = item.trim();
				if (trimmed) unique.add(trimmed);
			}
			return [...unique].sort();
		}
		function sameHiddenModels(a, b) {
			const left = canonicalHiddenModels(a);
			const right = canonicalHiddenModels(b);
			if (left.length !== right.length) return false;
			return left.every((value, index) => value === right[index]);
		}
		/**
		* 以上游返回的 `groups` 为准构建额度分组视图（按 id/名称合并同类项，保留空 buckets 组便于排障）。
		*/
		function groupedQuotas$1(data, fallbackOtherName = "其他额度") {
			const entries = /* @__PURE__ */ new Map();
			for (const group of data?.groups ?? []) {
				const id = group.id?.trim() || void 0;
				const name = group.name?.trim() || fallbackOtherName;
				const key = (id ?? name).toLowerCase();
				const buckets = Array.isArray(group.buckets) ? group.buckets : [];
				const models = Array.isArray(group.models) ? group.models.map((m) => m.trim()).filter(Boolean) : [];
				const existing = entries.get(key);
				if (existing) {
					existing.buckets.push(...buckets);
					if (!existing.description && group.description?.trim()) existing.description = group.description.trim();
					if (models.length > 0) {
						const seen = new Set(existing.models);
						for (const m of models) if (!seen.has(m)) {
							seen.add(m);
							existing.models.push(m);
						}
					}
				} else entries.set(key, {
					key,
					...id ? { id } : {},
					name,
					...group.description?.trim() ? { description: group.description.trim() } : {},
					models: [...new Set(models)],
					buckets: [...buckets]
				});
			}
			return [...entries.values()];
		}
		function extractModelTokens(modelId) {
			const tokens = stripModelTierSuffix(modelId).toLowerCase().split(/[^a-z0-9]+/).filter((token) => token.length >= 2 && /[a-z]/.test(token) && !GENERIC_MODEL_TOKENS.has(token));
			if (tokens.length === 0) return { specifics: [] };
			const [primary, ...rest] = tokens;
			return {
				primary,
				specifics: [...new Set(rest)]
			};
		}
		function groupHaystack(group) {
			return [
				group.id,
				group.name,
				group.description
			].filter(Boolean).join(" ").toLowerCase();
		}
		function escapeRegExp(input) {
			return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		}
		function hasWholeToken(haystack, token) {
			return new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(token)}(?:[^a-z0-9]|$)`, "i").test(haystack);
		}
		function pickBestCandidate(candidates) {
			if (candidates.length === 0) return void 0;
			return [...candidates].sort((a, b) => {
				const aHasBuckets = a.group.buckets.length > 0 ? 1 : 0;
				const bHasBuckets = b.group.buckets.length > 0 ? 1 : 0;
				if (aHasBuckets !== bHasBuckets) return bHasBuckets - aHasBuckets;
				return b.score - a.score;
			})[0]?.group;
		}
		/**
		* 为给定模型匹配最相关的上游额度组，并返回命中层级（`exact` / `specific` / `family-fallback`）。
		*/
		function resolveQuotaGroupForModel(groups, model) {
			if (!model?.trim() || groups.length === 0) return void 0;
			const normModel = model.trim().toLowerCase();
			const baseModel = stripModelTierSuffix(normModel);
			const exactHit = pickBestCandidate(groups.filter((group) => group.models.some((declared) => {
				const normDeclared = declared.trim().toLowerCase();
				return normDeclared === normModel || normDeclared === baseModel;
			})).map((group) => ({
				group,
				score: 1
			})));
			if (exactHit) return {
				group: exactHit,
				matchKind: "exact"
			};
			const { primary, specifics } = extractModelTokens(model);
			if (specifics.length > 0) {
				const specificCandidates = [];
				for (const group of groups) {
					const haystack = groupHaystack(group);
					let hits = 0;
					for (const token of specifics) if (hasWholeToken(haystack, token)) hits += 1;
					if (hits > 0) specificCandidates.push({
						group,
						score: hits
					});
				}
				const specificHit = pickBestCandidate(specificCandidates);
				if (specificHit) return {
					group: specificHit,
					matchKind: "specific"
				};
			}
			if (primary) {
				const familyCandidates = [];
				for (const group of groups) if (hasWholeToken(groupHaystack(group), primary)) familyCandidates.push({
					group,
					score: 1
				});
				const familyHit = pickBestCandidate(familyCandidates);
				if (familyHit) return {
					group: familyHit,
					matchKind: "family-fallback"
				};
			}
		}
		// src/client/remote.ts
		/**
		* Web Client 侧 `remote:antigravity` 挂载、一元 RPC 调用与 `watchEvents` 实时事件流封装。
		*
		* 复用 `src/shared/rpc-contract.ts` 的唯一契约；绝不把 `remote:antigravity` 写进插件 `inject`。
		*/
		function unwrapEnvelope(result) {
			if (isRecord(result) && typeof result.ok === "boolean") {
				const env = result;
				if (env.ok) return env.value;
				throw new Error(env.error?.message || "Unknown error");
			}
			return result;
		}
		function withTimeout(promise, ms, message) {
			let timer;
			return Promise.race([Promise.resolve(promise), new Promise((_resolve, reject) => {
				timer = setTimeout(() => reject(new Error(message)), ms);
			})]).finally(() => {
				if (timer !== void 0) clearTimeout(timer);
			});
		}
		const FACE_WAIT_MS = 2e4;
		const FACE_POLL_MS = 80;
		const CALL_TIMEOUT_MS = 35e3;
		/**
		* 客户端等待 `installCli` RPC 的总超时上限（16.5 分钟）。
		* 必须严格大于宿主侧 `AGY_CLI_INSTALL_TIMEOUT_MS`（60s manifest）+ `AGY_CLI_DOWNLOAD_TIMEOUT_MS`（15m 下载）
		* 与 Windows Defender 重命名重试余量，避免 333 MB 未压缩 Windows `.exe` 在慢网下被客户端提前误报超时。
		*/
		const INSTALL_CLI_TIMEOUT_MS = 99e4;
		const STREAM_RECONNECT_MS = 3e3;
		const TRANSIENT_TRANSPORT_RE = /\bHTTP\s*(?:502|503|504)\b|transport failure|failed to fetch|networkerror|load failed/i;
		const READ_RETRY_DELAYS_MS = [350, 1100];
		/** 判断错误是否属于网关/代理瞬态传输故障（如宿主短暂重启导致的 HTTP 502/503/504）。 */
		function isTransientTransportError(error) {
			const message = error instanceof Error ? error.message : String(error);
			return TRANSIENT_TRANSPORT_RE.test(message);
		}
		function readRemoteFace(ctx) {
			const viaGet = ctx.get?.(`remote:antigravity`) ?? ctx.get?.(`remote.antigravity`);
			return viaGet && typeof viaGet.readQuota === "function" ? viaGet : void 0;
		}
		function readSettingsFace(ctx) {
			const viaGet = ctx.get?.("remote:settings") ?? ctx.get?.("remote.settings");
			if (viaGet && typeof viaGet.describe === "function" && typeof viaGet.mutate === "function") return viaGet;
			if (typeof ctx.get !== "function") {
				const direct = ctx.remote?.settings;
				if (direct && typeof direct.describe === "function" && typeof direct.mutate === "function") return direct;
			}
		}
		async function waitForSettingsFace(ctx, timeoutMs = FACE_WAIT_MS) {
			const immediate = readSettingsFace(ctx);
			if (immediate) return immediate;
			const deadline = Date.now() + timeoutMs;
			while (Date.now() < deadline) {
				const face = readSettingsFace(ctx);
				if (face) return face;
				await new Promise((resolve) => setTimeout(resolve, FACE_POLL_MS));
			}
			throw new Error("remote:settings 未就绪，请确认宿主设置服务已启用");
		}
		/**
		* 构造跨 DSH 0.3.x（`remote.settings`）与 0.4.x（`remote:settings`）兼容的远程设置代理。
		* 使客户端插件顶层 `inject` 无需硬编码点号或冒号关联键，兼顾 0.3.x 兼容与 0.4.x 去过渡层后的长期稳定。
		*/
		function createSettingsRemoteFacade(ctx) {
			const rawRemote = ctx.remote;
			const hasSettings = readSettingsFace(ctx) !== void 0 || typeof ctx.get === "function" || rawRemote?.settings !== void 0;
			return {
				...typeof rawRemote?.$mount === "function" ? { $mount: (spec) => rawRemote.$mount(spec) } : {},
				...typeof rawRemote?.$on === "function" ? { $on: (event, listener) => rawRemote.$on(event, listener) } : {},
				...hasSettings ? { settings: {
					describe: async () => (await waitForSettingsFace(ctx)).describe(),
					mutate: async (entryId, ops, revision) => (await waitForSettingsFace(ctx)).mutate(entryId, ops, revision)
				} } : {}
			};
		}
		async function waitForRemoteFace(ctx, timeoutMs = FACE_WAIT_MS) {
			const deadline = Date.now() + timeoutMs;
			while (Date.now() < deadline) {
				const face = readRemoteFace(ctx);
				if (face) return face;
				await new Promise((resolve) => setTimeout(resolve, FACE_POLL_MS));
			}
			throw new Error("remote:antigravity 未就绪，请确认宿主插件已启用");
		}
		async function mountAntigravityRemote(ctx) {
			if (typeof ctx.remote?.$mount !== "function") return () => void 0;
			const dispose = await ctx.remote.$mount({
				package: PACKAGE_NAME,
				descriptors: [...ANTIGRAVITY_REMOTE_INVOCATIONS]
			});
			return typeof dispose === "function" ? dispose : () => void 0;
		}
		function createAntigravityClientApi(ctx) {
			const quotaListeners = /* @__PURE__ */ new Set();
			const accountQuotaListeners = /* @__PURE__ */ new Map();
			const accountListeners = /* @__PURE__ */ new Set();
			const hostEventListeners = /* @__PURE__ */ new Set();
			const composerQuotaListeners = /* @__PURE__ */ new Set();
			const reconnectListeners = /* @__PURE__ */ new Set();
			let composerQuotaVisible;
			let currentQuotaCache = null;
			const accountQuotaCache = /* @__PURE__ */ new Map();
			let activeAccountIdCache = null;
			let streamConnected = false;
			let accountsEpoch = 0;
			let mutationEpoch = 0;
			let globalQuotaEpoch = 0;
			let currentQuotaEpoch = 0;
			const accountQuotaEpochs = /* @__PURE__ */ new Map();
			const inflightCurrent = /* @__PURE__ */ new Map();
			const inflightAccount = /* @__PURE__ */ new Map();
			let inflightListAccounts;
			const accountEpochFor = (accountId) => accountQuotaEpochs.get(accountId) ?? 0;
			const bumpAccountsEpoch = () => {
				accountsEpoch += 1;
				inflightListAccounts = void 0;
				return accountsEpoch;
			};
			const invalidateCurrentQuota = () => {
				currentQuotaEpoch += 1;
				currentQuotaCache = null;
				inflightCurrent.clear();
			};
			const clearInflightForAccount = (accountId) => {
				const prefix = `${accountId}:`;
				for (const key of inflightAccount.keys()) if (key.startsWith(prefix)) inflightAccount.delete(key);
			};
			const emitCurrentQuota = (snapshot) => {
				currentQuotaCache = snapshot;
				for (const listener of quotaListeners) listener(snapshot);
			};
			const notifyCurrentQuota = (snapshot) => {
				for (const listener of quotaListeners) listener(snapshot);
			};
			const emitAccountQuota = (accountId, snapshot) => {
				accountQuotaCache.set(accountId, snapshot);
				const set = accountQuotaListeners.get(accountId);
				if (set) for (const listener of set) listener(snapshot);
			};
			const notifyAccountQuota = (accountId, snapshot) => {
				const set = accountQuotaListeners.get(accountId);
				if (set) for (const listener of set) listener(snapshot);
			};
			const notifyAccountChanged = (options) => {
				bumpAccountsEpoch();
				if (options?.invalidate) {
					globalQuotaEpoch += 1;
					currentQuotaEpoch += 1;
					currentQuotaCache = null;
					accountQuotaCache.clear();
					inflightCurrent.clear();
					inflightAccount.clear();
				}
				for (const listener of accountListeners) listener();
			};
			const observeAccounts = (result, options) => {
				const prevActive = activeAccountIdCache;
				activeAccountIdCache = result.activeAccountId;
				if (options?.forceSwitch === true || prevActive !== null && result.activeAccountId !== prevActive) {
					currentQuotaEpoch += 1;
					inflightCurrent.clear();
					const cachedForNext = accountQuotaCache.get(result.activeAccountId);
					if (cachedForNext && cachedForNext.status === "ok") emitCurrentQuota(cachedForNext);
					else currentQuotaCache = null;
				}
				return result;
			};
			const call = async (invoke, timeoutMs = CALL_TIMEOUT_MS) => {
				const raw = invoke(await waitForRemoteFace(ctx));
				if (!raw) throw new Error("Remote method unavailable");
				return unwrapEnvelope(await withTimeout(raw, timeoutMs, "Host request timed out; please retry"));
			};
			/** 幂等读操作专用：遭遇 HTTP 502/503/504 等瞬态传输抖动时短退避自动重试，平滑吸收宿主重启或代理闪断。 */
			const callRead = async (invoke, timeoutMs = CALL_TIMEOUT_MS) => {
				let attempt = 0;
				while (true) try {
					return await call(invoke, timeoutMs);
				} catch (error) {
					if (!isTransientTransportError(error) || attempt >= READ_RETRY_DELAYS_MS.length) throw error;
					const delay = READ_RETRY_DELAYS_MS[attempt];
					attempt += 1;
					await new Promise((resolve) => setTimeout(resolve, delay));
				}
			};
			const handleIncomingHostEvent = (raw) => {
				let event;
				try {
					event = parseAntigravityEvent(raw);
				} catch {
					return;
				}
				if (event.kind === "quota-invalidated") {
					if (event.accountId) {
						accountQuotaEpochs.set(event.accountId, accountEpochFor(event.accountId) + 1);
						accountQuotaCache.delete(event.accountId);
						clearInflightForAccount(event.accountId);
						if (activeAccountIdCache === event.accountId || activeAccountIdCache === null) invalidateCurrentQuota();
					} else notifyAccountChanged({ invalidate: true });
				} else if (event.kind === "quota-updated" && event.snapshot) {
					const snapshot = event.snapshot;
					if (event.accountId) {
						if (snapshot.status === "ok") emitAccountQuota(event.accountId, snapshot);
						else notifyAccountQuota(event.accountId, snapshot);
						if (activeAccountIdCache === event.accountId || activeAccountIdCache === null) {
							if (snapshot.status === "ok") emitCurrentQuota(snapshot);
							else notifyCurrentQuota(snapshot);
						}
					} else if (snapshot.status === "ok") emitCurrentQuota(snapshot);
					else notifyCurrentQuota(snapshot);
				} else if (event.kind === "accounts-changed") notifyAccountChanged();
				for (const listener of hostEventListeners) try {
					listener(event);
				} catch {}
			};
			const mutateAccounts = (invoke, options) => {
				const startMutationEpoch = ++mutationEpoch;
				bumpAccountsEpoch();
				options?.before?.();
				return call(invoke).then((res) => {
					options?.after?.();
					if (startMutationEpoch !== mutationEpoch) return res;
					bumpAccountsEpoch();
					return observeAccounts(res, options?.forceSwitch ? { forceSwitch: true } : void 0);
				});
			};
			return {
				async readCurrentQuota(req) {
					const inflightKey = `${req?.force === true ? "1" : "0"}:${req?.model ?? ""}`;
					const existing = inflightCurrent.get(inflightKey);
					if (existing) return existing;
					const activeAtStart = activeAccountIdCache;
					const startGlobalEpoch = globalQuotaEpoch;
					const startCurrentEpoch = currentQuotaEpoch;
					const startAccountEpoch = activeAtStart ? accountEpochFor(activeAtStart) : 0;
					const task = (async () => {
						const swrReq = {
							...req,
							mode: "swr"
						};
						const snapshot = await callRead((face) => face.readQuota?.(swrReq));
						const stillCurrent = startGlobalEpoch === globalQuotaEpoch && startCurrentEpoch === currentQuotaEpoch && (activeAtStart === null || activeAtStart === activeAccountIdCache);
						if (stillCurrent && snapshot.accountId) activeAccountIdCache = snapshot.accountId;
						const effectiveAccountId = snapshot.accountId ?? activeAtStart;
						if (snapshot.status === "ok" && stillCurrent) {
							emitCurrentQuota(snapshot);
							if (effectiveAccountId && (activeAtStart === null || accountEpochFor(effectiveAccountId) === startAccountEpoch)) emitAccountQuota(effectiveAccountId, snapshot);
						}
						return snapshot;
					})().finally(() => {
						if (inflightCurrent.get(inflightKey) === task) inflightCurrent.delete(inflightKey);
					});
					inflightCurrent.set(inflightKey, task);
					return task;
				},
				async readAccountQuota(accountId, force = false) {
					const inflightKey = `${accountId}:${force ? "1" : "0"}`;
					const existing = inflightAccount.get(inflightKey);
					if (existing) return existing;
					const startGlobalEpoch = globalQuotaEpoch;
					const startAccountEpoch = accountEpochFor(accountId);
					const task = (async () => {
						const snapshot = await callRead((face) => face.readQuota?.({
							accountId,
							force,
							mode: "swr"
						}));
						const stillValid = startGlobalEpoch === globalQuotaEpoch && accountEpochFor(accountId) === startAccountEpoch;
						if (snapshot.status === "ok" && stillValid) {
							emitAccountQuota(accountId, snapshot);
							if (activeAccountIdCache === accountId) emitCurrentQuota(snapshot);
						}
						return snapshot;
					})().finally(() => {
						if (inflightAccount.get(inflightKey) === task) inflightAccount.delete(inflightKey);
					});
					inflightAccount.set(inflightKey, task);
					return task;
				},
				getCachedCurrentQuota() {
					return currentQuotaCache;
				},
				getCachedAccountQuota(accountId) {
					const direct = accountQuotaCache.get(accountId);
					if (direct) return direct;
					if (activeAccountIdCache === accountId && currentQuotaCache) return currentQuotaCache;
					return null;
				},
				subscribeCurrentQuota(listener) {
					quotaListeners.add(listener);
					return () => {
						quotaListeners.delete(listener);
					};
				},
				subscribeAccountQuota(accountId, listener) {
					let set = accountQuotaListeners.get(accountId);
					if (!set) {
						set = /* @__PURE__ */ new Set();
						accountQuotaListeners.set(accountId, set);
					}
					set.add(listener);
					return () => {
						set?.delete(listener);
						if (set && set.size === 0) accountQuotaListeners.delete(accountId);
					};
				},
				notifyAccountChanged,
				subscribeAccountChanged(listener) {
					accountListeners.add(listener);
					return () => {
						accountListeners.delete(listener);
					};
				},
				subscribeHostEvents(listener) {
					hostEventListeners.add(listener);
					return () => {
						hostEventListeners.delete(listener);
					};
				},
				startEventStream() {
					let stopped = false;
					let hadDisconnect = false;
					let controller;
					let reconnectTimer;
					const run = async () => {
						while (!stopped) {
							try {
								const face = await waitForRemoteFace(ctx);
								if (stopped || typeof face.watchEvents !== "function") return;
								controller = new AbortController();
								const iterable = await face.watchEvents(controller.signal);
								if (!iterable || typeof iterable[Symbol.asyncIterator] !== "function") return;
								streamConnected = true;
								if (hadDisconnect) {
									hadDisconnect = false;
									for (const listener of reconnectListeners) try {
										listener();
									} catch {}
								}
								for await (const raw of iterable) {
									if (stopped) break;
									handleIncomingHostEvent(raw);
								}
							} catch {} finally {
								streamConnected = false;
							}
							if (stopped) return;
							hadDisconnect = true;
							await new Promise((resolve) => {
								reconnectTimer = setTimeout(resolve, STREAM_RECONNECT_MS);
							});
						}
					};
					run();
					return () => {
						stopped = true;
						streamConnected = false;
						if (reconnectTimer !== void 0) clearTimeout(reconnectTimer);
						controller?.abort();
					};
				},
				isEventStreamConnected() {
					return streamConnected;
				},
				subscribeStreamReconnected(listener) {
					reconnectListeners.add(listener);
					return () => {
						reconnectListeners.delete(listener);
					};
				},
				getComposerQuotaVisible() {
					return composerQuotaVisible;
				},
				setComposerQuotaVisible(visible) {
					if (composerQuotaVisible === visible) return;
					composerQuotaVisible = visible;
					for (const listener of composerQuotaListeners) listener(visible);
				},
				subscribeComposerQuotaVisible(listener) {
					composerQuotaListeners.add(listener);
					return () => {
						composerQuotaListeners.delete(listener);
					};
				},
				listModels: (force = false) => callRead((face) => face.listModels?.({ force })),
				listAccounts() {
					if (inflightListAccounts) return inflightListAccounts;
					const startAccountsEpoch = accountsEpoch;
					const task = callRead((face) => face.listAccounts?.()).then((res) => startAccountsEpoch === accountsEpoch ? observeAccounts(res) : res).finally(() => {
						if (inflightListAccounts === task) inflightListAccounts = void 0;
					});
					inflightListAccounts = task;
					return task;
				},
				startAccountLogin: (req) => mutateAccounts((face) => face.startAccountLogin?.(req)),
				importAccountRefreshToken: (req) => {
					return mutateAccounts((face) => face.importAccountRefreshToken?.(req), { forceSwitch: activeAccountIdCache === null });
				},
				submitAccountCallback: (callbackUrl) => mutateAccounts((face) => face.submitAccountCallback?.({ callbackUrl })),
				cancelAccountLogin: () => mutateAccounts((face) => face.cancelAccountLogin?.()),
				activateAccount: (id) => mutateAccounts((face) => face.activateAccount?.({ id }), {
					forceSwitch: true,
					before: invalidateCurrentQuota
				}),
				removeAccount: (id) => {
					const affectedCurrent = activeAccountIdCache === id || activeAccountIdCache === null;
					const purge = () => {
						accountQuotaEpochs.set(id, accountEpochFor(id) + 1);
						accountQuotaCache.delete(id);
						clearInflightForAccount(id);
					};
					return mutateAccounts((face) => face.removeAccount?.({ id }), {
						forceSwitch: affectedCurrent,
						before: () => {
							purge();
							if (affectedCurrent) invalidateCurrentQuota();
						},
						after: purge
					});
				},
				installCli: () => call((face) => face.installCli?.(), INSTALL_CLI_TIMEOUT_MS),
				getStorageStats: () => callRead((face) => face.getStorageStats?.()),
				maintainStorage: (action) => call((face) => face.maintainStorage?.({ action }), 13e4)
			};
		}
		// src/client/settings/AdvancedTab.tsx
		/**
		* 设置页「连接与高级」标签（适配 `dsh-provider-ui@1.2.3` `SettingsGroup` + `SettingsRow` + `Switch`）。
		*/
		function extractAdvancedSettings(value) {
			const idleRaw = typeof value?.idleRecycleMs === "number" && Number.isFinite(value.idleRecycleMs) ? String(Math.trunc(value.idleRecycleMs)) : "900000";
			const graceRaw = typeof value?.cancelGraceMs === "number" && Number.isFinite(value.cancelGraceMs) ? String(Math.trunc(value.cancelGraceMs)) : "30000";
			return {
				proxyUrl: typeof value?.proxyUrl === "string" ? value.proxyUrl : "",
				agyCliPath: typeof value?.agyCliPath === "string" ? value.agyCliPath : "",
				resumeSessions: value?.resumeSessions !== false,
				showComposerQuota: value?.showComposerQuota !== false,
				enableNativeImageGeneration: value?.enableNativeImageGeneration === true,
				autoCompactOverride: typeof value?.autoCompactOverride === "string" ? value.autoCompactOverride : "256K",
				idleRecycleMs: idleRaw,
				cancelGraceMs: graceRaw
			};
		}
		function sameAdvancedSettings(a, b) {
			return a.proxyUrl.trim() === b.proxyUrl.trim() && a.agyCliPath.trim() === b.agyCliPath.trim() && a.resumeSessions === b.resumeSessions && a.showComposerQuota === b.showComposerQuota && a.enableNativeImageGeneration === b.enableNativeImageGeneration && a.autoCompactOverride.trim() === b.autoCompactOverride.trim() && a.idleRecycleMs.trim() === b.idleRecycleMs.trim() && a.cancelGraceMs.trim() === b.cancelGraceMs.trim();
		}
		function parseBoundedInt(raw, min, max) {
			const trimmed = raw.trim();
			if (!/^\d+$/.test(trimmed)) return void 0;
			const num = Number.parseInt(trimmed, 10);
			if (!Number.isSafeInteger(num) || num < min || num > max) return void 0;
			return num;
		}
		/** `AGY_CLI_AUTO_COMPACT_OVERRIDE` accepts a positive integer token count, K/M shorthand or a percentage. */
		function isValidAutoCompactOverride(raw) {
			const trimmed = raw.trim();
			if (!trimmed) return false;
			if (/^\d+$/.test(trimmed)) return Number.parseInt(trimmed, 10) > 0;
			const match = /^(\d+(?:\.\d+)?)([kKmM%])$/.exec(trimmed);
			if (!match) return false;
			return Number.parseFloat(match[1]) > 0;
		}
		function AdvancedTab({ draft, disabled, onChange, api, active, t }) {
			const idleValid = parseBoundedInt(draft.idleRecycleMs, 0, 36e5) !== void 0;
			const graceValid = parseBoundedInt(draft.cancelGraceMs, 0, 6e4) !== void 0;
			const autoCompactValid = isValidAutoCompactOverride(draft.autoCompactOverride);
			const [storage, setStorage] = react.default.useState(null);
			const [storageBusy, setStorageBusy] = react.default.useState("idle");
			const storageLoadedRef = react.default.useRef(false);
			const storageDirtyRef = react.default.useRef(false);
			const storageReqRef = react.default.useRef(0);
			const aliveRef = react.default.useRef(true);
			const activeRef = react.default.useRef(Boolean(active));
			activeRef.current = Boolean(active);
			react.default.useEffect(() => {
				aliveRef.current = true;
				return () => {
					aliveRef.current = false;
				};
			}, []);
			const loadStorage = react.default.useCallback(async () => {
				if (!api) return;
				const reqId = ++storageReqRef.current;
				setStorageBusy("loading");
				try {
					const next = await api.getStorageStats();
					if (aliveRef.current && reqId === storageReqRef.current) setStorage(next);
				} catch (error) {
					if (aliveRef.current && reqId === storageReqRef.current) setStorage({
						status: "error",
						count: 0,
						totalSize: "0 B",
						message: errorMessage(error)
					});
				} finally {
					if (aliveRef.current && reqId === storageReqRef.current) setStorageBusy("idle");
				}
			}, [api]);
			const runMaintenance = react.default.useCallback(async (action) => {
				if (!api) return;
				const reqId = ++storageReqRef.current;
				setStorageBusy(action);
				try {
					const next = await api.maintainStorage(action);
					if (aliveRef.current && reqId === storageReqRef.current) setStorage(next);
				} catch (error) {
					if (aliveRef.current && reqId === storageReqRef.current) setStorage({
						status: "error",
						count: 0,
						totalSize: "0 B",
						message: errorMessage(error)
					});
				} finally {
					if (aliveRef.current && reqId === storageReqRef.current) setStorageBusy("idle");
				}
			}, [api]);
			react.default.useEffect(() => {
				if (!api) return;
				if (active && (!storageLoadedRef.current || storageDirtyRef.current)) {
					storageLoadedRef.current = true;
					storageDirtyRef.current = false;
					loadStorage();
				}
			}, [
				active,
				api,
				loadStorage
			]);
			react.default.useEffect(() => {
				if (!api) return;
				return api.subscribeAccountChanged(() => {
					if (activeRef.current) {
						storageLoadedRef.current = true;
						storageDirtyRef.current = false;
						loadStorage();
					} else storageDirtyRef.current = true;
				});
			}, [api, loadStorage]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
				gap: "16px",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(SettingsGroup, {
						title: t("advanced.group.connection"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
							title: t("advanced.proxyUrl.label"),
							controlWidth: "wide",
							disabled,
							control: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextInput, {
								type: "text",
								"aria-label": t("advanced.proxyUrl.label"),
								disabled,
								placeholder: t("advanced.proxyUrl.placeholder"),
								value: draft.proxyUrl,
								onChange: (e) => onChange({
									...draft,
									proxyUrl: e.target.value
								})
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
							title: t("advanced.agyCliPath.label"),
							controlWidth: "wide",
							disabled,
							control: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextInput, {
								type: "text",
								"aria-label": t("advanced.agyCliPath.label"),
								disabled,
								placeholder: t("advanced.agyCliPath.placeholder"),
								value: draft.agyCliPath,
								onChange: (e) => onChange({
									...draft,
									agyCliPath: e.target.value
								})
							})
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(SettingsGroup, {
						title: t("advanced.group.behavior"),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
								title: t("advanced.resumeSessions.label"),
								disabled,
								control: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
									"aria-label": t("advanced.resumeSessions.label"),
									checked: draft.resumeSessions,
									disabled,
									onChange: (checked) => onChange({
										...draft,
										resumeSessions: checked
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
								title: t("advanced.showComposerQuota.label"),
								disabled,
								control: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
									"aria-label": t("advanced.showComposerQuota.label"),
									checked: draft.showComposerQuota,
									disabled,
									onChange: (checked) => onChange({
										...draft,
										showComposerQuota: checked
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
								title: t("advanced.enableNativeImageGeneration.label"),
								disabled,
								control: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
									"aria-label": t("advanced.enableNativeImageGeneration.label"),
									checked: draft.enableNativeImageGeneration,
									disabled,
									onChange: (checked) => onChange({
										...draft,
										enableNativeImageGeneration: checked
									})
								})
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsGroup, {
						title: t("advanced.group.compaction"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
							title: t("advanced.autoCompactOverride.label"),
							description: t("advanced.autoCompactOverride.desc"),
							note: !autoCompactValid ? t("advanced.autoCompactOverride.invalid") : void 0,
							noteTone: "warn",
							disabled,
							controlWidth: "wide",
							control: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextInput, {
								type: "text",
								"aria-label": t("advanced.autoCompactOverride.label"),
								disabled,
								placeholder: t("advanced.autoCompactOverride.placeholder"),
								"aria-invalid": !autoCompactValid,
								value: draft.autoCompactOverride,
								onChange: (e) => onChange({
									...draft,
									autoCompactOverride: e.target.value
								})
							})
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(SettingsGroup, {
						title: t("advanced.group.timeouts"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
							title: t("advanced.idleRecycleMs.label"),
							note: !idleValid ? t("advanced.invalidRange") : void 0,
							noteTone: "warn",
							disabled,
							control: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextInput, {
								type: "number",
								"aria-label": t("advanced.idleRecycleMs.label"),
								min: 0,
								max: 36e5,
								step: 6e4,
								disabled,
								"aria-invalid": !idleValid,
								value: draft.idleRecycleMs,
								onChange: (e) => onChange({
									...draft,
									idleRecycleMs: e.target.value
								})
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
							title: t("advanced.cancelGraceMs.label"),
							note: !graceValid ? t("advanced.invalidRange") : void 0,
							noteTone: "warn",
							disabled,
							control: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextInput, {
								type: "number",
								"aria-label": t("advanced.cancelGraceMs.label"),
								min: 0,
								max: 6e4,
								step: 1e3,
								disabled,
								"aria-invalid": !graceValid,
								value: draft.cancelGraceMs,
								onChange: (e) => onChange({
									...draft,
									cancelGraceMs: e.target.value
								})
							})
						})]
					}),
					api ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsGroup, {
						title: t("advanced.storage.title"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
							title: t("advanced.storage.title"),
							layout: "block",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
								gap: "8px",
								children: [storageBusy === "loading" && !storage ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dp2-field-description",
									children: t("advanced.storage.loading")
								}) : storage?.status === "error" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
									kind: "error",
									children: storage.message || t("advanced.storage.readFailed")
								}) : storage ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
									gap: "4px",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: storage.backupsSize ? t("advanced.storage.summaryWithBackups", {
										count: storage.count,
										size: storage.totalSize,
										backups: storage.backupsSize
									}) : t("advanced.storage.summary", {
										count: storage.count,
										size: storage.totalSize
									}) }), storage.message ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
										kind: "ok",
										children: storage.message
									}) : null]
								}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
									gap: "8px",
									wrap: true,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
											disabled: storageBusy !== "idle",
											onClick: () => {
												loadStorage();
											},
											children: t("advanced.storage.refresh")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
											disabled: storageBusy !== "idle",
											onClick: () => {
												runMaintenance("compact");
											},
											children: storageBusy === "compact" ? t("advanced.storage.compacting") : t("advanced.storage.compact")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmButton, {
											label: storageBusy === "clean-old" ? t("advanced.storage.cleaning") : t("advanced.storage.cleanOld"),
											confirmLabel: t("advanced.storage.confirmCleanOld"),
											disabled: storageBusy !== "idle",
											onConfirm: () => {
												runMaintenance("clean-old");
											}
										})
									]
								})]
							})
						})
					}) : null
				]
			});
		}
		// src/client/hooks.ts
		/**
		* Web Client 共享 React Hooks：
		* - `useQuotaSnapshot`：药丸与账号卡片共用的 SWR 额度拉取、订阅与轮询逻辑；
		* - `useComposerQuotaVisibility`：`showComposerQuota` 热更新设置监听（严格丢弃乱序旧响应）；
		* - `useAntigravitySettings`：设置页文档读取、防并发冲突重试提交、即时模型开关与高级草稿状态机。
		*/
		/**
		* SWR 合并额度更新：新快照成功时完整替换；刷新失败但已有上次成功数据时，保留原有额度分组与进度条，
		* 仅附带错误提示，避免偶发抖动把界面清空成空白报错。
		*/
		function mergeQuotaUpdate(prev, next) {
			if (next.status === "ok") return next;
			if (next.status === "loading") {
				if (prev && prev.groups.length > 0) return {
					...prev,
					stale: true,
					refreshing: true
				};
				return next;
			}
			if (prev && prev.groups.length > 0) return {
				...prev,
				status: "error",
				updatedAt: next.updatedAt,
				stale: true,
				refreshing: next.refreshing ?? false,
				error: next.error
			};
			return next;
		}
		const FALLBACK_REFRESH_DELAYS_MS = [
			1500,
			2500,
			4e3,
			4e3,
			5e3,
			5e3,
			5e3,
			5e3
		];
		const STREAM_SAFETY_RESYNC_MS = 2e4;
		function useQuotaSnapshot({ api, accountId, enabled, pollIntervalMs }) {
			const readCached = react.default.useCallback(() => accountId ? api.getCachedAccountQuota(accountId) : api.getCachedCurrentQuota(), [api, accountId]);
			const [data, setData] = react.default.useState(() => readCached());
			const [localRefreshing, setLocalRefreshing] = react.default.useState(false);
			const seqRef = react.default.useRef(0);
			const aliveRef = react.default.useRef(true);
			const lastAttemptAtRef = react.default.useRef(0);
			react.default.useEffect(() => {
				aliveRef.current = true;
				return () => {
					aliveRef.current = false;
				};
			}, []);
			const load = react.default.useCallback(async (force = false) => {
				const seq = ++seqRef.current;
				lastAttemptAtRef.current = Date.now();
				if (force) setLocalRefreshing(true);
				try {
					const value = accountId ? await api.readAccountQuota(accountId, force) : await api.readCurrentQuota({ force });
					if (aliveRef.current && seq === seqRef.current) setData((prev) => mergeQuotaUpdate(prev, value));
				} catch (error) {
					if (aliveRef.current && seq === seqRef.current) {
						const transient = isTransientTransportError(error);
						const failure = {
							status: "error",
							updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
							groups: [],
							refreshing: false,
							error: {
								code: "request-failed",
								message: errorMessage(error)
							}
						};
						setData((prev) => transient && !force && prev && prev.groups.length > 0 ? prev : mergeQuotaUpdate(prev, failure));
					}
				} finally {
					if (aliveRef.current && seq === seqRef.current) setLocalRefreshing(false);
				}
			}, [api, accountId]);
			react.default.useEffect(() => {
				let alive = true;
				setData(readCached());
				if (!enabled) {
					setLocalRefreshing(false);
					const offQuota = accountId ? api.subscribeAccountQuota(accountId, (next) => {
						if (alive) setData((prev) => mergeQuotaUpdate(prev, next));
					}) : api.subscribeCurrentQuota((next) => {
						if (alive) setData((prev) => mergeQuotaUpdate(prev, next));
					});
					const offAccount = api.subscribeAccountChanged(() => {
						if (!alive) return;
						seqRef.current += 1;
						setLocalRefreshing(false);
						setData(readCached());
					});
					return () => {
						alive = false;
						offQuota();
						offAccount();
					};
				}
				const isPageHidden = () => typeof document !== "undefined" && document.visibilityState === "hidden";
				load(false);
				const offQuota = accountId ? api.subscribeAccountQuota(accountId, (next) => {
					if (alive) setData((prev) => mergeQuotaUpdate(prev, next));
				}) : api.subscribeCurrentQuota((next) => {
					if (alive) setData((prev) => mergeQuotaUpdate(prev, next));
				});
				const offAccount = api.subscribeAccountChanged(() => {
					if (!alive) return;
					seqRef.current += 1;
					setLocalRefreshing(false);
					setData(readCached());
					load(false);
				});
				const offReconnect = api.subscribeStreamReconnected?.(() => {
					if (!alive || isPageHidden()) return;
					load(false);
				});
				let timer;
				const onVisibilityChange = () => {
					if (pollIntervalMs && !isPageHidden() && Date.now() - lastAttemptAtRef.current >= pollIntervalMs) load(false);
				};
				if (pollIntervalMs && pollIntervalMs > 0) {
					timer = setInterval(() => {
						if (!isPageHidden()) load(false);
					}, pollIntervalMs);
					if (typeof document !== "undefined" && typeof document.addEventListener === "function") document.addEventListener("visibilitychange", onVisibilityChange);
				}
				return () => {
					alive = false;
					seqRef.current += 1;
					setLocalRefreshing(false);
					offQuota();
					offAccount();
					offReconnect?.();
					if (timer !== void 0) clearInterval(timer);
					if (pollIntervalMs && typeof document !== "undefined" && typeof document.removeEventListener === "function") document.removeEventListener("visibilitychange", onVisibilityChange);
				};
			}, [
				api,
				accountId,
				enabled,
				pollIntervalMs,
				load,
				readCached
			]);
			const hostRefreshing = data?.refreshing === true;
			react.default.useEffect(() => {
				if (!enabled || !hostRefreshing) return;
				let cancelled = false;
				let step = 0;
				let timer;
				const schedule = () => {
					if (cancelled) return;
					const streamLive = api.isEventStreamConnected?.() === true;
					if (!streamLive && step >= FALLBACK_REFRESH_DELAYS_MS.length) return;
					const delay = streamLive ? STREAM_SAFETY_RESYNC_MS : FALLBACK_REFRESH_DELAYS_MS[step];
					if (!streamLive) step += 1;
					timer = setTimeout(() => {
						if (cancelled) return;
						load(false).finally(() => {
							if (!cancelled && !streamLive) schedule();
						});
					}, delay);
				};
				schedule();
				return () => {
					cancelled = true;
					if (timer !== void 0) clearTimeout(timer);
				};
			}, [
				api,
				enabled,
				hostRefreshing,
				load
			]);
			return {
				data,
				refreshing: localRefreshing || hostRefreshing,
				refresh: load
			};
		}
		/** 订阅 `showComposerQuota` 热更新偏好（丢弃乱序返回的旧 describe 响应）。 */
		function useComposerQuotaVisibility(remote, api, active) {
			const [visible, setVisible] = react.default.useState(() => api.getComposerQuotaVisible());
			react.default.useEffect(() => {
				const offLocal = api.subscribeComposerQuotaVisible((next) => {
					setVisible(next);
				});
				if (!active) return offLocal;
				let alive = true;
				let reqSeq = 0;
				const syncFromSettings = async () => {
					const seq = ++reqSeq;
					if (!remote?.settings?.describe) {
						if (alive && seq === reqSeq && api.getComposerQuotaVisible() === void 0) setVisible(true);
						return;
					}
					try {
						const doc = unwrapEnvelope(await remote.settings.describe());
						if (!alive || seq !== reqSeq) return;
						const next = matchSettingsNamespace(doc.namespaces)?.value?.showComposerQuota !== false;
						api.setComposerQuotaVisible(next);
						setVisible(next);
					} catch {
						if (alive && seq === reqSeq && api.getComposerQuotaVisible() === void 0) setVisible(true);
					}
				};
				syncFromSettings();
				const offRemote = typeof remote?.$on === "function" ? remote.$on("settings/document-updated", (ns) => {
					if (isMatchingSettingsNamespaceId(ns)) syncFromSettings();
				}) : void 0;
				return () => {
					alive = false;
					offLocal();
					offRemote?.();
				};
			}, [
				api,
				remote,
				active
			]);
			return visible;
		}
		const DEFAULT_ADVANCED = extractAdvancedSettings(void 0);
		function useAntigravitySettings(remote, api, t) {
			const [models, setModels] = react.default.useState([]);
			const [refreshingModels, setRefreshingModels] = react.default.useState(false);
			const [writable, setWritable] = react.default.useState(false);
			const [settingsLoaded, setSettingsLoaded] = react.default.useState(false);
			const [hiddenDraft, setHiddenDraft] = react.default.useState([]);
			const [advBaseline, setAdvBaseline] = react.default.useState(DEFAULT_ADVANCED);
			const [advDraft, setAdvDraft] = react.default.useState(DEFAULT_ADVANCED);
			const [saving, setSaving] = react.default.useState(false);
			const [modelsError, setModelsError] = react.default.useState(null);
			const [status, setStatus] = react.default.useState(null);
			const aliveRef = react.default.useRef(true);
			const metaRef = react.default.useRef({
				ns: null,
				revision: null,
				writable: false
			});
			const hiddenStateRef = react.default.useRef({
				baseline: [],
				desired: [],
				flushing: false
			});
			const advBaselineRef = react.default.useRef(DEFAULT_ADVANCED);
			const modelsReqRef = react.default.useRef(0);
			react.default.useEffect(() => {
				aliveRef.current = true;
				return () => {
					aliveRef.current = false;
				};
			}, []);
			const loadSettings = react.default.useCallback(async () => {
				if (!remote?.settings?.describe) {
					const msg = t("settings.noDescribe");
					setStatus({
						kind: "error",
						text: msg
					});
					setModelsError(msg);
					return;
				}
				try {
					const doc = unwrapEnvelope(await remote.settings.describe());
					if (!aliveRef.current) return;
					const ns = matchSettingsNamespace(doc.namespaces);
					const nsId = typeof ns?.ns === "string" ? ns.ns : null;
					const nextWritable = doc.writable === true && nsId !== null;
					const nextRevision = typeof ns?.revision === "number" ? ns.revision : null;
					metaRef.current = {
						ns: nsId,
						revision: nextRevision,
						writable: nextWritable
					};
					setWritable(nextWritable);
					setSettingsLoaded(true);
					const hidden = canonicalHiddenModels(ns?.value?.hiddenModels);
					const hs = hiddenStateRef.current;
					const prevBaseline = hs.baseline;
					hs.baseline = hidden;
					if (!hs.flushing) {
						hs.desired = hidden;
						setHiddenDraft((current) => sameHiddenModels(current, prevBaseline) ? hidden : current);
					}
					const nextAdv = extractAdvancedSettings(ns?.value);
					const prevAdv = advBaselineRef.current;
					advBaselineRef.current = nextAdv;
					setAdvBaseline(nextAdv);
					api.setComposerQuotaVisible(nextAdv.showComposerQuota);
					setAdvDraft((current) => sameAdvancedSettings(current, prevAdv) ? nextAdv : current);
				} catch (error) {
					if (aliveRef.current) {
						const msg = errorMessage(error);
						setStatus({
							kind: "error",
							text: msg
						});
						setModelsError(msg);
					}
				}
			}, [
				api,
				remote,
				t
			]);
			const loadModels = react.default.useCallback(async (force) => {
				const reqId = ++modelsReqRef.current;
				if (force) setRefreshingModels(true);
				try {
					const res = await api.listModels(force);
					if (!aliveRef.current || reqId !== modelsReqRef.current) return;
					if (res.status === "ok") {
						setModels(res.models);
						setModelsError(null);
					} else setModelsError(res.message ?? t("models.empty"));
				} catch (error) {
					if (aliveRef.current && reqId === modelsReqRef.current) setModelsError(errorMessage(error));
				} finally {
					if (aliveRef.current && reqId === modelsReqRef.current) setRefreshingModels(false);
				}
			}, [api, t]);
			react.default.useEffect(() => {
				loadSettings();
				loadModels(false);
				const offRemote = typeof remote?.$on === "function" ? remote.$on("settings/document-updated", (ns) => {
					if (isMatchingSettingsNamespaceId(ns, metaRef.current.ns)) loadSettings();
				}) : void 0;
				const offAccount = api.subscribeAccountChanged(() => {
					loadModels(false);
				});
				const offEvents = api.subscribeHostEvents((event) => {
					if (event.kind === "models-changed") loadModels(false);
				});
				return () => {
					offRemote?.();
					offAccount();
					offEvents();
				};
			}, [
				api,
				remote,
				loadModels,
				loadSettings
			]);
			const mutateWithRevisionRetry = react.default.useCallback(async (ops) => {
				if (!remote?.settings?.mutate) throw new Error(t("settings.noDescribe"));
				let attempts = 0;
				while (attempts < 2) {
					const { ns, revision, writable: canWrite } = metaRef.current;
					if (!canWrite || ns === null || revision === null) throw new Error(t("settings.readonly"));
					try {
						unwrapEnvelope(await remote.settings.mutate(ns, ops, revision));
						metaRef.current.revision = revision + 1;
						return;
					} catch (error) {
						attempts += 1;
						if (attempts >= 2) throw error;
						await loadSettings();
					}
				}
			}, [
				remote,
				loadSettings,
				t
			]);
			const flushHiddenModels = react.default.useCallback(async () => {
				const hs = hiddenStateRef.current;
				if (hs.flushing) return;
				if (!metaRef.current.writable || metaRef.current.ns === null || metaRef.current.revision === null) return;
				hs.flushing = true;
				try {
					while (aliveRef.current && !sameHiddenModels(hs.desired, hs.baseline)) {
						const target = hs.desired;
						await mutateWithRevisionRetry([{
							op: "set",
							path: ["hiddenModels"],
							value: target
						}]);
						hs.baseline = target;
						if (aliveRef.current) setModelsError(null);
					}
				} catch (error) {
					if (aliveRef.current) {
						setModelsError(errorMessage(error));
						hs.desired = hs.baseline;
						setHiddenDraft(hs.baseline);
					}
				} finally {
					hs.flushing = false;
					if (aliveRef.current) loadSettings();
				}
			}, [loadSettings, mutateWithRevisionRetry]);
			const applyHiddenModels = react.default.useCallback((nextHidden) => {
				if (!metaRef.current.writable) return;
				const canonical = canonicalHiddenModels(nextHidden);
				hiddenStateRef.current.desired = canonical;
				setHiddenDraft(canonical);
				flushHiddenModels();
			}, [flushHiddenModels]);
			const toggleModel = react.default.useCallback((id, enabled) => {
				const next = new Set(hiddenStateRef.current.desired);
				if (enabled) next.delete(id);
				else next.add(id);
				applyHiddenModels([...next]);
			}, [applyHiddenModels]);
			const batchToggleModels = react.default.useCallback((ids, enabled) => {
				const next = new Set(hiddenStateRef.current.desired);
				for (const id of ids) if (enabled) next.delete(id);
				else next.add(id);
				applyHiddenModels([...next]);
			}, [applyHiddenModels]);
			const idleParsed = parseBoundedInt(advDraft.idleRecycleMs, 0, 36e5);
			const graceParsed = parseBoundedInt(advDraft.cancelGraceMs, 0, 6e4);
			const autoCompactValid = isValidAutoCompactOverride(advDraft.autoCompactOverride);
			const advValid = idleParsed !== void 0 && graceParsed !== void 0 && autoCompactValid;
			const advDirty = !sameAdvancedSettings(advDraft, advBaseline);
			return {
				models,
				refreshingModels,
				writable,
				settingsLoaded,
				hiddenDraft,
				advBaseline,
				advDraft,
				setAdvDraft,
				advValid,
				advDirty,
				saving,
				modelsError,
				status,
				loadModels,
				toggleModel,
				batchToggleModels,
				saveAdvanced: react.default.useCallback(() => {
					if (!advDirty || !advValid || idleParsed === void 0 || graceParsed === void 0) return;
					const ops = [];
					const connectionChanged = advDraft.proxyUrl.trim() !== advBaseline.proxyUrl.trim() || advDraft.agyCliPath.trim() !== advBaseline.agyCliPath.trim();
					if (advDraft.proxyUrl.trim() !== advBaseline.proxyUrl.trim()) ops.push({
						op: "set",
						path: ["proxyUrl"],
						value: advDraft.proxyUrl.trim()
					});
					if (advDraft.agyCliPath.trim() !== advBaseline.agyCliPath.trim()) ops.push({
						op: "set",
						path: ["agyCliPath"],
						value: advDraft.agyCliPath.trim()
					});
					if (advDraft.resumeSessions !== advBaseline.resumeSessions) ops.push({
						op: "set",
						path: ["resumeSessions"],
						value: advDraft.resumeSessions
					});
					if (advDraft.showComposerQuota !== advBaseline.showComposerQuota) ops.push({
						op: "set",
						path: ["showComposerQuota"],
						value: advDraft.showComposerQuota
					});
					if (advDraft.enableNativeImageGeneration !== advBaseline.enableNativeImageGeneration) ops.push({
						op: "set",
						path: ["enableNativeImageGeneration"],
						value: advDraft.enableNativeImageGeneration
					});
					if (advDraft.autoCompactOverride.trim() !== advBaseline.autoCompactOverride.trim()) ops.push({
						op: "set",
						path: ["autoCompactOverride"],
						value: advDraft.autoCompactOverride.trim()
					});
					if (advDraft.idleRecycleMs.trim() !== advBaseline.idleRecycleMs.trim()) ops.push({
						op: "set",
						path: ["idleRecycleMs"],
						value: idleParsed
					});
					if (advDraft.cancelGraceMs.trim() !== advBaseline.cancelGraceMs.trim()) ops.push({
						op: "set",
						path: ["cancelGraceMs"],
						value: graceParsed
					});
					if (ops.length === 0) return;
					const normalized = {
						proxyUrl: advDraft.proxyUrl.trim(),
						agyCliPath: advDraft.agyCliPath.trim(),
						resumeSessions: advDraft.resumeSessions,
						showComposerQuota: advDraft.showComposerQuota,
						enableNativeImageGeneration: advDraft.enableNativeImageGeneration,
						autoCompactOverride: advDraft.autoCompactOverride.trim(),
						idleRecycleMs: String(idleParsed),
						cancelGraceMs: String(graceParsed)
					};
					(async () => {
						setSaving(true);
						setStatus({
							kind: "busy",
							text: t("settings.saving")
						});
						try {
							await mutateWithRevisionRetry(ops);
							if (!aliveRef.current) return;
							advBaselineRef.current = normalized;
							setAdvBaseline(normalized);
							setAdvDraft(normalized);
							api.setComposerQuotaVisible(normalized.showComposerQuota);
							if (connectionChanged) api.notifyAccountChanged({ invalidate: true });
							setStatus({
								kind: "ok",
								text: t("settings.saved")
							});
							await loadSettings();
						} catch (error) {
							if (aliveRef.current) {
								setStatus({
									kind: "error",
									text: errorMessage(error)
								});
								await loadSettings();
							}
						} finally {
							if (aliveRef.current) setSaving(false);
						}
					})();
				}, [
					advBaseline,
					advDirty,
					advDraft,
					advValid,
					api,
					graceParsed,
					idleParsed,
					loadSettings,
					mutateWithRevisionRetry,
					t
				]),
				discardAdvanced: () => setAdvDraft(advBaseline)
			};
		}
		// src/client/quota-view.tsx
		/**
		* 额度展示与输入框旁额度药丸（全面适配 `dsh-provider-ui@1.2.3`）。
		*
		* - 保留未知额度组（不静默丢弃），支持前端切模型零重复请求；
		* - 额度药丸由 `registerComposerQuotaSlot` 自动桥接 `UiContext`（portal / viewport / theme / mobile），
		*   无需手动透传 `useDocumentPortal` / `useDocumentViewport`；
		* - 浮层使用 `showClose={false}` + `refreshPlacement="header"`，标题单行省略并保留悬停全称，刷新按钮自动采用 `subtle` 样式。
		*/
		const POLL_INTERVAL_MS = 3e5;
		const DEFAULT_T$2 = createStaticTranslator("zh");
		const SAFE_VERIFICATION_PREFIX = "https://accounts.google.com/v3/signin/continue?";
		function bucketPercentage(bucket) {
			if (typeof bucket.remainingPct === "number" && Number.isFinite(bucket.remainingPct)) return Math.max(0, Math.min(100, bucket.remainingPct));
			if (typeof bucket.remainingFraction === "number" && Number.isFinite(bucket.remainingFraction)) return Math.max(0, Math.min(100, bucket.remainingFraction * 100));
		}
		function bucketRemainingAmount(bucket) {
			if (typeof bucket.remainingAmount === "number" && Number.isFinite(bucket.remainingAmount) && bucket.remainingAmount >= 0) return bucket.remainingAmount;
		}
		function formatRemainingAmount(amount) {
			return Number.isInteger(amount) ? String(amount) : String(Math.round(amount * 100) / 100);
		}
		function formatBucketValue(bucket, t = DEFAULT_T$2) {
			if (bucket.disabled) return t("quota.disabled");
			const pct = bucketPercentage(bucket);
			if (pct !== void 0) return `${Math.round(pct)}%`;
			const amount = bucketRemainingAmount(bucket);
			if (amount !== void 0) return t("quota.remainingCount", { n: formatRemainingAmount(amount) });
			return t("quota.unknown");
		}
		function windowLabel(bucket, t = DEFAULT_T$2) {
			const win = bucket.window?.toLowerCase();
			if (win === "5h" || /five\s*hour|5\s*h/i.test(bucket.name)) return t("quota.window5h");
			if (win === "weekly" || win === "7d" || /week/i.test(bucket.name)) return t("quota.windowWeekly");
			return bucket.name || t("quota.windowDefault");
		}
		function resetCountdown(resetTime, t) {
			if (!resetTime) return "";
			const target = Date.parse(resetTime);
			if (!Number.isFinite(target)) return resetTime;
			const diffMs = target - Date.now();
			if (diffMs <= 0) return t("quota.resetSoon");
			const minutes = Math.ceil(diffMs / 6e4);
			if (minutes < 60) return t("quota.resetMin", { m: minutes });
			const hours = Math.floor(minutes / 60);
			const remMin = minutes % 60;
			if (hours < 24) return remMin > 0 ? t("quota.resetHourMin", {
				h: hours,
				m: remMin
			}) : t("quota.resetHour", { h: hours });
			return t("quota.resetDayHour", {
				d: Math.floor(hours / 24),
				h: hours % 24
			});
		}
		function groupedQuotas(data, t = DEFAULT_T$2) {
			return groupedQuotas$1(data, t("quota.otherGroup"));
		}
		function isSafeVerificationUrl(url) {
			return typeof url === "string" && url.startsWith(SAFE_VERIFICATION_PREFIX);
		}
		function QuotaErrorNotice({ error, t }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
				kind: "error",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
					gap: "4px",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: error.message }), isSafeVerificationUrl(error.verificationUrl) ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
						href: error.verificationUrl,
						target: "_blank",
						rel: "noreferrer noopener",
						children: t("quota.openVerification")
					}) : null]
				})
			});
		}
		function QuotaDetails({ data, t = DEFAULT_T$2 }) {
			if (!data || data.status === "loading" && data.groups.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "dp2-field-description",
				children: t("quota.loadingQuota")
			});
			const groups = groupedQuotas(data, t);
			if (data.status === "error" && groups.length === 0) {
				if (data.error) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaErrorNotice, {
					error: data.error,
					t
				});
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
					kind: "error",
					children: t("quota.readFailed")
				});
			}
			if (groups.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "dp2-field-description",
				children: t("quota.noData")
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
				gap: "10px",
				children: [data.status === "error" && data.error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaErrorNotice, {
					error: data.error,
					t
				}) : null, groups.map((group) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
					gap: "4px",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
						className: "dp2-field-label",
						children: group.name
					}), group.buckets.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dp2-field-description",
						children: t("quota.noBuckets")
					}) : group.buckets.map((bucket) => {
						const pct = bucketPercentage(bucket);
						const amount = bucketRemainingAmount(bucket);
						const countdown = resetCountdown(bucket.resetTime, t);
						const valueText = formatBucketValue(bucket, t);
						if (pct === void 0 && !bucket.disabled && amount !== void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyValueRow, {
							label: windowLabel(bucket, t),
							value: countdown ? `${valueText} · ${countdown}` : valueText
						}, `${group.key}:${bucket.name}`);
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaProgressBar, {
							size: "sm",
							label: windowLabel(bucket, t),
							valueText,
							subtitle: bucket.disabled ? t("quota.disabledWindow") : countdown || void 0,
							percent: pct ?? null,
							disabled: bucket.disabled
						}, `${group.key}:${bucket.name}`);
					})]
				}, group.key))]
			});
		}
		const NOOP_SUBSCRIBE = () => () => void 0;
		function useSelectedModel(store) {
			const subscribe = react.default.useCallback((onStoreChange) => store ? store.subscribe(onStoreChange) : NOOP_SUBSCRIBE(), [store]);
			const getSelectionKey = react.default.useCallback(() => {
				const current = store ? store.getSnapshot()?.current : void 0;
				return `${current?.provider ?? ""}\0${current?.model ?? ""}`;
			}, [store]);
			const selectionKey = react.default.useSyncExternalStore(subscribe, getSelectionKey, getSelectionKey);
			const sep = selectionKey.indexOf("\0");
			return {
				provider: sep > 0 ? selectionKey.slice(0, sep) : void 0,
				model: sep >= 0 && sep + 1 < selectionKey.length ? selectionKey.slice(sep + 1) : void 0
			};
		}
		function summarizeModelQuota(data, model, t = DEFAULT_T$2) {
			const groups = groupedQuotas(data, t);
			const activeModel = model ?? data?.requestedModel;
			const matched = resolveQuotaGroupForModel(groups, activeModel);
			const group = matched?.group;
			const buckets = group?.buckets ?? [];
			const usable = buckets.filter((b) => !b.disabled && bucketPercentage(b) !== void 0);
			const worst = usable.length > 0 ? Math.min(...usable.map((b) => bucketPercentage(b))) : void 0;
			const counted = buckets.filter((b) => !b.disabled && bucketRemainingAmount(b) !== void 0);
			const worstCount = counted.length > 0 ? Math.min(...counted.map((b) => bucketRemainingAmount(b))) : void 0;
			const failed = data?.status === "error";
			const stale = failed && groups.length > 0;
			const unavailable = failed && groups.length === 0;
			const loading = !data || data.status === "loading" && groups.length === 0;
			return {
				groups,
				matched,
				group,
				buckets,
				worst,
				worstCount,
				failed,
				stale,
				unavailable,
				loading,
				familyName: group?.name ?? (activeModel ? modelDisplayGroup(activeModel, t("quota.windowDefault")).name : t("quota.windowDefault")),
				value: failed ? t("quota.readFailed") : loading ? t("quota.reading") : !group ? t("quota.unknown") : worst !== void 0 ? `${Math.round(worst)}%` : worstCount !== void 0 ? t("quota.remainingCount", { n: formatRemainingAmount(worstCount) }) : buckets.some((b) => b.disabled) ? t("quota.disabled") : t("quota.unknown"),
				tone: failed ? "error" : worst !== void 0 ? resolveQuotaTone(worst) : worstCount !== void 0 ? resolveQuotaTone(worstCount === 0 ? 0 : 100) : resolveQuotaTone(void 0)
			};
		}
		function AgYQuotaPill({ store, api, remote, locale }) {
			const t = useClientTranslator(locale);
			const uiMessages = react.default.useMemo(() => buildProviderUiMessages(t), [t]);
			const { provider, model } = useSelectedModel(store);
			const isAcp = provider === PROVIDER_ID;
			const pillEnabled = useComposerQuotaVisibility(remote, api, isAcp);
			const { data, refreshing, refresh } = useQuotaSnapshot({
				api,
				enabled: isAcp && pillEnabled === true,
				pollIntervalMs: POLL_INTERVAL_MS
			});
			if (!isAcp || pillEnabled !== true) return null;
			const { matched, buckets, worst, worstCount, failed, stale, unavailable, familyName, value, tone } = summarizeModelQuota(data, model, t);
			const fallbackSuffix = matched?.matchKind === "family-fallback" ? ` (${t("quota.fallbackHint")})` : "";
			const ariaLabel = failed ? `${familyName} ${t("quota.readFailed")}${data?.error?.message ? `${t("quota.separator")}${data.error.message}` : ""}` : `${familyName}${fallbackSuffix} ${value}${buckets.length ? ` · ${buckets.map((b) => `${windowLabel(b, t)} ${formatBucketValue(b, t)}`).join(" · ")}` : ""}`;
			const miniBars = !unavailable && buckets.length > 0 ? buckets.map((bucket) => {
				const pct = bucketPercentage(bucket);
				const amount = bucketRemainingAmount(bucket);
				return {
					percent: pct !== void 0 ? pct : amount !== void 0 ? amount === 0 ? 0 : 100 : null,
					disabled: bucket.disabled,
					label: windowLabel(bucket, t)
				};
			}) : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UiProvider, {
				messages: uiMessages,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComposerQuotaPill, {
					className: "antigravity-usage-pill",
					label: `${familyName} · ${value}`,
					title: data?.plan ? `${t("accounts.planPrefix")}${data.plan}` : t("quota.popoverTitle"),
					ariaLabel,
					percent: worst ?? (worstCount !== void 0 ? worstCount === 0 ? 0 : 100 : null),
					miniBars,
					tone,
					stale,
					unavailable,
					showClose: false,
					refreshPlacement: "header",
					onRefresh: () => {
						refresh(true);
					},
					refreshing,
					refreshLabel: t("quota.refresh"),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaDetails, {
						data,
						t
					})
				})
			});
		}
		// src/client/model-menu.tsx
		/**
		* DSH 模型选择器扩展：`conversation.input.model.options` + `conversation.input.model.pane`。
		*
		* 严格遵循 DSH 0.3.x / 0.4.x 真实契约（`ModelSelect.tsx` / `slots.ts`）：
		* - 根菜单入口仅在当前会话选中 `antigravity-acp` 时渲染，避免打扰其他提供方；
		* - 根菜单入口直接返回 `<button type="button" role="menuitem" data-model-menu-pane={MODEL_MENU_PANE_KEY}>`
		*   （`registerModelMenuOptionSlot` 无包裹 DOM），满足方向键/Tab 导航与子面板退出后的焦点还原；
		* - 根菜单仅同步读取客户端已缓存的额度快照，绝不在每次打开模型菜单时触发额外 RPC；
		* - 钻入子面板后按需拉取账号列表并订阅 `watchEvents` 与 SWR 额度，支持一键切换账号、手动刷新额度与宿主 toast 错误提示。
		*/
		const MODEL_MENU_PANE_KEY = "antigravity-account-quota";
		const MENU_CELL_STYLE = {
			boxSizing: "border-box",
			display: "flex",
			alignItems: "center",
			justifyContent: "flex-start",
			gap: "6px",
			width: "100%",
			minWidth: "100%",
			height: "34px",
			padding: "0 8px",
			borderRadius: "var(--dsw-radius-md)",
			color: "var(--dsw-alias-label-primary)",
			fontSize: "13px",
			lineHeight: "20px",
			fontWeight: 400,
			textAlign: "left"
		};
		const MENU_CELL_LABEL_STYLE = {
			flex: "0 0 auto",
			whiteSpace: "nowrap"
		};
		const MENU_CELL_VALUE_STYLE = {
			flex: "1 1 auto",
			minWidth: 0,
			overflow: "hidden",
			textOverflow: "ellipsis",
			whiteSpace: "nowrap",
			textAlign: "right",
			color: "var(--dsw-alias-label-tertiary)",
			fontSize: "12px"
		};
		const ACCOUNT_ROW_STYLE = {
			boxSizing: "border-box",
			display: "flex",
			alignItems: "center",
			justifyContent: "flex-start",
			gap: "8px",
			width: "100%",
			minWidth: 0,
			minHeight: "34px",
			padding: "5px 7px",
			borderRadius: "var(--dsw-radius-md)",
			color: "var(--dsw-alias-label-primary)",
			fontSize: "13px",
			lineHeight: "18px",
			fontWeight: 400,
			textAlign: "left"
		};
		const ACCOUNT_COPY_STYLE = {
			display: "flex",
			flex: "1 1 auto",
			flexDirection: "column",
			minWidth: 0
		};
		const TRUNCATE_STYLE = {
			overflow: "hidden",
			textOverflow: "ellipsis",
			whiteSpace: "nowrap"
		};
		const SECTION_TITLE_STYLE = {
			fontSize: "11px",
			lineHeight: "16px",
			fontWeight: 500,
			color: "var(--dsw-alias-label-tertiary)"
		};
		const DIVIDER_STYLE = {
			height: "1px",
			background: "var(--dsw-alias-border-l1)",
			margin: "2px 0"
		};
		const CHECK_WRAP_STYLE = {
			display: "grid",
			placeItems: "center",
			flex: "0 0 14px",
			color: "var(--dsw-alias-label-primary)"
		};
		function ChevronRightIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "12",
				height: "12",
				viewBox: "0 0 12 12",
				fill: "none",
				"aria-hidden": "true",
				style: {
					flex: "0 0 auto",
					color: "var(--dsw-alias-label-tertiary)"
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M4.5 2.5L8 6L4.5 9.5",
					stroke: "currentColor",
					strokeWidth: "1.4",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		function CheckIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "14",
				height: "14",
				viewBox: "0 0 14 14",
				fill: "none",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M2.75 7.25L5.75 10.25L11.25 3.75",
					stroke: "currentColor",
					strokeWidth: "1.6",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		function useCachedQuotaSnapshot(api, active) {
			const [data, setData] = react.default.useState(() => api.getCachedCurrentQuota());
			react.default.useEffect(() => {
				if (!active) return;
				setData(api.getCachedCurrentQuota());
				const offQuota = api.subscribeCurrentQuota((next) => {
					setData((prev) => mergeQuotaUpdate(prev, next));
				});
				const offAccount = api.subscribeAccountChanged(() => {
					setData(api.getCachedCurrentQuota());
				});
				return () => {
					offQuota();
					offAccount();
				};
			}, [api, active]);
			return data;
		}
		function toneColor(tone) {
			if (tone === "error") return "var(--dsw-alias-state-error-primary, var(--dpui-error))";
			if (tone === "warn") return "var(--dsw-alias-state-warn-primary, var(--dpui-warn))";
			return "var(--dsw-alias-label-tertiary)";
		}
		function AgYModelMenuOption({ openPane, store, api, locale }) {
			const t = useClientTranslator(locale);
			const { provider, model } = useSelectedModel(store);
			const isAcp = provider === PROVIDER_ID;
			const cachedQuota = useCachedQuotaSnapshot(api, isAcp);
			if (!isAcp) return null;
			let summaryText = "";
			let summaryColor = "var(--dsw-alias-label-tertiary)";
			if (cachedQuota && cachedQuota.groups.length > 0) {
				const summary = summarizeModelQuota(cachedQuota, model, t);
				if (summary.group) {
					summaryText = summary.value;
					summaryColor = toneColor(summary.tone);
				}
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "menuitem",
				"data-model-menu-pane": MODEL_MENU_PANE_KEY,
				className: "dp2-button antigravity-model-menu-option",
				"data-variant": "ghost",
				style: MENU_CELL_STYLE,
				onClick: () => {
					openPane({
						key: MODEL_MENU_PANE_KEY,
						title: t("modelMenu.paneTitle")
					});
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: MENU_CELL_LABEL_STYLE,
						children: t("modelMenu.optionLabel")
					}),
					summaryText ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: {
							...MENU_CELL_VALUE_STYLE,
							color: summaryColor
						},
						children: summaryText
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronRightIcon, {})
				]
			});
		}
		function AgYModelMenuPane({ locked, reportFailure, api, locale }) {
			const t = useClientTranslator(locale);
			const [accountsState, setAccountsState] = react.default.useState(null);
			const [loadingAccounts, setLoadingAccounts] = react.default.useState(true);
			const [accountsError, setAccountsError] = react.default.useState(null);
			const [switchingId, setSwitchingId] = react.default.useState(null);
			const aliveRef = react.default.useRef(true);
			const reqSeqRef = react.default.useRef(0);
			const initialFocusDoneRef = react.default.useRef(false);
			const initialFocusBtnRef = react.default.useRef(null);
			const { data: quota, refreshing, refresh } = useQuotaSnapshot({
				api,
				enabled: true
			});
			const loadAccounts = react.default.useCallback(async () => {
				const seq = ++reqSeqRef.current;
				try {
					const next = await api.listAccounts();
					if (!aliveRef.current || seq !== reqSeqRef.current) return;
					setAccountsState(next);
					setAccountsError(null);
				} catch (error) {
					if (!aliveRef.current || seq !== reqSeqRef.current) return;
					setAccountsError(errorMessage(error));
				} finally {
					if (aliveRef.current && seq === reqSeqRef.current) setLoadingAccounts(false);
				}
			}, [api]);
			react.default.useEffect(() => {
				aliveRef.current = true;
				loadAccounts();
				const offEvents = api.subscribeHostEvents((event) => {
					if (event.kind === "accounts-changed" || event.kind === "auth-changed") loadAccounts();
				});
				return () => {
					aliveRef.current = false;
					reqSeqRef.current += 1;
					offEvents();
				};
			}, [api, loadAccounts]);
			const handleSwitch = async (accountId, isActive) => {
				if (isActive || locked || switchingId !== null) return;
				setSwitchingId(accountId);
				setAccountsError(null);
				try {
					const next = await api.activateAccount(accountId);
					if (!aliveRef.current) return;
					reqSeqRef.current += 1;
					setAccountsState(next);
					api.notifyAccountChanged({ invalidate: false });
				} catch (error) {
					const message = errorMessage(error);
					if (aliveRef.current) setAccountsError(message);
					reportFailure(message);
				} finally {
					if (aliveRef.current) setSwitchingId(null);
				}
			};
			const accounts = accountsState?.accounts ?? [];
			const autoFocusId = accounts.find((a) => a.active)?.id ?? accounts[0]?.id;
			react.default.useEffect(() => {
				if (locked || initialFocusDoneRef.current || loadingAccounts || !autoFocusId) return;
				const target = initialFocusBtnRef.current;
				if (!target || target.disabled) return;
				initialFocusDoneRef.current = true;
				target.focus();
			}, [
				locked,
				loadingAccounts,
				autoFocusId
			]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "antigravity-model-menu-pane",
				style: {
					padding: "6px 8px",
					minWidth: "240px",
					boxSizing: "border-box"
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
					gap: "10px",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
							gap: "4px",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: SECTION_TITLE_STYLE,
									children: t("modelMenu.accountsTitle")
								}),
								accountsError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
									kind: "error",
									children: accountsError
								}) : null,
								loadingAccounts && accounts.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dp2-field-description",
									children: t("modelMenu.accountsLoading")
								}) : accounts.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dp2-field-description",
									children: t("modelMenu.accountsEmpty")
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Stack, {
									gap: "2px",
									children: accounts.map((account) => {
										const isSwitching = switchingId === account.id;
										return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
											ref: account.id === autoFocusId ? initialFocusBtnRef : void 0,
											type: "button",
											role: "menuitemradio",
											"aria-checked": account.active,
											disabled: locked || switchingId !== null,
											className: "dp2-button antigravity-model-menu-account",
											"data-variant": "ghost",
											style: ACCOUNT_ROW_STYLE,
											onClick: () => {
												handleSwitch(account.id, account.active);
											},
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												style: ACCOUNT_COPY_STYLE,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
													gap: "6px",
													wrap: false,
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														style: TRUNCATE_STYLE,
														children: account.alias
													}), !account.ready ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, { children: t("accounts.notReadyTag") }) : null]
												}), account.email ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													style: {
														...TRUNCATE_STYLE,
														fontSize: "11px",
														lineHeight: "15px",
														color: "var(--dsw-alias-label-tertiary)"
													},
													children: account.email
												}) : null]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												style: {
													...CHECK_WRAP_STYLE,
													flex: isSwitching ? "0 0 auto" : "0 0 14px"
												},
												children: isSwitching ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													style: {
														fontSize: "11px",
														color: "var(--dsw-alias-label-tertiary)"
													},
													children: t("modelMenu.switching")
												}) : account.active ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CheckIcon, {}) : null
											})]
										}, account.id);
									})
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							style: DIVIDER_STYLE,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
							gap: "6px",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
								between: true,
								wrap: false,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
									gap: "0px",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										style: SECTION_TITLE_STYLE,
										children: t("modelMenu.quotaTitle")
									}), quota?.plan ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										style: {
											...TRUNCATE_STYLE,
											fontSize: "11px",
											lineHeight: "15px",
											color: "var(--dsw-alias-label-tertiary)"
										},
										children: `${t("accounts.planPrefix")}${quota.plan}`
									}) : null]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "subtle",
									disabled: refreshing,
									onClick: () => {
										refresh(true);
									},
									children: refreshing ? t("accounts.refreshing") : t("quota.refresh")
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaDetails, {
								data: quota,
								t
							})]
						})
					]
				})
			});
		}
		// src/client/settings/AccountsTab.tsx
		/**
		* 设置页「账号」标签（全面适配 `dsh-provider-ui@1.2.3` 原语 + `watchEvents` 实时同步）。
		*/
		const DEFAULT_T$1 = createStaticTranslator("zh");
		const SAFE_AUTH_ORIGINS = ["https://accounts.google.com/", "https://antigravity.google/"];
		function isSafeAuthUrl(url) {
			return typeof url === "string" && SAFE_AUTH_ORIGINS.some((prefix) => url.startsWith(prefix));
		}
		function formatByteSize(bytes) {
			if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`;
			if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
			return `${Math.round(bytes)} B`;
		}
		function formatInstallProgress(progress, t) {
			const sizePart = progress.downloadedBytes !== void 0 && progress.totalBytes !== void 0 ? `${formatByteSize(progress.downloadedBytes)} / ${formatByteSize(progress.totalBytes)}` : progress.downloadedBytes !== void 0 ? formatByteSize(progress.downloadedBytes) : void 0;
			const downloadSubtitle = [sizePart, progress.bytesPerSecond !== void 0 && progress.bytesPerSecond > 0 ? `${formatByteSize(progress.bytesPerSecond)}/s` : void 0].filter((part) => Boolean(part)).join(" · ") || void 0;
			if (progress.phase === "manifest") return {
				label: t("accounts.installStageManifest"),
				valueText: t("accounts.installingCli"),
				percent: null
			};
			if (progress.phase === "verifying") return {
				label: t("accounts.installStageVerifying"),
				valueText: "100%",
				subtitle: sizePart,
				percent: 100
			};
			if (progress.phase === "writing") return {
				label: t("accounts.installStageWriting"),
				valueText: "100%",
				subtitle: sizePart,
				percent: 100
			};
			const label = progress.version ? t("accounts.installStageDownloadingVersion", { version: progress.version }) : t("accounts.installStageDownloading");
			const percent = progress.percent ?? null;
			return {
				label,
				valueText: percent !== null ? `${Math.round(percent)}%` : progress.downloadedBytes !== void 0 ? formatByteSize(progress.downloadedBytes) : t("accounts.installingCli"),
				subtitle: downloadSubtitle,
				percent
			};
		}
		function AccountQuotaBlock({ api, account, active, t }) {
			const { data, refreshing, refresh } = useQuotaSnapshot({
				api,
				accountId: account.id,
				enabled: active && account.ready
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
				gap: "6px",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
					between: true,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						size: "sm",
						disabled: refreshing,
						onClick: () => {
							refresh(true);
						},
						children: refreshing ? t("accounts.refreshing") : t("accounts.refreshQuota")
					})]
				}), !account.ready && !data ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaDetails, {
					data,
					t
				})]
			});
		}
		function AccountsTab({ api, active = true, t = DEFAULT_T$1 }) {
			const [state, setState] = react.default.useState(null);
			const [busy, setBusy] = react.default.useState(false);
			const [notice, setNotice] = react.default.useState(null);
			const [newAlias, setNewAlias] = react.default.useState("");
			const [callbackUrl, setCallbackUrl] = react.default.useState("");
			const [showRtImport, setShowRtImport] = react.default.useState(false);
			const [refreshTokenInput, setRefreshTokenInput] = react.default.useState("");
			const [installingCli, setInstallingCli] = react.default.useState(false);
			const [installProgress, setInstallProgress] = react.default.useState(null);
			const aliveRef = react.default.useRef(true);
			const accountsReqRef = react.default.useRef(0);
			const pollInflightRef = react.default.useRef(false);
			react.default.useEffect(() => {
				aliveRef.current = true;
				return () => {
					aliveRef.current = false;
				};
			}, []);
			const applyAccountSnapshot = react.default.useCallback((next) => {
				setState(next);
				if (next.auth.phase === "done") {
					setNotice({
						kind: "ok",
						text: next.auth.message ?? t("accounts.loginSuccess")
					});
					setCallbackUrl("");
					api.notifyAccountChanged({ invalidate: true });
				} else if (next.auth.phase === "failed") setNotice({
					kind: "error",
					text: next.auth.message ?? t("accounts.loginFailed")
				});
				else if (next.cliInstalled) {
					setInstallProgress(null);
					setNotice((prev) => prev?.kind === "busy" ? null : prev);
				}
			}, [api, t]);
			const refresh = react.default.useCallback(async () => {
				const reqId = ++accountsReqRef.current;
				try {
					const result = await api.listAccounts();
					if (aliveRef.current && reqId === accountsReqRef.current) {
						setState(result);
						setNotice((prev) => prev?.kind === "error" ? null : prev);
					}
				} catch (error) {
					if (aliveRef.current && reqId === accountsReqRef.current) setNotice({
						kind: "error",
						text: errorMessage(error)
					});
				}
			}, [api]);
			react.default.useEffect(() => {
				if (!active) return;
				refresh();
			}, [active, refresh]);
			react.default.useEffect(() => {
				if (!active) return;
				return api.subscribeHostEvents((event) => {
					if (event.kind === "cli-install-progress") {
						if (event.installProgress) {
							setInstallProgress(event.installProgress);
							setNotice((prev) => prev?.kind === "busy" || prev?.kind === "error" ? null : prev);
						} else if (event.message) setNotice({
							kind: "busy",
							text: event.message
						});
						else setInstallProgress(null);
						return;
					}
					if (event.kind !== "accounts-changed" && event.kind !== "auth-changed") return;
					const reqId = ++accountsReqRef.current;
					api.listAccounts().then((next) => {
						if (aliveRef.current && reqId === accountsReqRef.current) applyAccountSnapshot(next);
					}, () => void 0);
				});
			}, [
				active,
				api,
				applyAccountSnapshot
			]);
			const authPhase = state?.auth.phase;
			react.default.useEffect(() => {
				if (!active) return;
				if (authPhase !== "preparing" && authPhase !== "waiting" && authPhase !== "exchanging") return;
				const timer = setInterval(() => {
					if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
					if (pollInflightRef.current) return;
					pollInflightRef.current = true;
					const reqId = ++accountsReqRef.current;
					api.listAccounts().then((next) => {
						if (aliveRef.current && reqId === accountsReqRef.current) applyAccountSnapshot(next);
					}, (error) => {
						if (aliveRef.current && reqId === accountsReqRef.current) setNotice({
							kind: "error",
							text: errorMessage(error)
						});
					}).finally(() => {
						pollInflightRef.current = false;
					});
				}, 1500);
				return () => clearInterval(timer);
			}, [
				active,
				api,
				authPhase,
				applyAccountSnapshot
			]);
			const runAction = async (fn, notifyOptions = false) => {
				setBusy(true);
				try {
					const next = await fn();
					if (!aliveRef.current) return;
					accountsReqRef.current += 1;
					setState(next);
					if (next.auth.phase === "done") setCallbackUrl("");
					if (next.auth.phase === "failed") setNotice({
						kind: "error",
						text: next.auth.message ?? next.message ?? t("accounts.loginFailed")
					});
					else if (next.message) setNotice({
						kind: "ok",
						text: next.message
					});
					if (notifyOptions !== false || next.auth.phase === "done") {
						const invalidate = next.auth.phase === "done" || typeof notifyOptions === "object" && notifyOptions.invalidate === true;
						api.notifyAccountChanged({ invalidate });
					}
				} catch (error) {
					if (aliveRef.current) setNotice({
						kind: "error",
						text: errorMessage(error)
					});
				} finally {
					if (aliveRef.current) setBusy(false);
				}
			};
			const handleInstallCli = async () => {
				setInstallingCli(true);
				setNotice(null);
				setInstallProgress({ phase: "manifest" });
				try {
					const outcome = await api.installCli();
					if (!aliveRef.current) return;
					setInstallProgress(null);
					setNotice({
						kind: "ok",
						text: outcome.message
					});
					await refresh();
				} catch (error) {
					if (aliveRef.current) {
						setInstallProgress(null);
						setNotice({
							kind: "error",
							text: errorMessage(error)
						});
					}
				} finally {
					if (aliveRef.current) setInstallingCli(false);
				}
			};
			const auth = state?.auth;
			const authInFlight = auth?.phase === "preparing" || auth?.phase === "waiting" || auth?.phase === "exchanging";
			const cliInstallActive = installingCli || installProgress !== null;
			const installProgressView = installProgress ? formatInstallProgress(installProgress, t) : null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
				gap: "12px",
				children: [
					notice ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
						kind: notice.kind,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
							between: true,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: notice.text }), !state && notice.kind === "error" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								size: "sm",
								onClick: () => {
									refresh();
								},
								children: t("accounts.retry")
							}) : null]
						})
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
						gap: "8px",
						wrap: true,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextInput, {
								type: "text",
								"aria-label": t("accounts.newAliasLabel"),
								placeholder: t("accounts.newAliasPlaceholder"),
								value: newAlias,
								onChange: (e) => setNewAlias(e.target.value)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								variant: "primary",
								disabled: busy || authInFlight,
								onClick: () => {
									const alias = newAlias.trim();
									setNewAlias("");
									runAction(() => api.startAccountLogin({
										mode: "add",
										...alias ? { alias } : {}
									}));
								},
								children: t("accounts.addLogin")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								disabled: busy || authInFlight,
								onClick: () => setShowRtImport((prev) => !prev),
								children: t("accounts.importRt")
							}),
							state && !state.cliInstalled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								disabled: cliInstallActive,
								onClick: () => {
									handleInstallCli();
								},
								children: cliInstallActive ? t("accounts.installingCli") : t("accounts.installCli")
							}) : null
						]
					}),
					installProgressView ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Card, {
						"aria-label": t("accounts.installCliProgress"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaProgressBar, {
							label: installProgressView.label,
							valueText: installProgressView.valueText,
							subtitle: installProgressView.subtitle,
							percent: installProgressView.percent,
							tone: "brand"
						})
					}) : null,
					showRtImport ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Card, {
						"aria-label": t("accounts.importRtTitle"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
							gap: "8px",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
								className: "dp2-field-label",
								children: t("accounts.importRtTitle")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
								gap: "8px",
								wrap: true,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SecretInput, {
										"aria-label": t("accounts.importRtLabel"),
										placeholder: t("accounts.importRtPlaceholder"),
										showLabel: t("accounts.showToken"),
										hideLabel: t("accounts.hideToken"),
										value: refreshTokenInput,
										onChange: (e) => setRefreshTokenInput(e.target.value)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
										variant: "primary",
										disabled: busy || authInFlight || !refreshTokenInput.trim(),
										onClick: () => {
											const alias = newAlias.trim();
											const token = refreshTokenInput.trim();
											runAction(async () => {
												const next = await api.importAccountRefreshToken({
													mode: "add",
													...alias ? { alias } : {},
													refreshToken: token
												});
												if (next.auth.phase === "done") {
													setNewAlias("");
													setRefreshTokenInput("");
													setShowRtImport(false);
												}
												return next;
											}, true);
										},
										children: t("accounts.importRtSubmit")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
										disabled: busy,
										onClick: () => {
											setRefreshTokenInput("");
											setShowRtImport(false);
										},
										children: t("accounts.importRtCancel")
									})
								]
							})]
						})
					}) : null,
					authInFlight ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Card, {
						"aria-label": t("accounts.authInProgress"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
							gap: "8px",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
								between: true,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: auth?.message ?? t("accounts.waitingAuth") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									onClick: () => {
										runAction(() => api.cancelAccountLogin());
									},
									children: t("accounts.cancelLogin")
								})]
							}), auth?.authUrl ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
								gap: "8px",
								children: [
									isSafeAuthUrl(auth.authUrl) ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Row, {
										gap: "8px",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
											href: auth.authUrl,
											target: "_blank",
											rel: "noreferrer noopener",
											children: t("accounts.openAuthPage")
										})
									}) : null,
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CodeBlock, {
										copyText: auth.authUrl,
										copyLabel: t("accounts.copyAuthUrl"),
										copiedLabel: t("accounts.copied"),
										copyFailedLabel: t("accounts.copyFailed"),
										children: auth.authUrl
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
										gap: "8px",
										wrap: true,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextInput, {
											type: "text",
											"aria-label": t("accounts.callbackLabel"),
											placeholder: t("accounts.callbackPlaceholder"),
											value: callbackUrl,
											onChange: (e) => setCallbackUrl(e.target.value)
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
											variant: "primary",
											disabled: !callbackUrl.trim() || busy,
											onClick: () => {
												runAction(() => api.submitAccountCallback(callbackUrl.trim()));
											},
											children: t("accounts.submitCallback")
										})]
									})
								]
							}) : null]
						})
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsGroup, {
						title: t("accounts.groupTitle"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Stack, {
							gap: "10px",
							children: (state?.accounts ?? []).map((account) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Card, {
								as: "article",
								active: account.active,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
									gap: "8px",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
										between: true,
										wrap: true,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
											gap: "8px",
											wrap: true,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: account.alias }),
												account.email ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: account.email }) : null,
												account.active ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, {
													tone: "ok",
													children: t("accounts.activeTag")
												}) : null,
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, { children: account.ready ? t("accounts.readyTag") : t("accounts.notReadyTag") })
											]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Row, {
											gap: "8px",
											wrap: true,
											children: [!account.active ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
												variant: "primary",
												size: "sm",
												disabled: busy,
												onClick: () => {
													runAction(() => api.activateAccount(account.id), true);
												},
												children: t("accounts.useAccount")
											}) : null, !account.system ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
												size: "sm",
												disabled: busy || authInFlight,
												onClick: () => {
													runAction(() => api.startAccountLogin({
														mode: "relogin",
														id: account.id
													}));
												},
												children: t("accounts.relogin")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmButton, {
												size: "sm",
												label: t("accounts.delete"),
												confirmLabel: t("accounts.confirmDelete"),
												disabled: busy,
												onConfirm: () => {
													runAction(() => api.removeAccount(account.id), { invalidate: true });
												}
											})] }) : null]
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AccountQuotaBlock, {
										api,
										account,
										active,
										t
									})]
								})
							}, account.id))
						})
					})
				]
			});
		}
		// src/client/settings/ModelsTab.tsx
		const DEFAULT_T = createStaticTranslator("zh");
		function ModelsTab({ models, hiddenModels, disabled, refreshing, onToggle, onBatchToggle, onRefresh, t = DEFAULT_T }) {
			const hiddenSet = new Set(hiddenModels);
			const known = new Set(models.map((m) => m.id));
			const rows = [...models.map((m) => ({
				...m,
				inCatalog: true
			})), ...hiddenModels.filter((id) => !known.has(id)).map((id) => ({
				id,
				name: id,
				inCatalog: false
			}))];
			const otherName = t("models.otherFamily");
			const grouped = /* @__PURE__ */ new Map();
			for (const row of rows) {
				const meta = modelDisplayGroup(row.id, otherName);
				const existing = grouped.get(meta.key);
				if (existing) existing.rows.push(row);
				else grouped.set(meta.key, {
					meta,
					rows: [row]
				});
			}
			const orderedGroups = [...grouped.values()].sort((a, b) => compareModelDisplayGroups(a.meta, b.meta));
			const items = [];
			const enabledIds = /* @__PURE__ */ new Set();
			for (const { meta, rows: groupRows } of orderedGroups) for (const row of groupRows) {
				if (!hiddenSet.has(row.id)) enabledIds.add(row.id);
				items.push({
					id: row.id,
					name: row.name,
					group: meta.name,
					tags: row.inCatalog ? void 0 : [{
						label: t("models.notInCatalog"),
						tone: "warn"
					}],
					disabled
				});
			}
			const allHidden = rows.length > 0 && enabledIds.size === 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
				gap: "10px",
				children: [allHidden ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
					kind: "warn",
					children: t("models.allHiddenWarn")
				}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelList, {
					models: items,
					enabledIds,
					searchable: rows.length > 6,
					searchPlaceholder: t("models.searchPlaceholder"),
					collapsibleGroups: true,
					onToggle,
					onBatchToggle: disabled ? void 0 : onBatchToggle,
					onRefresh,
					refreshing,
					refreshLabel: t("models.refresh"),
					refreshingLabel: t("models.refreshing"),
					enableAllLabel: t("models.selectAll"),
					disableAllLabel: t("models.selectNone"),
					emptyState: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dp2-field-description",
						children: t("models.empty")
					})
				})]
			});
		}
		// src/client/settings/SettingsCard.tsx
		/**
		* Antigravity ACP 设置页（适配 `dsh-provider-ui@1.2.3` `SettingsPage` + `SettingsTabs` + `DirtyBar`）。
		*
		* 自动感知 `useUi().embedded`，在设置侧栏（`section`）与插件管理配置页（`embedded`）双槽位下
		* 渲染原生的 DSH 视觉层级与只读态保护。
		*/
		function AntigravitySettingsCard({ remote, api, locale }) {
			const t = useClientTranslator(locale);
			const uiMessages = react.default.useMemo(() => buildProviderUiMessages(t), [t]);
			const ui = useUi();
			const [tab, setTab] = react.default.useState("account");
			const { models, refreshingModels, writable, settingsLoaded, hiddenDraft, advDraft, setAdvDraft, advValid, advDirty, saving, modelsError, status, loadModels, toggleModel, batchToggleModels, saveAdvanced, discardAdvanced } = useAntigravitySettings(remote, api, t);
			const readOnly = settingsLoaded && !writable;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UiProvider, {
				messages: uiMessages,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsPage, {
					className: "antigravity-settings-card",
					variant: ui.embedded ? "embedded" : "section",
					title: ui.embedded ? void 0 : t("settings.pageTitle"),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsTabs, {
						value: tab,
						onChange: setTab,
						ariaLabel: t("settings.tablist"),
						tabs: [
							{
								id: "account",
								label: t("settings.tab.account"),
								keepMounted: true,
								content: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AccountsTab, {
									api,
									active: tab === "account",
									t
								})
							},
							{
								id: "models",
								label: t("settings.tab.models"),
								keepMounted: true,
								content: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
									gap: "10px",
									children: [
										modelsError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
											kind: "error",
											children: modelsError
										}) : null,
										readOnly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
											kind: "busy",
											children: t("settings.readonly")
										}) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelsTab, {
											models,
											hiddenModels: hiddenDraft,
											disabled: !writable,
											refreshing: refreshingModels,
											onToggle: toggleModel,
											onBatchToggle: batchToggleModels,
											onRefresh: () => {
												loadModels(true);
											},
											t
										})
									]
								})
							},
							{
								id: "advanced",
								label: t("settings.tab.advanced"),
								keepMounted: true,
								content: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
									gap: "12px",
									children: [
										status ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
											kind: status.kind,
											children: status.text
										}) : null,
										readOnly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
											kind: "busy",
											children: t("settings.readonly")
										}) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AdvancedTab, {
											draft: advDraft,
											disabled: !writable || saving,
											onChange: setAdvDraft,
											api,
											active: tab === "advanced",
											t
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DirtyBar, {
											dirty: advDirty,
											saving,
											disabled: !writable,
											saveLabel: t("settings.saveAdvanced"),
											savingLabel: t("settings.saving"),
											discardLabel: t("settings.discard"),
											onSave: saveAdvanced,
											onDiscard: discardAdvanced,
											children: !advValid ? t("settings.invalidAdvanced") : void 0
										})
									]
								})
							}
						]
					})
				})
			});
		}
		// src/client/index.tsx
		/**
		* Web Client 插件入口（经 rolldown 打包成单文件 `dist/client.js`）。
		*
		* 全面适配 `dsh-provider-ui@1.2.3`：
		* - 通过 `registerProviderSettings` 完成双槽位注册（`settings.section` + `plugins.bundle.config`，
		*   遵循联合类型 `DshSettingsPageProps` 与内部 `ctx.inject(['slots', 'theme', 'uiResponsive'])` 生命周期契约）；
		* - 通过 `registerComposerQuotaSlot` 自动桥接 `DocumentPortal` / `DocumentViewport` / `Theme` / `Mobile`；
		* - 通过 `registerModelMenuOptionSlot` + `registerModelMenuPaneSlot` 在模型选择器内提供 Antigravity 账号切换与额度子面板；
		* - `remote:antigravity` 绝不写进 `inject`，采用共享 `startConflictRetry` 挂载并启动 `watchEvents` 实时流。
		*/
		const CLIENT_MOUNT_RETRY_MS = 100;
		const CLIENT_MOUNT_RETRY_LIMIT = 50;
		function AntigravityNavIcon({ size }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "4 4 28 28",
				fill: "currentColor",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M15.6 8.4Q18 4 20.4 8.4L29.5 25.6Q30.3 27.3 28.3 26.8C23.9 25.6 21.3 22.8 18 16.1C14.7 22.8 12.1 25.6 7.7 26.8Q5.7 27.3 6.5 25.6Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M18 21.2Q19 24.1 22 25.2Q19 26.3 18 29.2Q17 26.3 14 25.2Q17 24.1 18 21.2Z" })]
			});
		}
		module.exports = {
			name: PACKAGE_NAME,
			inject: [
				"slots",
				"remote",
				"theme",
				"uiResponsive"
			],
			apply(ctx) {
				const getLocale = () => ctx.get?.("locale");
				ctx.effect(() => registerClientLocales(getLocale()), "antigravity-acp: locales");
				const api = createAntigravityClientApi(ctx);
				const settingsRemote = createSettingsRemoteFacade(ctx);
				ctx.effect(() => startConflictRetry({
					intervalMs: CLIENT_MOUNT_RETRY_MS,
					maxAttempts: CLIENT_MOUNT_RETRY_LIMIT,
					attempt: () => mountAntigravityRemote(ctx),
					release: (unmount) => unmount(),
					onFatal: (error) => {
						console.error(`[${PACKAGE_NAME}] remote 客户端挂载失败:`, error);
					}
				}), "antigravity-acp: mount remote");
				ctx.effect(() => api.startEventStream(), "antigravity-acp: watch host events");
				function BoundSettingsPage(_props) {
					return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AntigravitySettingsCard, {
						remote: settingsRemote,
						api,
						locale: getLocale()
					});
				}
				BoundSettingsPage.displayName = "AntigravityBoundSettingsPage";
				ctx.effect(() => registerProviderSettings(ctx, {
					id: "antigravity-acp",
					order: 42,
					label: () => "Antigravity ACP",
					icon: AntigravityNavIcon,
					bundleKey: PACKAGE_NAME,
					messages: () => resolveProviderUiMessages(getLocale())
				}, BoundSettingsPage), "antigravity-acp: settings slots");
				ctx.inject(["slots", "modelDirectories"], (scope) => {
					const renderQuotaPill = (props) => {
						const sessionId = props.sessionId;
						const store = sessionId ? scope.modelDirectories?.directoryFor(sessionId)?.store : void 0;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AgYQuotaPill, {
							store,
							api,
							remote: settingsRemote,
							locale: getLocale()
						});
					};
					renderQuotaPill.displayName = "AntigravityBoundQuotaPill";
					scope.effect(() => registerComposerQuotaSlot(scope, {
						id: "antigravity-quota",
						order: 1002,
						messages: () => resolveProviderUiMessages(getLocale())
					}, renderQuotaPill), "antigravity-acp: composer quota slot");
					const renderModelMenuOption = (props) => {
						const sessionId = props.sessionId;
						const store = sessionId ? scope.modelDirectories?.directoryFor(sessionId)?.store : void 0;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AgYModelMenuOption, {
							openPane: props.openPane,
							store,
							api,
							locale: getLocale()
						});
					};
					renderModelMenuOption.displayName = "AntigravityBoundModelMenuOption";
					scope.effect(() => registerModelMenuOptionSlot(scope, {
						id: "antigravity-account-quota",
						order: 100,
						messages: () => resolveProviderUiMessages(getLocale())
					}, renderModelMenuOption), "antigravity-acp: model menu option slot");
					const renderModelMenuPane = (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AgYModelMenuPane, {
						locked: props.locked,
						reportFailure: props.reportFailure,
						api,
						locale: getLocale()
					});
					renderModelMenuPane.displayName = "AntigravityBoundModelMenuPane";
					scope.effect(() => registerModelMenuPaneSlot(scope, {
						key: MODEL_MENU_PANE_KEY,
						messages: () => resolveProviderUiMessages(getLocale())
					}, renderModelMenuPane), "antigravity-acp: model menu pane slot");
				});
			}
		};
		return module.exports && module.exports.__esModule ? module.exports.default : module.exports;
	}
});

//# sourceMappingURL=client.js.map