// Jiluo plays one bar at 100 BPM, counted in eighth notes. Zero is a rest.
const deskAccents = [1, 0, 0.60, 0.45, 0, 0, 0.85, 0] as const;

export function sampleDeskThump(previous: number, seconds: number, isJiluo: boolean) {
  const rate = isJiluo ? 100 * 2 / 60 : 2.55;
  const position = seconds * rate;
  const beat = Math.floor(position);
  const phase = position - beat;
  const accent = isJiluo ? deskAccents[beat % deskAccents.length] : (beat % 4 === 3 ? 0 : 1);
  const rise = Math.min(phase / 0.58, 1);
  const lift = phase < 0.58 ? rise * rise * (3 - 2 * rise)
    : phase < 0.72 ? 1 - ((phase - 0.58) / 0.14) ** 2 : 0;
  const contact = beat + 0.72;
  return {
    lift: lift * accent,
    lash: Math.sin(position * Math.PI * 0.5),
    hit: previous * rate < contact && position >= contact ? accent : 0,
  };
}
