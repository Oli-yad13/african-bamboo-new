"use client";

import { useEffect, useRef } from "react";
import { frag, vert } from "./mist-shader";

/**
 * The live mist over the home hero (WebGL2). Renders at reduced resolution,
 * pauses off screen and in background tabs. Without WebGL2 or with reduced
 * motion it draws nothing and the still CSS veil beneath it shows instead.
 *
 * `progress` is read every frame: the hero's scroll progress, 0..1.
 */
export function Mist({ progress, className = "" }: { progress: React.RefObject<number>; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, alpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn("mist shader", gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, vert);
    const fs = compile(gl.FRAGMENT_SHADER, frag);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("u_res"), uTime = u("u_time"), uPtr = u("u_ptr"), uPtrAmt = u("u_ptrAmt"), uLift = u("u_lift"), uIntro = u("u_intro");

    // Half resolution is plenty for cloud and keeps phones cool.
    const scale = Math.min(window.devicePixelRatio || 1, 2) * (window.innerWidth < 768 ? 0.4 : 0.5);
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(2, Math.round(r.width * scale));
      canvas.height = Math.max(2, Math.round(r.height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Pointer, eased, so the mist closes back behind it.
    const ptr = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, amt: 0, target: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.tx = (e.clientX - r.left) / r.width;
      ptr.ty = 1 - (e.clientY - r.top) / r.height;
      ptr.target = ptr.tx >= 0 && ptr.tx <= 1 && ptr.ty >= 0 && ptr.ty <= 1 ? 1 : 0;
    };
    const onLeave = () => (ptr.target = 0);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const t0 = performance.now();
    let raf = 0;
    let lift = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = (now - t0) / 1000;
      ptr.x += (ptr.tx - ptr.x) * 0.08;
      ptr.y += (ptr.ty - ptr.y) * 0.08;
      ptr.amt += (ptr.target - ptr.amt) * 0.04;
      lift += ((progress.current ?? 0) - lift) * 0.12;
      const intro = Math.min(1, t / 3.2);
      gl.uniform1f(uTime, t + 40);
      gl.uniform2f(uPtr, ptr.x, ptr.y);
      gl.uniform1f(uPtrAmt, ptr.amt);
      gl.uniform1f(uLift, lift);
      gl.uniform1f(uIntro, 1 - Math.pow(1 - intro, 3));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);
    canvas.dataset.live = "true";

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      // Free what we made; the context itself stays with the canvas so a
      // remount (React dev, fast refresh) can draw again.
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      delete canvas.dataset.live;
    };
  }, [progress]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
