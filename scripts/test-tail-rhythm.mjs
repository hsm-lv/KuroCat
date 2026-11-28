// Run with Node 22.18+ from the repo root.
import assert from 'node:assert/strict';
import { sampleDeskThump } from '../src/tailRhythm.ts';

for (const fps of [20, 30, 60, 144]) {
  for (const jiluo of [true, false]) {
    const rate = jiluo ? 100 / 30 : 2.55;
    const accents = jiluo ? [1, 0, 0.6, 0.45, 0, 0, 0.85, 0] : [1, 1, 1, 0];
    const hits = [];
    for (let frame = 1; frame <= Math.ceil(2 * accents.length / rate * fps); frame++) {
      const time = frame / fps;
      const { hit, lift } = sampleDeskThump((frame - 1) / fps, time, jiluo);
      if (hit) {
        assert.ok(Math.abs(lift) < 1e-10);
        hits.push({ time, hit });
      }
    }
    const expected = [...accents, ...accents].map((hit, step) => ({
      time: (step + 0.72) / rate, hit,
    })).filter(beat => beat.hit);
    assert.deepEqual(hits.map(beat => beat.hit), expected.map(beat => beat.hit));
    hits.forEach((beat, i) => assert.ok(Math.abs(beat.time - expected[i].time) <= 1 / fps));
  }
}
