import { loadFont } from "@remotion/google-fonts/NotoSansJP";
import type React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { InfoCard } from "./AnimatedText";

const { fontFamily } = loadFont();

const ERAS = [
  { name: "三畳紀", start: 252, end: 201, color: "#cc6633" },
  { name: "ジュラ紀", start: 201, end: 145, color: "#66aa44" },
  { name: "白亜紀", start: 145, end: 66, color: "#4488cc" },
];

/** Scene 2: 中生代 - 恐竜の時代の解説 */
export const MesozoicScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Background Ken Burns
  const bgScale = interpolate(frame, [0, 1350], [1.0, 1.25], {
    extrapolateRight: "clamp",
  });
  const bgX = interpolate(frame, [0, 1350], [0, -5], {
    extrapolateRight: "clamp",
  });

  // Timeline progress
  const timelineProgress = interpolate(frame, [60, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Section header
  const headerOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Background image with Ken Burns */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile("dinosaur/scene1.png")}
          style={{
            width: "110%",
            height: "110%",
            objectFit: "cover",
            transform: `scale(${bgScale}) translateX(${bgX}%)`,
            opacity: 0.35,
            filter: "blur(2px)",
          }}
        />
      </AbsoluteFill>

      {/* Dark overlay */}
      <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.4)" }} />

      {/* Content */}
      <AbsoluteFill
        style={{
          padding: "80px 120px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Section header */}
        <div
          style={{
            fontFamily,
            fontSize: 56,
            fontWeight: 900,
            color: "white",
            opacity: headerOpacity,
            marginBottom: 60,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 6,
              height: 50,
              backgroundColor: "#4488ff",
              borderRadius: 3,
            }}
          />
          中生代 ─ 恐竜の時代
        </div>

        {/* Animated timeline */}
        <div style={{ marginBottom: 50, position: "relative" }}>
          {/* Timeline bar */}
          <div
            style={{
              width: "100%",
              height: 8,
              backgroundColor: "rgba(255,255,255,0.1)",
              borderRadius: 4,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${timelineProgress * 100}%`,
                height: "100%",
                background: "linear-gradient(90deg, #cc6633, #66aa44, #4488cc)",
                borderRadius: 4,
              }}
            />
          </div>

          {/* Era labels */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 20,
            }}
          >
            {ERAS.map((era, i) => {
              const eraStart = 80 + i * 80;
              const eraOpacity = interpolate(
                frame,
                [eraStart, eraStart + 30],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              const eraY = interpolate(
                frame,
                [eraStart, eraStart + 30],
                [20, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              return (
                <div
                  key={era.name}
                  style={{
                    opacity: eraOpacity,
                    transform: `translateY(${eraY}px)`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      fontFamily,
                      fontSize: 30,
                      fontWeight: 700,
                      color: era.color,
                    }}
                  >
                    {era.name}
                  </div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 20,
                      color: "#888",
                    }}
                  >
                    {era.start}〜{era.end} 百万年前
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Info cards appearing in sequence */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 30,
            marginTop: 30,
          }}
        >
          <InfoCard
            title="1億6000万年の支配"
            body="恐竜は中生代を通じて地球を支配した。小型から超大型まで、あらゆる生態系に適応し繁栄した。"
            startFrame={350}
            direction="left"
            accentColor="#66aa44"
          />
          <InfoCard
            title="多様な進化"
            body="肉食のティラノサウルス、草食のトリケラトプス、翼竜のプテラノドン。彼らは地球のあらゆる大陸に分布していた。"
            startFrame={550}
            direction="right"
            accentColor="#4488cc"
          />
          <InfoCard
            title="白亜紀後期の繁栄"
            body="絶滅直前の白亜紀後期は恐竜の多様性がピークに達していた。温暖な気候と豊かな植生が彼らを支えていた。"
            startFrame={750}
            direction="left"
            accentColor="#cc8844"
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
