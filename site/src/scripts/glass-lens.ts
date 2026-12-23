const EDGE_WIDTH = 34;
const MAX_SHIFT = 46;
const EDGE_CURVE = 2.2;
const BLUR = 2.5;

/** Dessine la carte de déformation : neutre au centre, tournée vers l'intérieur près des bords. */
function drawLensMap(width: number, height: number, radius: number): string {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  const image = context.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const fromCenterX = x + 0.5 - width / 2;
      const fromCenterY = y + 0.5 - height / 2;
      const cornerX = Math.abs(fromCenterX) - width / 2 + radius;
      const cornerY = Math.abs(fromCenterY) - height / 2 + radius;
      const outsideX = Math.max(cornerX, 0);
      const outsideY = Math.max(cornerY, 0);
      const cornerDistance = Math.hypot(outsideX, outsideY);
      const depth = radius - cornerDistance - Math.min(Math.max(cornerX, cornerY), 0);

      const isInCorner = cornerDistance > 0;
      const normalX = isInCorner ? outsideX / cornerDistance : Number(cornerX > cornerY);
      const normalY = isInCorner ? outsideY / cornerDistance : Number(cornerY >= cornerX);
      const bend = Math.max(0, 1 - Math.max(depth, 0) / EDGE_WIDTH) ** EDGE_CURVE;

      const red = 127.5 - Math.sign(fromCenterX) * normalX * bend * 127.5;
      const green = 127.5 - Math.sign(fromCenterY) * normalY * bend * 127.5;
      image.data.set([red, green, 127, 255], (y * width + x) * 4);
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

/** Applique au verre une lentille à sa taille exacte. */
function applyLens(glass: HTMLElement, filters: SVGSVGElement, filterId: string): void {
  const width = glass.offsetWidth;
  const height = glass.offsetHeight;
  if (!width || !height) return;

  const radius = Math.min(parseFloat(getComputedStyle(glass).borderTopLeftRadius), width / 2, height / 2);
  const size = `x="0" y="0" width="${width}" height="${height}"`;
  document.getElementById(filterId)?.remove();
  filters.insertAdjacentHTML(
    "beforeend",
    `<filter id="${filterId}" ${size} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feImage href="${drawLensMap(width, height, radius)}" ${size} preserveAspectRatio="none" result="lens"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="${BLUR}" result="backdrop"/>
      <feDisplacementMap in="backdrop" in2="lens" scale="${MAX_SHIFT * 2}" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`,
  );
  glass.style.backdropFilter = `url(#${filterId}) saturate(1.35)`;
}

// Seuls les navigateurs Chromium déforment l'arrière-plan ; les autres gardent le verre défini en CSS.
const canRefract = /Chrome\//.test(navigator.userAgent) && !matchMedia("(prefers-reduced-transparency: reduce)").matches;

if (canRefract) {
  const filters = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  filters.setAttribute("aria-hidden", "true");
  filters.style.cssText = "position: absolute; width: 0; height: 0";
  document.body.append(filters);

  document.querySelectorAll<HTMLElement>(".glass").forEach((glass, index) => {
    new ResizeObserver(() => applyLens(glass, filters, `lens-${index}`)).observe(glass);
  });
}
