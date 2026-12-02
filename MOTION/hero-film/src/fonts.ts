import { continueRender, delayRender } from "remotion";

/**
 * Archivo at its expanded width (wdth 125), the EVORK display face. The npm
 * font package only ships the normal width, so the variable file comes from
 * Google Fonts and the render waits for it.
 */
export const DISPLAY = '"Archivo", "Arial Black", sans-serif';

if (typeof document !== "undefined") {
  const handle = delayRender("Archivo expanded");
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,500..900&display=block";
  const done = () => continueRender(handle);
  link.onload = () => {
    Promise.all([document.fonts.load('800 120px "Archivo"'), document.fonts.load('600 120px "Archivo"')])
      .then(() => document.fonts.ready)
      .then(done, done);
  };
  link.onerror = done;
  document.head.appendChild(link);
}
