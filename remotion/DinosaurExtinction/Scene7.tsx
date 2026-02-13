import { loadFont } from "@remotion/google-fonts/NotoSansJP";
import type React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { AnimatedCounter, ProgressBar, WordByWord } from "./AnimatedText";

const { fontFamily } = loadFont();

/** Scene 7: 大量絶滅の統計 */
export const ExtinctionScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Background
  const bgOpacity = interpolate(frame, [0, 60], [0, 0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Snow/ash particles falling
  const ashParticles = Array.from({ length: 50 }, (_, i) => {
    const seed = i * 61.3;
    const baseX = (seed * 9.7) % 1920;
    const speed = 0.3 + (i % 6) * 0.15;
    const wobble = Math.sin(frame * 0.02 + seed) * 50;
    const y = ((frame * speed + seed * 2) % 1300) - 100;
    const opacity = interpolate(y, [-100, 50, 1000, 1200], [0, 0.4, 0.4, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const size = 2 + (i % 4) * 2;
    return { x: baseX + wobble, y, size, opacity, key: i };
  });

  // Extinction stats
  const stats = [
    { label: "全生物種", pct: 0.75, color: "#ff4444", startFrame: 240 },
    { label: "陸上の大型動物", pct: 0.9, color: "#ff2222", startFrame: 360 },
    { label: "海洋生物", pct: 0.8, color: "#cc4466", startFrame: 480 },
    { label: "植物種", pct: 0.57, color: "#aa5544", startFrame: 600 },
  ];

  // 絶滅した主な生物グループ
  const extinctGroups = [
    "非鳥類型恐竜",
    "翼竜",
    "モササウルス類",
    "アンモナイト",
    "首長竜",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#08080f" }}>
      {/* Background image */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile("dinosaur/scene3.png")}
          style={{
            width: "110%",
            height: "110%",
            objectFit: "cover",
            opacity: bgOpacity,
            filter: "grayscale(80%) contrast(120%)",
          }}
        />
      </AbsoluteFill>

      {/* Ash particles */}
      {ashParticles.map((p) => (
        <div
          key={p.key}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: `rgba(180,180,200,${p.opacity})`,
          }}
        />
      ))}

      {/* Content */}
      <AbsoluteFill
        style={{
          padding: "80px 100px",
          display: "flex",
          flexDirection: "row",
        }}
      >
        {/* Left column */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ marginBottom: 50 }}>
            <WordByWord
              text="大量絶滅"
              startFrame={10}
              fontSize={64}
              color="#ff4444"
              fontWeight={900}
              textAlign="left"
            />
          </div>

          {/* Big number */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 15,
              marginBottom: 50,
            }}
          >
            <AnimatedCounter
              from={0}
              to={75}
              startFrame={100}
              duration={90}
              suffix="%"
              fontSize={140}
              color="#ff4444"
              fontWeight={900}
            />
            <span
              style={{
                fontFamily,
                fontSize: 40,
                color: "#aaa",
                fontWeight: 500,
                opacity: interpolate(frame, [150, 180], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              の種が絶滅
            </span>
          </div>

          {/* Progress bars */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 25,
            }}
          >
            {stats.map((stat) => {
              const barProgress = interpolate(
                frame,
                [stat.startFrame, stat.startFrame + 60],
                [0, stat.pct],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              const opacity = interpolate(
                frame,
                [stat.startFrame - 10, stat.startFrame + 10],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              return (
                <div key={stat.label} style={{ opacity }}>
                  <ProgressBar
                    progress={barProgress}
                    color={stat.color}
                    height={20}
                    width={650}
                    label={`${stat.label}  ${Math.round(barProgress * 100)}%`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: extinct groups */}
        <div
          style={{
            width: 450,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 60,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 28,
              color: "#888",
              fontWeight: 600,
              marginBottom: 30,
              opacity: interpolate(frame, [700, 730], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            絶滅した主な生物群
          </div>
          {extinctGroups.map((group, i) => {
            const start = 750 + i * 40;
            const opacity = interpolate(frame, [start, start + 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const x = interpolate(frame, [start, start + 30], [30, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={group}
                style={{
                  fontFamily,
                  fontSize: 32,
                  color: "#ddd",
                  fontWeight: 600,
                  opacity,
                  transform: `translateX(${x}px)`,
                  padding: "12px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  gap: 15,
                }}
              >
                <span style={{ color: "#ff4444" }}>✕</span>
                {group}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
