"use client";

import { useEffect, useRef } from "react";
import { glowAt } from "../lib/backdrop.mjs";

const VERTEX = `attribute vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uGlow;
uniform float uScroll;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y) * 1.5;
  vec2 pointer = vec2(uPointer.x, 1.0 - uPointer.y);
  p += (pointer - 0.5) * 0.3;
  p.y += uScroll * 0.4;
  float t = uTime * 0.05;

  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.6 * t), fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.4 * t));
  float f = fbm(p + 3.0 * r);

  vec3 ink = vec3(0.010, 0.012, 0.028);
  vec3 deep = vec3(0.020, 0.050, 0.300);
  vec3 cobalt = vec3(0.140, 0.290, 1.000);
  vec3 ice = vec3(0.820, 0.900, 1.000);

  float shade = smoothstep(0.2, 0.75, f);
  float flow = smoothstep(0.3, 0.85, length(q));
  vec3 color = mix(ink, deep, shade);
  color = mix(color, cobalt, shade * flow);
  color = mix(color, ice, 0.55 * pow(clamp(2.6 * r.x * f - 0.3, 0.0, 1.0), 2.0));

  float spot = distance(uv * vec2(aspect, 1.0), pointer * vec2(aspect, 1.0));
  color += cobalt * 0.2 * smoothstep(0.55, 0.0, spot);

  color *= mix(0.42, 1.0, smoothstep(0.05, 0.8, uv.y));
  color *= mix(0.2, 1.0, uGlow);
  color += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 128.0;

  gl_FragColor = vec4(color, 1.0);
}
`;

export default function Backdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) {
      canvas.hidden = true;
      return;
    }

    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.hidden = true;
      return;
    }
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uGlow = gl.getUniformLocation(program, "uGlow");
    const uScroll = gl.getUniformLocation(program, "uScroll");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    let frame = 0;
    let last = 0;
    let seconds = 0;
    let glow = 1;

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.6;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const render = (now) => {
      frame = 0;
      const still = reduced.matches;
      const delta = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      const target = glowAt(window.scrollY, window.innerHeight, document.documentElement.scrollHeight);
      if (still) {
        glow = target;
      } else {
        seconds += delta;
        glow += (target - glow) * 0.08;
        pointer.x += (pointer.targetX - pointer.x) * 0.06;
        pointer.y += (pointer.targetY - pointer.y) * 0.06;
      }
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, seconds);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform1f(uGlow, glow);
      gl.uniform1f(uScroll, window.scrollY / Math.max(1, window.innerHeight));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still && !document.hidden) frame = requestAnimationFrame(render);
    };

    const wake = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(render);
    };
    const onResize = () => {
      resize();
      wake();
    };
    const onPointer = (event) => {
      pointer.targetX = event.clientX / window.innerWidth;
      pointer.targetY = event.clientY / window.innerHeight;
    };

    resize();
    wake();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", wake);
    reduced.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", wake);
      reduced.removeEventListener("change", wake);
    };
  }, []);

  return <canvas ref={canvasRef} className="backdrop" aria-hidden="true" />;
}
