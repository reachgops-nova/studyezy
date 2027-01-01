"use client";

import { useEffect, useRef } from "react";
import type { InkOp } from "@/lib/inkBoard/types";
import { renderOps } from "@/lib/inkBoard/render";

// A small hand-drawn diagram shown above a quiz question - reuses the exact
// same InkOp vocabulary and renderer as the lesson scenes, so a question
// about "a bar cut into 8 parts, 3 shaded" actually shows that bar instead
// of leaving the child to picture it from text alone. Real gap reported
// live 2027-01-01: "no relevance between question asked in the board and
// below" - the Quick Check/Full test were pure text with no tie back to
// what was just taught.
const WIDTH = 900;
const HEIGHT = 340;

export default function InkQuestionVisual({ ops }: { ops: InkOp[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const box = canvas.getBoundingClientRect();
    if (box.width === 0) return;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = box.width * ratio;
    canvas.height = box.height * ratio;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const scale = box.width / WIDTH;
    ctx.scale(ratio * scale, ratio * scale);
    renderOps(ctx, WIDTH, HEIGHT, ops, "paper");
  }, [ops]);

  return (
    <canvas
      ref={canvasRef}
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
      className="mb-3 w-full rounded-lg border-2 border-slate-200"
    />
  );
}
