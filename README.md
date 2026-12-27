# Lissajous Phase Canvas

Draw parametric light trails by adjusting two oscillation frequencies and their phase offset.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/lissajous-phase-canvas/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

The horizontal coordinate is the sine of its frequency times the tracing angle plus phase. The vertical coordinate uses its own frequency. The trace covers the common repeat interval, 2π divided by the greatest common divisor of the two multipliers. Scrub **Trace progress** to follow the gold point and save the current view as PNG.

## Verify

Run the following command with Node.js 22 or newer.

    node --test

## Frequency portraits (browser)

Compare reduced frequency ratios and phase shifts. Look for the same shape at higher rates.

Choose **Capture A** below the workspace, adjust the controls, then choose **Capture B**. The two snapshots stay fixed while you experiment. Replace B to try another variation. A new A starts a fresh pair. Clear pair discards both without changing the current view. Captures are local to this page and disappear on reload.

![Two captured browser results](docs/comparison.webp)
