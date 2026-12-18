# TEXTURE — Make your words beautiful

TEXTURE is a lightweight, mobile-first typography design tool. People type anything — one word, a short quote, a message or a longer statement — and turn it into a polished visual they can share.

**Live app:** https://texture-beautiful-text.vercel.app  
**Repository:** https://github.com/akameredon/texture-beautiful-text

## Product principle

People should not need to learn graphic design, open a complex editor, or hire a designer just to make a short message look beautiful.

**Type → Choose a ready-made design (or style) → Preview → Download → Share.

The first-use interface is intentionally simple. Advanced controls are grouped into expandable sections so people can start quickly and customise only when they want to.**

## Current MVP

- Live text preview
- 25 retained visual styles, including Luxury, Minimal, Vibrant, Romantic, Editorial, Street, Futuristic, Playful, Bold, Coastal, Art Deco, Pastel, Industrial, Heritage, Neon, Nordic, Desert, Cyberpunk and Newspaper
- 30 ready-made design recipes across Quotes, Poetry, Announcements, Birthday and Business
- Progressive disclosure: simple first-use flow with optional advanced Colour Symphony, typography and finishing controls
- Per-character colour overrides, gradient/word/alternate colour modes, five editable palette colours and sampled contrast warnings
- Rich clipboard, image clipboard where supported, and plain-text copy (destination formatting remains app-dependent)
- Fabric/paper/grain surfaces, frames, dots, geometric shapes and corner marks
- Social canvas presets: Story 9:16, Portrait 4:5, Square 1:1 and Landscape 16:9
- PNG export generated in the browser
- Surprise Me style picker
- Optional TEXTURE signature
- No account, server, database, or AI API required for the core experience

## Run locally

This is currently a static web app. Open `index.html` in a browser, or serve the directory with any static web server.

## Deployment

The first production deployment is hosted on Vercel. The GitHub repository is now the source-of-truth target for subsequent development. Connect this repository to the existing Vercel project and set the root directory to `/`; no build command or framework preset is required for the static MVP.

## Architecture

- HTML, CSS and vanilla JavaScript
- SVG-based artwork generation
- Canvas PNG export
- Google Fonts for type variety
- No runtime backend dependencies

## Product roadmap

See [ROADMAP.md](./ROADMAP.md) for the 50 proposed product improvements, grouped by delivery phase. See [investor/](./investor/README.md) for the evidence-based investor preparation room, pitch narrative, financial model specification, diligence checklist and validation plan.

## Quality bar

A feature is not complete until it works on a real mobile viewport, handles short and long text, exports correctly at the selected dimensions, and has been tested in a browser. Do not claim a feature is shipped based only on a mockup.
