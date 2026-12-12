import { cancelRender, continueRender, delayRender, getRemotionEnvironment, staticFile } from "remotion";

// The original font subset only contained Latin glyphs, and remote Google Fonts
// is not guaranteed to be reachable on a render worker. Bundle the full Bengali
// font locally and hold Remotion's render until all used weights are ready.
export const FONT = "Hind Siliguri Local";

if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const handle = delayRender("Loading local Bengali fonts");
  Promise.all([500, 600, 700].map(async (weight) => {
    const face = new FontFace(FONT, `url("${staticFile(`fonts/HindSiliguri-${weight}.ttf`)}")`, { weight: String(weight) });
    await face.load();
    document.fonts.add(face);
  })).then(() => continueRender(handle)).catch((error) => {
    if (getRemotionEnvironment().isRendering) {
      cancelRender(error);
    } else {
      console.error("Could not load Bengali fonts", error);
      continueRender(handle);
    }
  });
}
