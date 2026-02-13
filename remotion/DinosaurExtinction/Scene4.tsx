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

/** Scene 4: 小惑星の接近 */
export const AsteroidScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Asteroid zoom: starts far, gets closer
  const asteroidScale = interpolate(frame, [0, 900], [0.8, 1.6], {
    extrapolateRight: "clamp",
  });
  const asteroidX = interpolate(frame, [0, 900], [10, -5], {
    extrapolateRight: "clamp",
  });

  // Stars twinkling
  const stars = Array.from({ length: 60 }, (_, i) => {
    const seed = i * 73.1;
    const x = (seed * 11.3) % 1920;
    const y = (seed * 7.7) % 1080;
    const size = 1 + (i % 3);
    const twinkle = 0.3 + Math.sin(frame * 0.1 + seed) * 0.3;
    return { x, y, size, opacity: twinkle, key: i };
  });

  // Fact cards timing
  const factStartFrames = [120, 300, 500, 700];
  const facts = [
    { label: "直径", value: "約10〜15km" },
    { label: "速度", value: "秒速20km（時速72,000km）" },
    { label: "衝突地点", value: "現在のメキシコ・ユカタン半島" },
    { label: "衝突エネルギー", value: "広島型原爆の10億倍以上" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#000005" }}>
      {/* Stars */}
      {stars.map((s) => (
        <div
          key={s.key}
          style={{
            position: "absolute",
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            backgroundColor: `rgba(200,220,255,${s.opacity})`,
          }}
        />
      ))}

      {/* Asteroid image with zoom */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile("dinosaur/scene5.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${asteroidScale}) translateX(${asteroidX}%)`,
          }}
        />
      </AbsoluteFill>

      {/* Dark gradient for text readability */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
        }}
      />

      {/* Content */}
      <AbsoluteFill style={{ padding: "80px 100px" }}>
        {/* Title */}
        <div style={{ marginBottom: 60 }}>
          <WordByWord
            text="チクシュルーブ小惑星"
            startFrame={30}
            fontSize={64}
            color="#ff8855"
            fontWeight={900}
            textAlign="left"
          />
        </div>

        {/* Fact list */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 35,
            maxWidth: 700,
          }}
        >
          {facts.map((fact, i) => {
            const start = factStartFrames[i];
            const factOpacity = interpolate(
              frame,
              [start, start + 30],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const factX = interpolate(frame, [start, start + 30], [-40, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={fact.label}
                style={{
                  opacity: factOpacity,
                  transform: `translateX(${factX}px)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: "#ff6633",
                    boxShadow: "0 0 10px #ff663388",
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 26,
                      color: "#999",
                      fontWeight: 500,
                    }}
                  >
                    {fact.label}
                  </div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 38,
                      color: "white",
                      fontWeight: 700,
                    }}
                  >
                    {fact.value}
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
