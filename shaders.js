export const vertexShader = `
    varying vec2 vUv;
    void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;
//de mediump a highp
export const fragmentShader = `
precision highp float;

uniform float uProgress;
uniform vec2 uResolution;
uniform vec3 uColor;
uniform float uSpread;

varying vec2 vUv;

float Hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    float a = Hash(i);
    float b = Hash(i + vec2(1.0, 0.0));
    float c = Hash(i + vec2(0.0, 1.0));
    float d = Hash(i + vec2(1.0, 1.0));

    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(a, b, u.x) +
           (c - a) * u.y * (1.0 - u.x) +
           (d - b) * u.x * u.y;
}

float fbm(vec2 p) {
    float v = 0.0;
    v += noise(p * 1.0) * 0.5;
    v += noise(p * 2.0) * 0.25;
    v += noise(p * 4.0) * 0.125;
    return v;
}

void main() {
    vec2 uv = vUv;

    float aspect = uResolution.x / uResolution.y;
    vec2 centeredUv = (uv - 0.5) * vec2(aspect, 1.0);

    float dissolveEdge = uv.y - uProgress;
    float noiseValue = fbm(centeredUv * 8.0);

    float d = dissolveEdge + noiseValue * uSpread;

    float alpha = smoothstep(0.02, 0.0, d);

    if (alpha < 0.01) discard;

    gl_FragColor = vec4(uColor, alpha);
}
`;

//eL If alpha
