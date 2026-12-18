import * as THREE from 'three';

/**
 * Generates a soft elliptical warm-gold & deep-wine floor aura texture
 * so floating 3D car planes feel grounded in the showroom without hard edges.
 */
export function createGoldFloorAuraTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 256;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(1, 0.5);

    const radius = width * 0.48;
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    grad.addColorStop(0.0, 'rgba(235, 210, 123, 0.36)');
    grad.addColorStop(0.28, 'rgba(212, 175, 55, 0.22)');
    grad.addColorStop(0.58, 'rgba(34, 4, 11, 0.34)');
    grad.addColorStop(0.85, 'rgba(34, 4, 11, 0.10)');
    grad.addColorStop(1.0, 'rgba(34, 4, 11, 0.0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
