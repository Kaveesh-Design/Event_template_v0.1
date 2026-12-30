import * as THREE from 'three';

/**
 * Generates high-resolution CanvasTextures for the 3D hardcover Sinhala book.
 * Waits safely for custom Sinhala fonts before rendering final typography.
 */

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function drawClothGrain(ctx, width, height, baseColor, alpha = 0.05) {
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, width, height);

  // Subtle vertical & horizontal bookcloth linen weave
  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.65})`;
  ctx.lineWidth = 1;
  for (let y = 0; y < height; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  ctx.strokeStyle = `rgba(0, 0, 0, ${alpha * 1.15})`;
  for (let x = 0; x < width; x += 7) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Subtle leather/cloth organic vignette
  const grad = ctx.createRadialGradient(
    width * 0.45,
    height * 0.42,
    width * 0.08,
    width * 0.5,
    height * 0.5,
    height * 0.72
  );
  grad.addColorStop(0, 'rgba(34, 98, 68, 0.28)');
  grad.addColorStop(0.55, 'rgba(11, 43, 32, 0.14)');
  grad.addColorStop(1, 'rgba(4, 18, 12, 0.58)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
}

function drawCornerFlourish(ctx, x, y, sx, sy, color = '#C5A45D') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;

  // Delicate outer curve
  ctx.beginPath();
  ctx.moveTo(0, 110);
  ctx.lineTo(0, 26);
  ctx.quadraticCurveTo(0, 0, 26, 0);
  ctx.lineTo(110, 0);
  ctx.stroke();

  // Inner curve
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(16, 94);
  ctx.lineTo(16, 30);
  ctx.quadraticCurveTo(16, 16, 30, 16);
  ctx.lineTo(94, 16);
  ctx.stroke();

  // Lotus petal accent
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.moveTo(22, 22);
  ctx.quadraticCurveTo(50, 20, 62, 42);
  ctx.quadraticCurveTo(38, 46, 22, 22);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(22, 22);
  ctx.quadraticCurveTo(20, 50, 42, 62);
  ctx.quadraticCurveTo(46, 38, 22, 22);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(36, 36, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawMoonAndStars(ctx, cx, cy) {
  ctx.save();
  // Subtle halo behind crescent
  const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, 78);
  halo.addColorStop(0, 'rgba(226, 200, 134, 0.25)');
  halo.addColorStop(1, 'rgba(226, 200, 134, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.fill();

  // Gold crescent moon using two circles on an offscreen approach or arc
  ctx.fillStyle = '#E2C886';
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0.35 * Math.PI, 1.75 * Math.PI, false);
  ctx.arc(cx + 12, cy - 6, 28, 1.66 * Math.PI, 0.44 * Math.PI, true);
  ctx.closePath();
  ctx.fill();

  // Delicate stars
  const stars = [
    [cx + 42, cy - 22, 3.2],
    [cx - 48, cy - 10, 2.4],
    [cx + 58, cy + 16, 2.0],
    [cx - 32, cy + 32, 1.8],
  ];
  for (const [sx, sy, r] of stars) {
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function wrapCenteredText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  const lines = [];
  let line = '';

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      lines.push(line);
      line = words[i];
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);

  lines.forEach((l, index) => {
    ctx.fillText(l, x, y + index * lineHeight);
  });

  return lines.length;
}

export function drawFrontCoverCanvas(canvas, bookData) {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);

  // Rich emerald hardcover background with linen grain
  drawClothGrain(ctx, width, height, '#0E3524', 0.055);

  // Subtle gold embossed border frame
  const padX = 76;
  const padY = 84;
  ctx.strokeStyle = 'rgba(197, 164, 93, 0.72)';
  ctx.lineWidth = 4;
  ctx.strokeRect(padX, padY, width - padX * 2, height - padY * 2);

  ctx.strokeStyle = 'rgba(226, 200, 134, 0.34)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(padX + 16, padY + 16, width - (padX + 16) * 2, height - (padY + 16) * 2);

  // Ornate corner flourishes
  drawCornerFlourish(ctx, padX - 8, padY - 8, 1, 1, '#C5A45D');
  drawCornerFlourish(ctx, width - padX + 8, padY - 8, -1, 1, '#C5A45D');
  drawCornerFlourish(ctx, padX - 8, height - padY + 8, 1, -1, '#C5A45D');
  drawCornerFlourish(ctx, width - padX + 8, height - padY + 8, -1, -1, '#C5A45D');

  // Subtle spine crease shadow along left edge
  const crease = ctx.createLinearGradient(0, 0, 96, 0);
  crease.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
  crease.addColorStop(0.35, 'rgba(0, 0, 0, 0.25)');
  crease.addColorStop(0.55, 'rgba(255, 255, 255, 0.06)');
  crease.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = crease;
  ctx.fillRect(0, 0, 96, height);

  // Moon & stars literary emblem
  drawMoonAndStars(ctx, width / 2, 330);

  // Subtle top edition label
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(226, 200, 134, 0.88)';
  ctx.font = '500 28px "Noto Sans Sinhala", sans-serif';
  ctx.fillText(bookData.editionLabel || 'ප්‍රථම මුද්‍රණය · 2027', width / 2, 465);

  // Main Sinhala Book Title (White + subtle antique gold drop shadow)
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 108px "Abhaya Libre", "Noto Serif Sinhala", serif';
  const titleLines = wrapCenteredText(
    ctx,
    bookData.title,
    width / 2,
    635,
    width - 230,
    132
  );
  ctx.restore();

  // Gold horizontal divider
  const divY = 635 + titleLines * 132 + 28;
  const lineGrad = ctx.createLinearGradient(220, divY, width - 220, divY);
  lineGrad.addColorStop(0, 'rgba(197, 164, 93, 0)');
  lineGrad.addColorStop(0.5, 'rgba(226, 200, 134, 0.95)');
  lineGrad.addColorStop(1, 'rgba(197, 164, 93, 0)');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(220, divY);
  ctx.lineTo(width - 220, divY);
  ctx.stroke();

  // Center diamond
  ctx.fillStyle = '#E2C886';
  ctx.beginPath();
  ctx.moveTo(width / 2, divY - 9);
  ctx.lineTo(width / 2 + 10, divY);
  ctx.lineTo(width / 2, divY + 9);
  ctx.lineTo(width / 2 - 10, divY);
  ctx.closePath();
  ctx.fill();

  // Subtitle
  ctx.fillStyle = 'rgba(247, 247, 240, 0.88)';
  ctx.font = '400 38px "Noto Serif Sinhala", serif';
  wrapCenteredText(ctx, bookData.subtitle, width / 2, divY + 78, width - 250, 58);

  // Author block at bottom
  ctx.fillStyle = 'rgba(226, 200, 134, 0.9)';
  ctx.font = '500 30px "Noto Sans Sinhala", sans-serif';
  ctx.fillText(bookData.authorLabel, width / 2, 1188);

  ctx.fillStyle = '#E2C886';
  ctx.font = '600 46px "Noto Serif Sinhala", serif';
  ctx.fillText(bookData.author, width / 2, 1260);

  // Discreet K&D Moments mark at bottom
  ctx.fillStyle = 'rgba(197, 164, 93, 0.72)';
  ctx.font = '600 24px "Cormorant Garamond", serif';
  ctx.fillText('K & D   M O M E N T S', width / 2, 1380);
}

export function drawCoverBumpCanvas(canvas) {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, width, height);

  // Linen weave bump height
  for (let y = 0; y < height; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? '#909090' : '#707070';
    ctx.fillRect(0, y, width, 2);
  }
  for (let x = 0; x < width; x += 6) {
    ctx.fillStyle = 'rgba(165, 165, 165, 0.32)';
    ctx.fillRect(x, 0, 2, height);
  }

  // Slight debossed border frame
  ctx.strokeStyle = '#4a4a4a';
  ctx.lineWidth = 6;
  ctx.strokeRect(76, 84, width - 152, height - 168);
}

export function drawSpineCanvas(canvas, bookData) {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');
  drawClothGrain(ctx, width, height, '#0B2B20', 0.06);

  // Vertical curved shading
  const shade = ctx.createLinearGradient(0, 0, width, 0);
  shade.addColorStop(0, 'rgba(0,0,0,0.45)');
  shade.addColorStop(0.28, 'rgba(255,255,255,0.08)');
  shade.addColorStop(0.72, 'rgba(0,0,0,0.12)');
  shade.addColorStop(1, 'rgba(0,0,0,0.52)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height);

  // Raised gold binding bands
  const bands = [165, 210, 1280, 1325];
  bands.forEach((by) => {
    ctx.fillStyle = '#C5A45D';
    ctx.fillRect(24, by, width - 48, 12);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(24, by, width - 48, 3);
  });

  // Spine vertical title
  ctx.save();
  ctx.translate(width / 2, height / 2 - 40);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#E2C886';
  ctx.font = '600 44px "Noto Serif Sinhala", serif';
  ctx.fillText(bookData.spineText || bookData.title, 0, 0);
  ctx.restore();

  // Small K&D crest near bottom
  ctx.textAlign = 'center';
  ctx.fillStyle = '#C5A45D';
  ctx.font = '600 28px "Cormorant Garamond", serif';
  ctx.fillText('K&D', width / 2, 1410);
}

export function drawBackCoverCanvas(canvas) {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');
  drawClothGrain(ctx, width, height, '#0D3121', 0.055);

  ctx.strokeStyle = 'rgba(197, 164, 93, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(76, 84, width - 152, height - 168);

  drawCornerFlourish(ctx, 68, 76, 0.8, 0.8, 'rgba(197, 164, 93, 0.65)');
  drawCornerFlourish(ctx, width - 68, 76, -0.8, 0.8, 'rgba(197, 164, 93, 0.65)');
  drawCornerFlourish(ctx, 68, height - 76, 0.8, -0.8, 'rgba(197, 164, 93, 0.65)');
  drawCornerFlourish(ctx, width - 68, height - 76, -0.8, -0.8, 'rgba(197, 164, 93, 0.65)');

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(226, 200, 134, 0.72)';
  ctx.font = '600 32px "Cormorant Garamond", serif';
  ctx.fillText('K & D   M O M E N T S', width / 2, height / 2);
}

export function drawPageEdgeCanvas(canvas) {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#EFECE0';
  ctx.fillRect(0, 0, width, height);

  // Realistic layered paper lines
  for (let x = 0; x < width; x += 3) {
    const shade = 220 + Math.floor(Math.sin(x * 0.7) * 14 + ((x * 13) % 10));
    ctx.fillStyle = `rgb(${shade}, ${shade - 5}, ${shade - 18})`;
    ctx.fillRect(x, 0, 2, height);
  }

  // Soft gold-gilt aging tint near edges
  const grad = ctx.createLinearGradient(0, 0, width, 0);
  grad.addColorStop(0, 'rgba(130, 110, 74, 0.25)');
  grad.addColorStop(0.5, 'rgba(255, 252, 240, 0.08)');
  grad.addColorStop(1, 'rgba(130, 110, 74, 0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
}

export function drawInnerPageCanvas(canvas, bookData, pageIndex = 0) {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');

  // Warm ivory paper background
  const bg = ctx.createLinearGradient(0, 0, width, 0);
  bg.addColorStop(0, '#E4DFCE');
  bg.addColorStop(0.08, '#F4F2E8');
  bg.addColorStop(0.5, '#FBFAF4');
  bg.addColorStop(0.95, '#F2EFE3');
  bg.addColorStop(1, '#E8E3D2');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle green ornamental inner border
  ctx.strokeStyle = 'rgba(27, 86, 59, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 68, width - 112, height - 136);

  // Gold thin inner hairline
  ctx.strokeStyle = 'rgba(197, 164, 93, 0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(68, 80, width - 136, height - 160);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (pageIndex === 0) {
    // Title leaf
    ctx.fillStyle = 'rgba(18, 61, 42, 0.9)';
    ctx.font = '700 66px "Abhaya Libre", "Noto Serif Sinhala", serif';
    wrapCenteredText(ctx, bookData.title, width / 2, 420, width - 200, 92);

    ctx.fillStyle = 'rgba(158, 129, 68, 0.9)';
    ctx.font = '500 32px "Noto Serif Sinhala", serif';
    ctx.fillText(bookData.author, width / 2, 650);

    ctx.fillStyle = 'rgba(27, 86, 59, 0.65)';
    ctx.font = '400 26px "Noto Sans Sinhala", sans-serif';
    ctx.fillText(bookData.subtitle, width / 2, 740);
  } else {
    // Subtle literary Sinhala lines
    ctx.fillStyle = 'rgba(18, 61, 42, 0.72)';
    ctx.font = '400 30px "Noto Serif Sinhala", serif';
    const lines = bookData.excerptLines || [];
    lines.forEach((line, idx) => {
      ctx.fillText(line, width / 2, 330 + idx * 78);
    });

    // Subtle decorative ornament at bottom
    ctx.strokeStyle = 'rgba(197, 164, 93, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 90, 980);
    ctx.lineTo(width / 2 + 90, 980);
    ctx.stroke();

    ctx.fillStyle = 'rgba(27, 86, 59, 0.52)';
    ctx.font = '500 24px "Noto Sans Sinhala", sans-serif';
    ctx.fillText(`— ${pageIndex + 1} —`, width / 2, 1080);
  }
}

export function createBookTextures(bookData) {
  const frontCanvas = createCanvas(1024, 1536);
  const bumpCanvas = createCanvas(512, 768);
  const spineCanvas = createCanvas(256, 1536);
  const backCanvas = createCanvas(1024, 1536);
  const edgeCanvas = createCanvas(256, 1024);
  const pageCanvasA = createCanvas(768, 1152);
  const pageCanvasB = createCanvas(768, 1152);

  drawFrontCoverCanvas(frontCanvas, bookData);
  drawCoverBumpCanvas(bumpCanvas);
  drawSpineCanvas(spineCanvas, bookData);
  drawBackCoverCanvas(backCanvas);
  drawPageEdgeCanvas(edgeCanvas);
  drawInnerPageCanvas(pageCanvasA, bookData, 0);
  drawInnerPageCanvas(pageCanvasB, bookData, 1);

  const makeTex = (canvas, isColor = true) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  };

  const textures = {
    frontMap: makeTex(frontCanvas, true),
    bumpMap: makeTex(bumpCanvas, false),
    spineMap: makeTex(spineCanvas, true),
    backMap: makeTex(backCanvas, true),
    edgeMap: makeTex(edgeCanvas, true),
    pageMapA: makeTex(pageCanvasA, true),
    pageMapB: makeTex(pageCanvasB, true),
    canvases: { frontCanvas, spineCanvas, pageCanvasA, pageCanvasB },
  };

  const redrawTextTextures = () => {
    drawFrontCoverCanvas(frontCanvas, bookData);
    drawSpineCanvas(spineCanvas, bookData);
    drawInnerPageCanvas(pageCanvasA, bookData, 0);
    drawInnerPageCanvas(pageCanvasB, bookData, 1);
    textures.frontMap.needsUpdate = true;
    textures.spineMap.needsUpdate = true;
    textures.pageMapA.needsUpdate = true;
    textures.pageMapB.needsUpdate = true;
  };

  const dispose = () => {
    textures.frontMap.dispose();
    textures.bumpMap.dispose();
    textures.spineMap.dispose();
    textures.backMap.dispose();
    textures.edgeMap.dispose();
    textures.pageMapA.dispose();
    textures.pageMapB.dispose();
  };

  return { textures, redrawTextTextures, dispose };
}
