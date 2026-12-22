// Geometry for an orb web: straight spokes + rings that sag inward between spokes.
export function webGeometry({ cx, cy, r, spokes = 12, rings = 6, sag = 0.9 }) {
  const step = (Math.PI * 2) / spokes;
  const angles = Array.from({ length: spokes }, (_, i) => i * step - Math.PI / 2);
  const pt = (a, rr) => [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
  const spokePaths = angles.map((a) => {
    const [x, y] = pt(a, r);
    return `M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  const ringPaths = Array.from({ length: rings }, (_, j) => {
    const rr = (r * (j + 1)) / rings;
    return angles
      .map((a, i) => {
        const [x1, y1] = pt(a, rr);
        const [mx, my] = pt(a + step / 2, rr * sag);
        const [x2, y2] = pt(a + step, rr);
        return `${i ? "" : `M${x1.toFixed(1)} ${y1.toFixed(1)}`}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      })
      .join("");
  });
  return { angles, step, pt, spokePaths, ringPaths };
}
