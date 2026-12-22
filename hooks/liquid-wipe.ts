// Keep the same number of points in every frame so the browser can interpolate
// the contour without running JavaScript on each animation frame.
const samples = 256;
const frames = 12;

export function liquidWipe(x: number, y: number, width: number, height: number): Keyframe[] {
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));

  return Array.from({ length: frames + 1 }, (_, frame) => {
    const progress = frame / frames;

    // Grow the folds with the pour, then smooth them out as the last corner fills.
    const amplitude = reach * Math.sin(Math.PI * progress) * (0.046 + 0.12 * progress);
    const radius = progress * (reach + 2);

    const points = Array.from({ length: samples }, (_, index) => {
      const angle = (index * 2 * Math.PI) / samples;
      const wave =
        0.65 * Math.sin(5 * angle + 3 * progress) +
        0.38 * Math.sin(9 * angle - 4 * progress + 1) +
        0.22 * Math.sin(14 * angle + 5 * progress) +
        0.09 * Math.sin(21 * angle - 3 * progress);

      // Let the leading tips curl sideways while the troughs catch up.
      const drift = amplitude * 0.48 * Math.sin(6 * angle + 4 * progress + 0.6 * wave);
      const distance = radius + amplitude * wave;
      const px = x + distance * Math.cos(angle) - drift * Math.sin(angle);
      const py = y + distance * Math.sin(angle) + drift * Math.cos(angle);
      return `${px.toFixed(1)}px ${py.toFixed(1)}px`;
    });

    return { clipPath: `polygon(${points.join(',')})` };
  });
}
