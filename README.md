# LinkedIn Headshot Circular Crop & Dark-Mode Feed Previewer (800×800 / 1200×1200 JPG)

**Live Browser Tool (100% Offline, Zero Upload):** https://xmasdong.github.io/linkedin-headshot-crop-previewer/

A zero-dependency, 100% client-side HTML5 Canvas utility that previews how any headshot reads inside LinkedIn's circular masks across **160 px profile headers**, **64 px recruiter search rows**, **48 px feed posts**, and **32 px comment avatars** — in both **Light Mode** and **Dark Mode**, with an optional **#OpenToWork / #Hiring ring overlap guide** and one-click **800×800 px** or **1200×1200 px** JPEG export.

## LinkedIn Profile Photo Technical Specifications (2026)

| Specification | Official LinkedIn Limit | Recommended Target |
| :--- | :--- | :--- |
| **Aspect Ratio** | `1:1` square (masked to a circle in UI) | `1:1` square (`60%` face-and-shoulders fill) |
| **Minimum Dimensions** | `400 × 400 px` | `800 × 800 px` or `1200 × 1200 px` |
| **Maximum File Size** | `8 MB` | `120 KB – 450 KB` (`0.92` baseline JPEG) |
| **UI Display Sizes** | `160 px` profile · `64 px` search · `48 px` feed · `32 px` comment | Tested simultaneously on screen |
| **Frame Ring Safe Zone** | Bottom-left `210°–330°` arc covered by `#OpenToWork` / `#Hiring` | Toggleable crescent overlay in previewer |

## Why Headshots That Look Good Full-Screen Fail in LinkedIn's Feed

1. **The 32 px & 64 px Thumbnail Drop-Off:** Recruiters and hiring managers first see your portrait at `64 × 64 px` in search results or `48 × 48 px` in the feed. Waist-up portraits shrink your face to under `14 px` wide, making eye contact unreadable.
2. **Dark-Mode Backdrop Bleed:** Pure `#FFFFFF` backgrounds glare harshly in LinkedIn Dark Mode (`#1B1F23`), while near-black backdrops merge into the card when the thin avatar border disappears at `32 px`.
3. **Crescent Banner Overlap:** LinkedIn's `#OpenToWork` and `#Hiring` rings mask the lower-left arc of the circle (`~22%` of outer radius), clipping chins, ties, or name badges when the crop sits too low.

## Run Locally or Host on GitHub Pages

Zero build step, zero npm packages, zero network calls:

1. Open `index.html` directly in any modern desktop or mobile browser (`file://` works offline), or
2. Host on GitHub Pages from the repository root (`main` branch).

## Need a Studio-Lit LinkedIn Portrait From a Phone Selfie?

If you already have a portrait, crop and test it free in this tool. If you only have a casual phone selfie, we built this previewer alongside **[Lapelly](https://lapelly.com/)**:

- **[LinkedIn Headshots & Circular Crop Tool](https://lapelly.com/linkedin-headshots/)** — Preview 4 free studio samples from one phone selfie before paying; unlock 20 coordinated HD portraits (1:1 avatars, waist-up bios, and full-body speaker frames) for $29 one-time, zero subscriptions.
- **[Live Before & After Pipeline Examples](https://lapelly.com/examples/)** — Inspect unretouched casual phone inputs (prescription eyeglasses, textured curly hairlines, and 2700K indoor lamp light) alongside raw production outputs.
- **[Uniform Company Team Headshots](https://lapelly.com/teams/)** — Lock one studio backdrop and dress code across 10 or 25 staff via a single no-login upload link.
- Companion utility: **[MyERAS 375×525 150-DPI Photo Formatter](https://github.com/xmasdong/myeras-photo-formatter)**.

## License

MIT License — Copyright (c) 2026 Jindong Chen ([Lapelly](https://lapelly.com/)).
