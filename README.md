# 🤳 `device-frame`

A small themed zero-dependency Web Component for demos with a fake mobile device.

- [**Go to the Demo**](https://dleatherman.github.io/device-frame/demo.html)

## Installation

Via [`npm`](https://www.npmjs.com/package/@dleatherman/device-frame) or download [`device-frame.js`](./device-frame.js) directly for use in your project.

```sh
npm install @dleatherman/device-frame
```

## Usage

```html
<script type="module" src="device-frame.js"></script>

<device-frame padded footer="bar">
	<p>Hello from a phone</p>
</device-frame>
```

The frame fills the width of its container and keeps the device's aspect ratio. The bezel, corners, camera, status bar and icons all scale with that width, so set the size with plain CSS:

```css
device-frame {
	width: 240px;
}
```

In a shrink-to-fit context (an `inline-block`, an `auto` grid track) the frame falls back to `--df-intrinsic-width`.

### Attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `model` | `iphone` (default), `pixel` | Device shape, camera and status bar icons. |
| `mode` | `light`, `dark` | Color scheme. Follows the system setting when omitted. |
| `time` | any text, default `9:41` | Time in the status bar. |
| `statusbar` | (empty), `none` | Empty hides the time and icons. `none` hides the whole status bar and island. |
| `padded` | (empty), `top` | Pads content to clear the status bar and home bar. `top` pads only the top. |
| `footer` | `bar` | Shows a home indicator. |
| `theme` | any CSS background | Fills the status bar area behind the time and icons. Use with `padded`. |
| `shadow` | (empty) | Adds a drop shadow. |
| `viewport` | (empty), a number | Lays out content at the device's real width (390 for iPhone, 412 for Pixel, or the given number) and scales it to fit the frame. |

All attributes can be changed after the element is on the page.

### Scaled content

With `viewport`, content renders exactly as it would on a phone and is shrunk to fit, so a page or iframe looks the same at every frame size. Inside the frame, `1px` equals one device point.

```html
<device-frame viewport padded="top" style="width: 200px">
	<iframe src="https://example.com/" title="Example site"></iframe>
</device-frame>
```

A lone `img` or `iframe` fills the screen.

### Safe areas

Slotted content can use `--df-safe-top` and `--df-safe-bottom` to clear the status bar and home bar, for example to run a header under the status bar:

```css
header {
	padding-top: calc(var(--df-safe-top) + 12px);
}
```

### Custom properties

| Property | Default | Description |
| --- | --- | --- |
| `--df-background` | `#fff` / `#222` | Screen background (light / dark). Also colors the island and home bar, and the bezel in dark mode. |
| `--df-foreground` | `#111` / `#fff` | Text color (light / dark). Also colors the bezel in light mode. |
| `--df-radius` | scales with width | Outer corner radius. |
| `--df-internal-border-width` | scales with width, at least `2px` | Bezel thickness. |
| `--df-camera` | scales with width | Camera size. The island and home bar scale with it. |
| `--df-ar` | `9/19.25` (iPhone), `9/19.5` (Pixel) | Aspect ratio. |
| `--df-padding` | `0` | Content padding when `padded` is not set. |
| `--df-bezel` | `0` | Horizontal content padding. |
| `--df-shadow-hsl` | `0deg 0% 75%` / `0deg 0% 25%` | Shadow color as HSL components (light / dark). |
| `--df-safe-top-points`, `--df-safe-bottom-points` | `64` (`72` on Pixel), `20` | Safe area sizes in device points. |
| `--df-intrinsic-width` | `20rem` | Width in shrink-to-fit contexts. |

## Inspired by

- Zach Leatherman’s [Browser Window Web Component](https://github.com/zachleat/browser-window)
