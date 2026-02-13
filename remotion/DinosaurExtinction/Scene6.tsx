import { loadFont } from "@remotion/google-fonts/NotoSansJP";
import type React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { WordByWord } from "./AnimatedText";

const { fontFamily } = loadFont();

/** Scene 6: 連鎖反応 - 火災・津波・酸性雨 */
export const ChainReactionScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Background pan
  const bgX = interpolate(frame, [0, 1380], [0, -8], {
    extrapolateRight: "clamp",
  });
  const bgScale = interpolate(frame, [0, 1380], [1.1, 1.2], {
    extrapolateRight: "clamp",
  });

  // Fire glow
  const fireGlow = 0.2 + Math.sin(frame * 0.1) * 0.1;

  // Embers floating up
  const embers = Array.from({ length: 35 }, (_, i) => {
    const seed = i * 53.7;
    const baseX = (seed * 11.1) % 1920;
    const baseY = 1100;
    const speed = 0.6 + (i % 5) * 0.3;
    const wobble = Math.sin(frame * 0.04 + seed) * 40;
    const y = baseY - ((frame * speed + seed * 0.5) % 1300);
    const opacity = interpolate(y, [-100, 100, 800, 1000], [0, 0.7, 0.7, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const size = 3 + (i % 4) * 2;
    return { x: baseX + wobble, y, size, opacity, key: i };
  });

  // Steps data
  const steps = [
    {
      frame: 60,
      icon: "🔥",
      title: "第1段階: 火球と山火事",
      desc: "衝突で舞い上がった岩石が大気圏に再突入。摩擦熱で赤熱化し、世界中の森林に火をつけた。",
    },
    {
      frame: 330,
      icon: "🌊",
      title: "第2段階: 巨大津波",
      desc: "高さ300mの津波が沿岸部を壊滅。海底の堆積物をかき混ぜ、海洋生態系にダメージを与えた。",
    },
    {
      frame: 600,
      icon: "☠️",
      title: "第3段階: 硫酸エアロゾル",
      desc: "衝突地点の石灰岩から硫酸エアロゾルが発生。酸性雨が降り注ぎ、植物や海洋生物を直撃した。",
    },
    {
      frame: 870,
      icon: "🌑",
      title: "第4段階: 衝突の冬",
      desc: "粉塵が成層圏を覆い、太陽光を数年間遮断。光合成が停止し、食物連鎖が根底から崩壊した。",
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0000" }}>
      {/* Background */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile("dinosaur/scene7.png")}
          style={{
            width: "120%",
            height: "120%",
            objectFit: "cover",
            transform: `scale(${bgScale}) translateX(${bgX}%)`,
            opacity: 0.5,
          }}
        />
      </AbsoluteFill>

      {/* Fire glow */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(to top, rgba(200,50,0,${fireGlow}) 0%, transparent 60%)`,
        }}
      />

      {/* Embers */}
      {embers.map((e) => (
        <div
          key={e.key}
          style={{
            position: "absolute",
            left: e.x,
            top: e.y,
            width: e.size,
            height: e.size,
            borderRadius: "50%",
            backgroundColor: `rgba(255,${120 + e.key * 3},30,${e.opacity})`,
            boxShadow: `0 0 ${e.size * 3}px rgba(255,100,0,${e.opacity * 0.6})`,
          }}
        />
      ))}

      {/* Dark overlay for readability */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)",
        }}
      />

      {/* Content */}
      <AbsoluteFill style={{ padding: "60px 100px" }}>
        <div style={{ marginBottom: 40 }}>
          <WordByWord
            text="破滅の連鎖反応"
            startFrame={10}
            fontSize={56}
            color="#ff6633"
            fontWeight={900}
            textAlign="left"
          />
        </div>

        {/* Steps timeline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 25,
            position: "relative",
          }}
        >
          {/* Vertical timeline line */}
          <div
            style={{
              position: "absolute",
              left: 24,
              top: 0,
              width: 3,
              height: interpolate(frame, [60, 1100], [0, 100], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              background: "linear-gradient(to bottom, #ff4400, #ff880066)",
              maxHeight: "100%",
            }}
          />

          {steps.map((step) => {
            const opacity = interpolate(
              frame,
              [step.frame, step.frame + 40],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const x = interpolate(
              frame,
              [step.frame, step.frame + 40],
              [-60, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            return (
              <div
                key={step.title}
                style={{
                  opacity,
                  transform: `translateX(${x}px)`,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 30,
                }}
              >
                {/* Timeline dot */}
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    background: "rgba(255,68,0,0.3)",
                    border: "2px solid #ff4400",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: 24,
                    flexShrink: 0,
                  }}
                >
                  {step.icon}
                </div>

                {/* Content */}
                <div
                  style={{
                    background: "rgba(0,0,0,0.6)",
                    backdropFilter: "blur(8px)",
                    borderRadius: 14,
                    padding: "24px 30px",
                    flex: 1,
                    maxWidth: 750,
                  }}
                >
                  <div
                    style={{
                      fontFamily,
                      fontSize: 30,
                      fontWeight: 800,
                      color: "#ff8855",
                      marginBottom: 8,
                    }}
                  >
                    {step.title}
                  </div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 22,
                      fontWeight: 400,
                      color: "#ccc",
                      lineHeight: 1.6,
                    }}
                  >
                    {step.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
