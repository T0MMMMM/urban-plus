import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";
import { createRandom } from "./random";

function createCanvas(width: number, height: number): CanvasRenderingContext2D {
  return Object.assign(document.createElement("canvas"), { width, height }).getContext("2d")!;
}

function toTexture({ canvas }: CanvasRenderingContext2D): CanvasTexture {
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Bouquet de feuilles détouré. Longueur et largeur relatives à la taille de l'image. */
export function createLeafTexture(count: number, length: number, width: number, colors: string[], seed: number): CanvasTexture {
  const size = 512;
  const random = createRandom(seed);
  const context = createCanvas(size, size);
  for (let index = 0; index < count; index++) {
    const angle = random() * Math.PI * 2;
    const distance = Math.sqrt(random()) * size * 0.42;
    const halfLength = (length * size * (0.7 + random() * 0.6)) / 2;
    const leafWidth = width * size * (0.7 + random() * 0.6);
    context.setTransform(1, 0, 0, 1, size / 2 + Math.cos(angle) * distance, size / 2 + Math.sin(angle) * distance);
    context.rotate(random() * Math.PI * 2);
    context.fillStyle = colors[Math.floor(random() * colors.length)]!;
    context.beginPath();
    context.moveTo(-halfLength, 0);
    context.quadraticCurveTo(0, -leafWidth, halfLength, 0);
    context.quadraticCurveTo(0, leafWidth, -halfLength, 0);
    context.fill();
  }
  return toTexture(context);
}

/** Sol sous les brins d'herbe : des milliers de touches de vert, qui se raccordent d'un bord à l'autre. */
export function createLawnTexture(): CanvasTexture {
  const size = 512;
  const random = createRandom(41);
  const context = createCanvas(size, size);
  context.fillStyle = "#506a2a";
  context.fillRect(0, 0, size, size);
  const greens = ["#33481c", "#3f5722", "#5f7d33", "#6f8c39"];
  for (let index = 0; index < 26000; index++) {
    context.fillStyle = greens[Math.floor(random() * greens.length)]!;
    context.globalAlpha = 0.25 + random() * 0.4;
    context.fillRect(random() * size, random() * size, 1 + random() * 2, 1 + random() * 3);
  }
  const texture = toTexture(context);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(160, 160);
  return texture;
}

/** Écorce claire et striée d'un bouleau. */
export function createBarkTexture(): CanvasTexture {
  const random = createRandom(77);
  const context = createCanvas(256, 1024);
  context.fillStyle = "#cfcabd";
  context.fillRect(0, 0, 256, 1024);
  for (let index = 0; index < 240; index++) {
    context.fillStyle = `rgb(${random() > 0.4 ? "40 36 31" : "150 142 126"} / ${0.25 + random() * 0.6})`;
    context.fillRect(random() * 256, random() * 1024, 6 + random() * 70, 1 + random() * 7);
  }
  const texture = toTexture(context);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  return texture;
}
