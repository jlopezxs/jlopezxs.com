struct Params {
  time: f32,
  speed: f32,
  isDark: f32,
}

@group(0) @binding(0) var<uniform> params: Params;

@fragment
fn main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let t = params.time * params.speed;
  let wave =
    sin((uv.x + uv.y) * 4.0 + t) * 0.5 + cos(uv.y * 6.0 - t * 0.7) * 0.5;
  let strength = 0.035 + wave * 0.015;
  let cool = vec3f(0.55, 0.62, 0.72);
  let warm = vec3f(0.72, 0.58, 0.45);
  let tone = mix(warm, cool, params.isDark);
  return vec4f(tone * strength, strength);
}