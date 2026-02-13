import { loadFont } from "@remotion/google-fonts/NotoSansJP";
import type React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily } = loadFont();

/** Scene 1: 壮大なオープニングタイトル */
export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background gradient animation
  const hue = interpolate(frame, [0, 660], [220, 280]);

  // Title animation
  const titleScale = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, stiffness: 80 },
  });
  const titleOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtitle
  const subOpacity = interpolate(frame, [90, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subY = interpolate(frame, [90, 130], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Year text
  const yearOpacity = interpolate(frame, [160, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Decorative line width
  const lineWidth = interpolate(frame, [60, 120], [0, 400], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Particles
  const particles = Array.from({ length: 40 }, (_, i) => {
    const seed = i * 137.5;
    const x = (seed * 7.3) % 1920;
    const baseY = (seed * 13.7) % 1080;
    const speed = 0.3 + (i % 5) * 0.15;
    const size = 2 + (i % 4);
    const y = ((baseY + frame * speed) % 1200) - 60;
    const pOpacity = interpolate(y, [0, 200, 900, 1100], [0, 0.6, 0.6, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return { x, y, size, opacity: pOpacity, key: i };
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, hsl(${hue}, 40%, 8%) 0%, hsl(${hue + 30}, 50%, 12%) 50%, hsl(${hue + 60}, 30%, 6%) 100%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Floating particles */}
      {particles.map((p) => (
        <div
          key={p.key}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: `rgba(100, 200, 255, ${p.opacity})`,
            boxShadow: `0 0 ${p.size * 3}px rgba(100, 200, 255, ${p.opacity * 0.5})`,
          }}
        />
      ))}

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        <h1
          style={{
            fontFamily,
            fontSize: 120,
            fontWeight: 900,
            color: "white",
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
            textShadow:
              "0 0 40px rgba(100,180,255,0.5), 0 4px 8px rgba(0,0,0,0.5)",
            margin: 0,
            letterSpacing: 8,
          }}
        >
          恐竜の絶滅
        </h1>

        {/* Decorative line */}
        <div
          style={{
            width: lineWidth,
            height: 3,
            background:
              "linear-gradient(90deg, transparent, #4488ff, #88ccff, #4488ff, transparent)",
            borderRadius: 2,
          }}
        />

        <p
          style={{
            fontFamily,
            fontSize: 42,
            fontWeight: 400,
            color: "#aaccee",
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            margin: 0,
            letterSpacing: 4,
          }}
        >
          地球史上最大の大量絶滅事件
        </p>

        <div
          style={{
            fontFamily,
            fontSize: 36,
            fontWeight: 300,
            color: "#88aacc",
            opacity: yearOpacity,
            marginTop: 30,
            letterSpacing: 6,
          }}
        >
          ── 6600万年前 ──
        </div>
      </div>
    </AbsoluteFill>
  );
};
