import {Ember} from './ember.model';

function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6D2B79F5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function createEmbers(count: number, seed: number): Ember[] {
  const random = createRandom(seed);
  const between = (min: number, max: number) => min + random() * (max - min);
  return Array.from({length: count}, () => {
    const duration = between(9, 18);
    return {
      left: between(0, 100),
      size: between(3, 7),
      duration,
      delay: -between(0, duration),
      drift: between(-60, 60),
    };
  });
}
