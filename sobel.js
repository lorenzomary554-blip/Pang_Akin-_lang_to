/**
 * PoseFrame Pro — Off-screen Sobel Edge-Detection Processor
 * Converts an imported reference photo into transparent crisp contour lines
 * for live Ghost tracing over the camera viewfinder.
 */

export function generateSobelEdgeDataUrl(sourceImage, maxDim = 900) {
  const srcW = sourceImage.naturalWidth || sourceImage.width;
  const srcH = sourceImage.naturalHeight || sourceImage.height;
  if (!srcW || !srcH) {
    throw new Error('Invalid source image dimensions');
  }

  const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
  const w = Math.max(3, Math.round(srcW * scale));
  const h = Math.max(3, Math.round(srcH * scale));

  const workCanvas = document.createElement('canvas');
  workCanvas.width = w;
  workCanvas.height = h;
  const ctx = workCanvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(sourceImage, 0, 0, w, h);

  const imgData = ctx.getImageData(0, 0, w, h);
  const src = imgData.data;
  const len = w * h;

  // 1. Grayscale luminance buffer
  const gray = new Float32Array(len);
  for (let i = 0, p = 0; i < len; i++, p += 4) {
    gray[i] = 0.299 * src[p] + 0.587 * src[p + 1] + 0.114 * src[p + 2];
  }

  // 2. 3x3 Gaussian denoise pass to remove high-frequency grain
  const blurred = new Float32Array(len);
  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      blurred[idx] = (
        gray[idx - w - 1] + 2 * gray[idx - w] + gray[idx - w + 1] +
        2 * gray[idx - 1] + 4 * gray[idx] + 2 * gray[idx + 1] +
        gray[idx + w - 1] + 2 * gray[idx + w] + gray[idx + w + 1]
      ) * 0.0625;
    }
  }

  // 3. Sobel 3x3 gradient magnitude -> transparent contour RGBA
  const out = ctx.createImageData(w, h);
  const dst = out.data;
  const threshold = 34;

  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      const tl = blurred[idx - w - 1];
      const tc = blurred[idx - w];
      const tr = blurred[idx - w + 1];
      const ml = blurred[idx - 1];
      const mr = blurred[idx + 1];
      const bl = blurred[idx + w - 1];
      const bc = blurred[idx + w];
      const br = blurred[idx + w + 1];

      const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      const mag = Math.sqrt(gx * gx + gy * gy);

      if (mag > threshold) {
        const p = idx * 4;
        const alpha = Math.min(255, Math.round((mag - threshold) * 2.6));
        dst[p] = 244;     // #F4F4F5 off-white hardware contour
        dst[p + 1] = 244;
        dst[p + 2] = 245;
        dst[p + 3] = alpha;
      }
    }
  }

  ctx.putImageData(out, 0, 0);
  return workCanvas.toDataURL('image/png');
}
