class DeviceFrame extends HTMLElement {
	static tagName = "device-frame";

	static attrs = {
		footer: "footer", // values: "bar"
		mode: "mode", // values: "dark", "light"
		model: "model", // values: "iphone", "pixel"
		statusbar: "statusbar",
		padded: "padded",
		shadow: "shadow",
		theme: "theme",
		time: "time",
		viewport: "viewport",
	};

	static deviceWidths = {
		iphone: 390,
		pixel: 412,
	};

	static icons = {
		iphone: `<svg viewBox="0 0 76 13" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity=".35" d="M48.528 4A3.472 3.472 0 0152 .528h17A3.472 3.472 0 0172.472 4v5A3.473 3.473 0 0169 12.473H52A3.473 3.473 0 0148.528 9V4z" stroke="currentColor" stroke-width="1.055"/><path opacity=".4" d="M74 5v4.22A2.29 2.29 0 0074 5z" fill="currentColor"/><path d="M50 4a2 2 0 012-2h17a2 2 0 012 2v5a2 2 0 01-2 2H52a2 2 0 01-2-2V4z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M33.5 2.588c2.467 0 4.84.967 6.627 2.702.134.134.35.132.482-.004l1.287-1.326a.37.37 0 00-.003-.518 11.953 11.953 0 00-16.786 0 .369.369 0 00-.003.518l1.287 1.326a.337.337 0 00.482.004 9.515 9.515 0 016.628-2.702zm.036 4.084a5.4 5.4 0 013.666 1.443.34.34 0 00.483-.006l1.285-1.326a.37.37 0 00-.005-.522 7.851 7.851 0 00-10.856 0 .37.37 0 00-.004.522l1.285 1.326a.34.34 0 00.482.006 5.4 5.4 0 013.664-1.443zm2.614 2.67a.36.36 0 01-.105.263l-2.223 2.29a.344.344 0 01-.494 0l-2.224-2.29a.36.36 0 01.011-.52 3.75 3.75 0 014.92 0 .36.36 0 01.115.258z" fill="currentColor"/><path d="M10 3a1 1 0 011-1h1a1 1 0 011 1v8a1 1 0 01-1 1h-1a1 1 0 01-1-1V3zM15 1a1 1 0 011-1h1a1 1 0 011 1v10a1 1 0 01-1 1h-1a1 1 0 01-1-1V1zM5 6.5a1 1 0 011-1h1a1 1 0 011 1V11a1 1 0 01-1 1H6a1 1 0 01-1-1V6.5zM0 9a1 1 0 011-1h1a1 1 0 011 1v2a1 1 0 01-1 1H1a1 1 0 01-1-1V9z" fill="currentColor"/></svg>`,
		pixel: `<svg viewBox="0 0 46 15" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.609 14.609h14.608V0L16.61 14.609zM8.681 14.688l8.667-10.727C17.013 3.71 13.674 1 8.674 1 3.666 1 .335 3.71 0 3.961l8.666 10.727.008.008.007-.008zM45.028 1.46h-1.22V0h-2.921v1.46h-1.22a.976.976 0 00-.971.972V13.63c0 .54.438.979.971.979h5.354c.54 0 .979-.439.979-.972V2.432a.976.976 0 00-.972-.971z" fill="currentColor"/></svg>`,
	};

	static darkMode = `
	--df-internal-bg: var(--df-background, #222);
	--df-internal-fg: var(--df-foreground, #fff);
	--df-internal-border: var(--df-border-width) solid var(--df-island-bg);
	--df-internal-shadow-hsl: var(--df-shadow-hsl, 0deg 0% 25%);
	--df-island-bg: var(--df-background, #111);
`;

	static style = `
:host {
	display: block;
	container-type: inline-size;
	contain-intrinsic-inline-size: var(--df-intrinsic-width, 20rem);

	--df-device-width: 390;
	--df-u: calc(100cqi / var(--df-device-width));
	--df-safe-top-points: 64;
	--df-safe-bottom-points: 20;

	--df-aspect-ratio: var(--df-ar, 9/19.25);
	--df-camera-size: var(--df-camera, calc(16 * var(--df-u)));
	--df-border-width: var(--df-internal-border-width, max(2px, calc(8 * var(--df-u))));
	--df-internal-bg: var(--df-background, #fff);
	--df-internal-fg: var(--df-foreground, #111);
	--df-internal-border: var(--df-border-width) solid var(--df-internal-fg);
	--df-island-bg: var(--df-background, #111);
	--df-island-width: calc(110 * var(--df-u));
	--df-icon-height: 14;
	--df-status-font-size: max(7px, calc(18 * var(--df-u)));
	--df-outer-bezel: var(--df-bezel, 0);
	--df-internal-shadow-hsl: var(--df-shadow-hsl, 0deg 0% 75%);
	--df-padding-start: var(--df-padding, 0);
	--df-padding-end: var(--df-padding, 0);
	--df-radius-outer: var(--df-radius, calc(58 * var(--df-u)));
	--df-font-family: system-ui, sans-serif;
}
@media (prefers-color-scheme: dark) {
	:host(:not([${DeviceFrame.attrs.mode}="light"])) {${DeviceFrame.darkMode}}
}
:host([${DeviceFrame.attrs.mode}="dark"]) {${DeviceFrame.darkMode}}
:host([${DeviceFrame.attrs.padded}]) {
	--df-padding-start: calc(var(--df-safe-top-points) * var(--df-u));
	--df-padding-end: calc(var(--df-safe-bottom-points) * var(--df-u));
}
:host([${DeviceFrame.attrs.padded}=top]) {
	--df-padding-end: 0;
}
:host([${DeviceFrame.attrs.model}="pixel"]) {
	--df-device-width: 412;
	--df-safe-top-points: 72;
	--df-aspect-ratio: var(--df-ar, 9/19.5);
	--df-camera-size: var(--df-camera, calc(24 * var(--df-u)));
	--df-radius-outer: var(--df-radius, calc(69 * var(--df-u)));
	--df-icon-height: 16;
}
.device {
	aspect-ratio: var(--df-aspect-ratio);
	background: var(--df-internal-bg);
	border-radius: var(--df-radius-outer);
	border: var(--df-internal-border);
	color: var(--df-internal-fg);
	display: grid;
	font-family: var(--df-font-family);
	font-size: 1rem;
	font-weight: 400;
	grid-template-columns: 100%;
	grid-template-rows: auto 1fr;
	overflow: hidden;
	position: relative;
}
:host([${DeviceFrame.attrs.shadow}]) .device {
	/* via https://www.joshwcomeau.com/shadow-palette/ */
	box-shadow: 0px 0.3px 0.5px hsl(var(--df-internal-shadow-hsl) / 0),
		0.1px 2.4px 3.6px hsl(var(--df-internal-shadow-hsl) / 0.07),
		0.1px 4.3px 6.5px hsl(var(--df-internal-shadow-hsl) / 0.14),
		0.2px 6.7px 10.1px hsl(var(--df-internal-shadow-hsl) / 0.22),
		0.3px 10.6px 15.9px hsl(var(--df-internal-shadow-hsl) / 0.29),
		0.5px 16.5px 24.8px hsl(var(--df-internal-shadow-hsl) / 0.36);
}
.hed {
	align-items: center;
	display: grid;
	font-size: var(--df-status-font-size);
	font-variant-numeric: tabular-nums;
	font-weight: 500;
	grid-column: 1 / -1;
	grid-row: 1;
	grid-template-columns: 1fr auto 1fr;
	line-height: 1;
	text-align: center;
	z-index: 1;
}
.hed-left,
.hed-right {
	display: flex;
	justify-content: center;
	min-width: 0;
	overflow: hidden;
	white-space: nowrap;
}
.hed-right svg {
	display: block;
	height: calc(var(--df-icon-height) * var(--df-u));
	max-width: 100%;
	width: auto;
}
:host([${DeviceFrame.attrs.statusbar}]) .hed-left,
:host([${DeviceFrame.attrs.statusbar}]) .hed-right {
	visibility: hidden;
}
:host([${DeviceFrame.attrs.statusbar}="none"]) .hed {
	display: none;
}
@container (width < 150px) {
	.hed-left,
	.hed-right {
		visibility: hidden;
	}
}
.hed-island {
	align-items: center;
	box-sizing: border-box;
	background: var(--df-island-bg);
	border-radius: 999px;
	display: flex;
	justify-content: flex-end;
	margin-block: var(--df-camera-size);
	padding: calc(var(--df-camera-size) * .5) calc(var(--df-camera-size) * .75);
	width: var(--df-island-width);
}
.pixel .hed-island {
	background: transparent;
	justify-content: center;
	padding: 0;
	width: auto;
}
.hed-island::after {
	background-color: var(--df-island-bg);
	background-image: radial-gradient(50% 50% at 50% 50%, #393752 10%, #0F0F2A 11%, #0F0F2A 40%, #161424 40.01%, #161424 65%, #0E0B0F 65.01%);
	border-radius: 100%;
	content: '';
	display: block;
	height: var(--df-camera-size);
	width: var(--df-camera-size);
	z-index: 1;
}
.main {
	border-radius: max(0px, calc(var(--df-radius-outer) - var(--df-border-width)));
	grid-column: 1 / -1;
	grid-row: 1 / -1;
	min-height: 0;
	overflow: auto;
	padding: var(--df-padding-start) var(--df-outer-bezel) var(--df-padding-end);
	scrollbar-width: none;
}
.main::-webkit-scrollbar {
	display: none;
}
.stage {
	height: 100%;
}
.screen {
	--df-safe-top: calc(var(--df-safe-top-points) * var(--df-u));
	--df-safe-bottom: calc(var(--df-safe-bottom-points) * var(--df-u));
	height: 100%;
}
:host([${DeviceFrame.attrs.viewport}]) .screen {
	--df-u: 1px;
	height: calc(100% / var(--df-scale, 1));
	transform: scale(var(--df-scale, 1));
	transform-origin: 0 0;
	width: calc(var(--df-viewport-width) * 1px);
}
::slotted(img:only-child),
::slotted(iframe:only-child) {
	border: 0;
	display: block;
	height: 100%;
	object-fit: cover;
	width: 100%;
}
:host([${DeviceFrame.attrs.theme}]) .main::before {
	background: var(--df-theme);
	content: '';
	height: var(--df-padding-start);
	left: 0;
	position: absolute;
	top: 0;
	width: 100%;
}
:host([${DeviceFrame.attrs.footer}="bar"]) .device::after {
	background-color: var(--df-island-bg);
	border-radius: var(--df-camera-size);
	content: '';
	bottom: calc(var(--df-camera-size) * .5);
	display: block;
	height: calc(var(--df-camera-size) * .44);
	left: 0;
	opacity: .6;
	margin-inline: auto;
	right: 0;
	position: absolute;
	width: 44%;
	z-index: 1;
}
`;

	static get observedAttributes() {
		let { model, theme, time, viewport } = DeviceFrame.attrs;
		return [model, theme, time, viewport];
	}

	get model() {
		return this.getAttribute(DeviceFrame.attrs.model) || "iphone";
	}

	connectedCallback() {
		if (!("replaceSync" in CSSStyleSheet.prototype)) {
			return;
		}

		if (!this.shadowRoot) {
			this.render();
		}

		this.updateViewport();
	}

	disconnectedCallback() {
		this.resizeObserver?.disconnect();
	}

	attributeChangedCallback(name) {
		if (!this.shadowRoot) {
			return;
		}

		let { model, theme, time, viewport } = DeviceFrame.attrs;
		if (name === model) {
			this.updateModel();
			this.updateViewport();
		} else if (name === theme) {
			this.updateTheme();
		} else if (name === time) {
			this.updateTime();
		} else if (name === viewport) {
			this.updateViewport();
		}
	}

	render() {
		let shadowroot = this.attachShadow({ mode: "open" });

		let sheet = new CSSStyleSheet();
		sheet.replaceSync(DeviceFrame.style);
		shadowroot.adoptedStyleSheets = [sheet];

		shadowroot.innerHTML = `
		<div class="device">
			<div class="hed">
				<div class="hed-left"></div>
				<div class="hed-island"></div>
				<div class="hed-right"></div>
			</div>
			<div class="main"><div class="stage"><div class="screen"><slot></slot></div></div></div>
		</div>`;

		this.updateModel();
		this.updateTheme();
		this.updateTime();
	}

	updateModel() {
		let model = this.model;
		this.shadowRoot.querySelector(".device").className = `device ${model}`;
		this.shadowRoot.querySelector(".hed-right").innerHTML =
			model === "iphone" ? DeviceFrame.icons.iphone : DeviceFrame.icons.pixel;
	}

	updateTheme() {
		let device = this.shadowRoot.querySelector(".device");
		let theme = this.getAttribute(DeviceFrame.attrs.theme);
		if (theme === null) {
			device.style.removeProperty("--df-theme");
		} else {
			device.style.setProperty("--df-theme", theme);
		}
	}

	updateTime() {
		this.shadowRoot.querySelector(".hed-left").textContent =
			this.getAttribute(DeviceFrame.attrs.time) || "9:41";
	}

	updateViewport() {
		let main = this.shadowRoot.querySelector(".main");
		let screen = this.shadowRoot.querySelector(".screen");

		if (!this.hasAttribute(DeviceFrame.attrs.viewport)) {
			this.resizeObserver?.disconnect();
			screen.style.removeProperty("--df-viewport-width");
			screen.style.removeProperty("--df-scale");
			return;
		}

		this.viewportWidth =
			parseFloat(this.getAttribute(DeviceFrame.attrs.viewport)) ||
			DeviceFrame.deviceWidths[this.model] ||
			DeviceFrame.deviceWidths.iphone;
		screen.style.setProperty("--df-viewport-width", this.viewportWidth);

		this.resizeObserver ??= new ResizeObserver(([entry]) => {
			screen.style.setProperty("--df-scale", entry.contentRect.width / this.viewportWidth);
		});
		this.resizeObserver.disconnect();
		this.resizeObserver.observe(main);
	}
}

if ("customElements" in window) {
	customElements.define(DeviceFrame.tagName, DeviceFrame);
}
