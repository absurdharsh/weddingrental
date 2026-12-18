import * as THREE from 'three';
import type { CarRenderData } from './types';

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCrosshair(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number): void {
  ctx.beginPath();
  ctx.moveTo(cx - size, cy);
  ctx.lineTo(cx + size, cy);
  ctx.moveTo(cx, cy - size);
  ctx.lineTo(cx, cy + size);
  ctx.stroke();
}

/**
 * Renders a Wine Red & Metallic Gold Royal Spec Plate onto a CanvasTexture
 * for the back face of the 3D car plane (revealed on Space / flip).
 */
export function createSpecPlateTexture(car: CarRenderData): THREE.CanvasTexture {
  const width = 1024;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, width, height);

    // Clip to rounded plate silhouette
    ctx.save();
    drawRoundedRectPath(ctx, 16, 16, width - 32, height - 32, 28);
    ctx.clip();

    // Deep Wine Red radial gradient base
    const bgGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.35,
      40,
      width * 0.5,
      height * 0.5,
      width * 0.72
    );
    bgGrad.addColorStop(0, '#4E0B1C');
    bgGrad.addColorStop(0.55, '#2A050F');
    bgGrad.addColorStop(1, '#160207');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle metallic gold ambient sheen
    const sheenGrad = ctx.createLinearGradient(0, 0, width, height);
    sheenGrad.addColorStop(0, 'rgba(235, 210, 123, 0.12)');
    sheenGrad.addColorStop(0.45, 'rgba(212, 175, 55, 0.02)');
    sheenGrad.addColorStop(1, 'rgba(212, 175, 55, 0.10)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(0, 0, width, height);

    // Outer & inner hairline gold borders
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.75)';
    ctx.lineWidth = 2;
    drawRoundedRectPath(ctx, 30, 30, width - 60, height - 60, 20);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(235, 210, 123, 0.28)';
    ctx.lineWidth = 1;
    drawRoundedRectPath(ctx, 44, 44, width - 88, height - 88, 14);
    ctx.stroke();

    // Corner registration crosshairs
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.8)';
    ctx.lineWidth = 1.5;
    drawCrosshair(ctx, 68, 68, 8);
    drawCrosshair(ctx, width - 68, 68, 8);
    drawCrosshair(ctx, 68, height - 68, 8);
    drawCrosshair(ctx, width - 68, height - 68, 8);

    // Eyebrow header
    ctx.fillStyle = '#D4AF37';
    ctx.font = '500 20px "Cinzel", "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('WEDDING CAR RENTAL RANCHI  ·  ROYAL REGISTRY', width / 2, 86);

    // Subtle badge accent
    ctx.fillStyle = 'rgba(235, 210, 123, 0.78)';
    ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(car.badgeAccent.toUpperCase(), width / 2, 126);

    // Car Title
    ctx.fillStyle = '#F6EFE6';
    const titleUpper = car.name.toUpperCase();
    const titleSize = titleUpper.length > 22 ? 46 : 56;
    ctx.font = `400 ${titleSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(titleUpper, width / 2, 210, width - 160);

    // Hairline gold divider
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(150, 265);
    ctx.lineTo(width - 150, 265);
    ctx.stroke();

    // Jharkhand VIP Plate Pill
    const plateW = 360;
    const plateH = 66;
    const plateX = (width - plateW) / 2;
    const plateY = 300;
    ctx.fillStyle = 'rgba(22, 2, 7, 0.85)';
    drawRoundedRectPath(ctx, plateX, plateY, plateW, plateH, 10);
    ctx.fill();
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#EBD27B';
    ctx.font = '600 28px "Cinzel", "Plus Jakarta Sans", monospace';
    ctx.fillText(car.plateCode.toUpperCase(), width / 2, plateY + plateH / 2 + 1);

    // Bottom 3-column spec grid
    const cols = [
      { label: 'CHAUFFEUR', value: car.chauffeurTier },
      { label: 'SEATING · YEAR', value: `${car.seating} · ${car.year}` },
      { label: 'RANCHI HUB', value: car.locationHub },
    ];

    const colYLabel = 450;
    const colYValue = 486;
    const colWidth = (width - 140) / 3;

    cols.forEach((col, idx) => {
      const cx = 70 + colWidth * (idx + 0.5);
      ctx.fillStyle = 'rgba(212, 175, 55, 0.85)';
      ctx.font = '500 14px "Cinzel", sans-serif';
      ctx.fillText(col.label, cx, colYLabel);

      ctx.fillStyle = '#F6EFE6';
      ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(col.value, cx, colYValue, colWidth - 20);
    });

    // Bottom Rate & Prompt
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.28)';
    ctx.beginPath();
    ctx.moveTo(96, 536);
    ctx.lineTo(width - 96, 536);
    ctx.stroke();

    ctx.fillStyle = '#D4AF37';
    ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${car.rate}   ·   PRESS SPACE TO RETURN`, width / 2, 574);

    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
