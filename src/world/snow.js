// Snow cover as a shader tweak on the terrain and scenery materials: upward
// facing surfaces turn white above the snow line (always) and everywhere
// while it snows (fading in over a few seconds, melting slowly afterwards).
// The faces keep their geometry: no extra layer that could z-fight.

export const SNOW = {
  amount: { value: 0 }, // 0..1 ground cover from snowfall
  line: { value: 2000 }, // metres: permanent snow above this on flat ground
  target: 0,
  update(dt) {
    const a = this.amount.value, t = this.target;
    if (a === t) return;
    const rate = t > a ? 1 / 14 : 1 / 40;
    this.amount.value = t > a ? Math.min(t, a + rate * dt) : Math.max(t, a - rate * dt);
  },
};

/**
 * Patch a vertex-coloured Lambert material. lo/hi: how upward a face must be
 * (|normal.y|) to hold snow, e.g. 0.55..0.8 for terrain, lower for trees.
 */
export function snowify(mat, lo, hi) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uSnow = SNOW.amount;
    sh.uniforms.uSnowLine = SNOW.line;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSnowPos;')
      .replace('#include <project_vertex>', `#include <project_vertex>
  {
    vec4 sp = vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      sp = instanceMatrix * sp;
    #endif
    vSnowPos = (modelMatrix * sp).xyz;
  }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSnowPos;\nuniform float uSnow;\nuniform float uSnowLine;')
      .replace('#include <color_fragment>', `#include <color_fragment>
  {
    vec3 sn = normalize(cross(dFdx(vSnowPos), dFdy(vSnowPos)));
    float up = smoothstep(${lo.toFixed(2)}, ${hi.toFixed(2)}, abs(sn.y));
    float wob = sin(vSnowPos.x * 0.0031) * sin(vSnowPos.z * 0.0027) * 110.0 + sin(vSnowPos.x * 0.011 + vSnowPos.z * 0.007) * 35.0;
    float alt = smoothstep(uSnowLine - 140.0, uSnowLine + 40.0, vSnowPos.y + wob);
    float cover = up * max(alt, uSnow);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.94, 0.97), cover);
  }`);
  };
  mat.customProgramCacheKey = () => `snow-${lo}-${hi}`;
  return mat;
}
