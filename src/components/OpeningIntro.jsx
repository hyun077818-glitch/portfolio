import { useCallback, useEffect, useRef, useState } from 'react';

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const sm = (a, b, t) => clamp01((t - a) / (b - a));
const eOut = (x) => 1 - Math.pow(1 - x, 3);

/**
 * OpeningIntro (Concept 2 — 3D CAD Blueprint Assembly -> One-Take Hero Glide)
 * - HeroCanvas의 실제 3D 와이어프레임 코어와 단일 타임라인(introBridgeRef)을 공유
 * - 화면 중앙에 CAD 모눈·X/Y/Z 축·치수 원·콜아웃(Ø 2.56 R 1.28, ICOSA-1 · REV A)·진행률 바를 그리고
 *   조립 100% 달성 시 플래시 후 도면이 걷히며 3D 코어가 우측 제자리로 이동
 * - 클릭 / ESC / Space / 스크롤 시 끊김 없이 고속 완료(Fast-Forward) 스킵
 */
export default function OpeningIntro({
  active,
  theme = 'dark',
  lang = 'ko',
  introBridgeRef,
  onRevealStart,
  onComplete,
}) {
  const canvasRef = useRef(null);
  const fastForwardRef = useRef(false);
  const revealFiredRef = useRef(false);
  const completedRef = useRef(false);
  const [fadingSkipBtn, setFadingSkipBtn] = useState(false);

  const triggerSkip = useCallback(() => {
    if (completedRef.current) return;
    fastForwardRef.current = true;
    setFadingSkipBtn(true);
  }, []);

  useEffect(() => {
    if (!active) return undefined;

    fastForwardRef.current = false;
    revealFiredRef.current = false;
    completedRef.current = false;
    setFadingSkipBtn(false);

    if (introBridgeRef?.current) {
      introBridgeRef.current.active = true;
      introBridgeRef.current.t = 0;
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        triggerSkip();
      }
    };

    const handleWheel = () => {
      triggerSkip();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: true });

    const drawLine = (x1, y1, x2, y2) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const drawBlueprintFrame = (t) => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      ctx.clearRect(0, 0, W, H);

      const isDark = theme !== 'light';
      const primaryColor = isDark ? '#38bdf8' : '#0284c7';
      const tealColor = isDark ? '#2dd4bf' : '#0d9488';
      const fineGridColor = isDark
        ? 'rgba(56, 189, 248, 0.09)'
        : 'rgba(2, 132, 199, 0.075)';
      const majorGridColor = isDark
        ? 'rgba(56, 189, 248, 0.2)'
        : 'rgba(2, 132, 199, 0.16)';
      const dashedTealColor = isDark
        ? 'rgba(45, 212, 191, 0.82)'
        : 'rgba(13, 148, 136, 0.76)';

      const cx = W / 2;
      const cy = H / 2;
      const bpAlpha = (1 - sm(2.18, 2.82, t)) * sm(0, 0.35, t);

      if (bpAlpha > 0.004) {
        ctx.save();
        ctx.globalAlpha = bpAlpha;

        // 1) CAD 세부 및 주요 모눈 그리드
        ctx.lineWidth = 1;
        ctx.strokeStyle = fineGridColor;
        for (let x = cx % 24; x <= W; x += 24) drawLine(x, 0, x, H);
        for (let y = cy % 24; y <= H; y += 24) drawLine(0, y, W, y);

        ctx.strokeStyle = majorGridColor;
        for (let x = cx % 120; x <= W; x += 120) drawLine(x, 0, x, H);
        for (let y = cy % 120; y <= H; y += 120) drawLine(0, y, W, y);

        // 2) X / Y / Z 좌표축 및 눈금
        const axisGrow = eOut(sm(0.12, 0.95, t));
        const maxHx = Math.min(460, W * 0.42);
        const maxHy = Math.min(270, H * 0.34);
        const hx = maxHx * axisGrow;
        const hy = maxHy * axisGrow;

        ctx.strokeStyle = primaryColor;
        ctx.fillStyle = primaryColor;
        ctx.lineWidth = 1.5;
        ctx.font = '600 12px "JetBrains Mono", Consolas, monospace';
        ctx.textBaseline = 'middle';

        drawLine(cx - hx, cy, cx + hx, cy);
        drawLine(cx, cy - hy, cx, cy + hy);

        for (let x = -Math.floor(hx / 40) * 40; x <= hx; x += 40) {
          const tick = x % 200 === 0 ? 9 : 4.5;
          drawLine(cx + x, cy - tick, cx + x, cy + tick);
        }
        for (let y = -Math.floor(hy / 40) * 40; y <= hy; y += 40) {
          const tick = y % 200 === 0 ? 9 : 4.5;
          drawLine(cx - tick, cy + y, cx + tick, cy + y);
        }

        const zLenX = hx * 0.44;
        const zLenY = zLenX * 0.62;
        drawLine(cx, cy, cx - zLenX, cy + zLenY);

        if (axisGrow > 0.92) {
          ctx.textAlign = 'left';
          ctx.fillText('X', cx + hx + 10, cy);
          ctx.textAlign = 'center';
          ctx.fillText('Y', cx, cy - hy - 12);
          ctx.textAlign = 'right';
          ctx.fillText('Z', cx - zLenX - 9, cy + zLenY + 2);
        }

        // 3) 치수 보조선 원 (Dashed Dimension Rings) & 리더 콜아웃
        const ringGrow = eOut(sm(0.45, 1.65, t));
        const rInner = Math.min(195, Math.min(W, H) * 0.25) * ringGrow;
        const rOuter = Math.min(320, Math.min(W, H) * 0.41) * ringGrow;

        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = dashedTealColor;
        ctx.beginPath();
        ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        if (W >= 540) {
          const valProg = sm(0.6, 2.1, t);
          const diaVal = (2.56 * valProg).toFixed(2);
          const radVal = (1.28 * valProg).toFixed(2);

          ctx.strokeStyle = tealColor;
          ctx.fillStyle = tealColor;
          ctx.textAlign = 'left';

          const p1x = cx + rInner * 0.707;
          const p1y = cy - rInner * 0.707;
          const elbow1x = Math.min(W - 150, p1x + 56);
          const elbow1y = Math.max(48, p1y - 56);
          drawLine(p1x, p1y, elbow1x, elbow1y);
          drawLine(elbow1x, elbow1y, Math.min(W - 28, elbow1x + 115), elbow1y);
          ctx.fillText(`Ø ${diaVal}   R ${radVal}`, elbow1x + 6, elbow1y - 14);

          const p2x = cx - rOuter * 0.707;
          const p2y = cy + rOuter * 0.707;
          const elbow2x = Math.max(150, p2x - 48);
          const elbow2y = Math.min(H - 96, p2y + 48);
          drawLine(p2x, p2y, elbow2x, elbow2y);
          drawLine(elbow2x, elbow2y, Math.max(28, elbow2x - 122), elbow2y);
          ctx.fillText('ICOSA-1 · REV A', Math.max(30, elbow2x - 120), elbow2y + 16);
        }

        // 4) 좌측 하단 조립 진행률 바
        const asmProg = sm(0.35, 2.15, t);
        const padX = W < 640 ? 24 : 56;
        const barY = H - (W < 640 ? 52 : 62);
        const barW = Math.min(250, W - padX * 2 - 90);

        ctx.fillStyle = primaryColor;
        ctx.textAlign = 'left';
        ctx.fillText(
          `ASSEMBLING MODEL  ${String(Math.round(asmProg * 100)).padStart(3, ' ')}%`,
          padX,
          barY - 18
        );
        ctx.strokeStyle = majorGridColor;
        ctx.strokeRect(padX, barY, barW, 7);
        ctx.fillRect(padX, barY, barW * asmProg, 7);

        ctx.restore();
      }

      // 5) 100% 조립 완료 스냅 에너지 플래시
      if (t > 2.15 && t < 2.75) {
        const flash = Math.exp(-8.5 * (t - 2.15));
        const radius = Math.min(420, Math.min(W, H) * 0.55);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(
          0,
          isDark
            ? `rgba(186, 230, 253, ${0.48 * flash})`
            : `rgba(56, 189, 248, ${0.28 * flash})`
        );
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      }
    };

    let rafId;
    let lastNow = performance.now();
    let simTime = 0;

    const tick = (now) => {
      const rawDt = Math.min((now - lastNow) / 1000, 0.06);
      lastNow = now;

      const speed = fastForwardRef.current ? 4.2 : 1;
      simTime += rawDt * speed;

      if (introBridgeRef?.current) {
        introBridgeRef.current.active = true;
        introBridgeRef.current.t = simTime;
      }

      drawBlueprintFrame(simTime);

      if (!revealFiredRef.current && simTime >= 2.5) {
        revealFiredRef.current = true;
        setFadingSkipBtn(true);
        onRevealStart?.();
      }

      if (simTime >= 3.35) {
        if (!completedRef.current) {
          completedRef.current = true;
          if (introBridgeRef?.current) {
            introBridgeRef.current.active = false;
            introBridgeRef.current.t = 0;
          }
          onComplete?.();
        }
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
      if (introBridgeRef?.current) {
        introBridgeRef.current.active = false;
      }
    };
  }, [active, introBridgeRef, onComplete, onRevealStart, theme, triggerSkip]);

  if (!active) return null;

  return (
    <div
      className={`opening-cad-overlay ${fadingSkipBtn ? 'is-gliding' : ''}`}
      onClick={triggerSkip}
      role="presentation"
    >
      <canvas ref={canvasRef} className="opening-cad-canvas" aria-hidden="true" />

      <button
        type="button"
        className={`opening-skip-hint ${fadingSkipBtn ? 'hidden' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          triggerSkip();
        }}
      >
        {lang === 'ko' ? 'SKIP · 클릭 또는 ESC' : 'SKIP · CLICK OR ESC'}
      </button>
    </div>
  );
}
