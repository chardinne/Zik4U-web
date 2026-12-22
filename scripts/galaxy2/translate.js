// SITE3 — the app's own galaxy shaders (SkSL, Zik4U develop scripts/galaxy2/sksl, copied byte for
// byte) translated to WebGL 2 (GLSL ES 3.00). Plain renaming: no value and no formula is touched.
// Run `node scripts/galaxy2/generate.js` after copying a new version of a .sksl file.
const HEAD = '#version 300 es\nprecision highp float;\nprecision highp int;\nuniform float viewH;\nout vec4 frag;\n';
const TYPES = { float3x3: 'mat3', float2: 'vec2', float3: 'vec3', float4: 'vec4', half3: 'vec3', half4: 'vec4', half: 'float' };

function translate(sksl) {
  let s = sksl.replace(/\/\/[^\n]*/g, '');
  const samplers = [...s.matchAll(/uniform shader (\w+);/g)].map((m) => m[1]);
  s = s.replace(/uniform shader (\w+);/g, 'uniform sampler2D $1; uniform vec2 $1Px;');
  for (const k of samplers) {
    const key = `${k}.eval(`;
    let i;
    while ((i = s.indexOf(key)) >= 0) {
      let j = i + key.length;
      for (let depth = 1; depth; j++) depth += s[j] === '(' ? 1 : s[j] === ')' ? -1 : 0;
      s = `${s.slice(0, i)}texture(${k}, (${s.slice(i + key.length, j - 1)}) / ${k}Px)${s.slice(j)}`;
    }
  }
  for (const [a, b] of Object.entries(TYPES)) s = s.replace(new RegExp(`\\b${a}\\b`, 'g'), b);
  if (!s.includes('vec4 main(vec2 xy)')) throw new Error('main(xy) not found');
  s = s.replace('vec4 main(vec2 xy)', 'vec4 shade(vec2 xy)');
  s = s.split('\n').map((l) => l.trimEnd()).filter((l) => l !== '').join('\n');
  return `${HEAD}${s}\nvoid main() { frag = shade(vec2(gl_FragCoord.x, viewH - gl_FragCoord.y)); }\n`;
}

module.exports = { translate, NAMES: ['sun', 'planet', 'sky', 'protostar'] };
