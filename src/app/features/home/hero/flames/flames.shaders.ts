export const FLAMES_VERTEX_SHADER = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

// Flame tongues from layered value noise rising over time; the base fades out so the next section starts cleanly.
// Output is premultiplied alpha, so the canvas blends over the page without a black box.
export const FLAMES_FRAGMENT_SHADER = `
precision mediump float;

uniform vec2 resolution;
uniform float time;

float hash(vec2 point) {
  return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 point) {
  vec2 cell = floor(point);
  vec2 local = fract(point);
  vec2 blend = local * local * (3.0 - 2.0 * local);
  return mix(
    mix(hash(cell), hash(cell + vec2(1.0, 0.0)), blend.x),
    mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), blend.x),
    blend.y
  );
}

float fbm(vec2 point) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int octave = 0; octave < 5; octave++) {
    value += amplitude * noise(point);
    point *= 2.0;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  float aspect = resolution.x / resolution.y;
  vec2 point = vec2(uv.x * aspect, uv.y);

  // slow wide swell along the edge, so the fire is uneven
  float swell = fbm(vec2(point.x * 1.2, time * 0.15));
  float body = fbm(vec2(point.x * 3.0, point.y * 2.2 - time * 0.9));
  float licks = fbm(vec2(point.x * 7.0 + body * 2.0, point.y * 5.0 - time * 1.8));

  float heat = (body * 0.65 + licks * 0.35) * (0.65 + swell * 0.8) * 1.65 - uv.y * 1.5;
  heat = clamp(heat, 0.0, 1.0);

  vec3 color = min(vec3(1.2 * heat, 0.85 * pow(heat, 2.2), 0.5 * pow(heat, 5.0)), vec3(1.0, 0.72, 0.4));
  float alpha = smoothstep(0.0, 0.5, heat) * 0.9 * smoothstep(0.0, 0.22, uv.y);
  gl_FragColor = vec4(color * alpha, alpha);
}
`;
