import { loadFont } from "@remotion/google-fonts/NotoSansJP";
import type React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";

const { fontFamily } = loadFont();

/** Scene 5: 衝突の瞬間 */
export const ImpactScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Initial white flash
  const flashOpacity = interpolate(frame, [0, 8, 40], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Screen shake (intense at start, dampening over time)
  const shakeMagnitude = interpolate(frame, [0, 180], [20, 0], {
    extrapolateRight: "clamp",
  });
  const shakeX =
    random(`sx-${Math.floor(frame / 2)}`) * shakeMagnitude - shakeMagnitude / 2;
  const shakeY =
    random(`sy-${Math.floor(frame / 2)}`) * shakeMagnitude - shakeMagnitude / 2;

  // Background zoom
  const bgScale = interpolate(frame, [0, 60, 960], [1.3, 1.1, 1.0], {
    extrapolateRight: "clamp",
  });

  // Red overlay pulsing
  const redPulse = Math.sin(frame * 0.06) * 0.1 + 0.2;

  // Debris particles
  const debris = Array.from({ length: 50 }, (_, i) => {
    const angle = (i / 50) * Math.PI * 2;
    const speed = 1.5 + (i % 5) * 0.8;
    const dist = frame * speed;
    const x = 960 + Math.cos(angle) * dist;
    const y = 540 + Math.sin(angle) * dist;
    const opacity = interpolate(dist, [0, 200, 800], [0.8, 0.4, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const size = 3 + (i % 5) * 2;
    return { x, y, opacity, size, key: i };
  });

  // Text timings
  const text1Opacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const text2Opacity = interpolate(frame, [200, 230], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const text2Scale = interpolate(frame, [200, 240], [0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Info boxes
  const infoStart = [380, 550, 720];
  const infoTexts = [
    "衝突時のクレーター直径: 180km",
    "津波の高さ: 最大300m",
    "衝突音は地球の裏側まで届いた",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Main impact image */}
      <AbsoluteFill
        style={{
          overflow: "hidden",
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <Img
          src={staticFile("dinosaur/scene2.png")}
          style={{
            width: "110%",
            height: "110%",
            objectFit: "cover",
            transform: `scale(${bgScale})`,
            marginLeft: "-5%",
            marginTop: "-5%",
          }}
        />
      </AbsoluteFill>

      {/* Red pulsating overlay */}
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(180,0,0,${redPulse})`,
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      />

      {/* Debris particles radiating outward */}
      {frame > 5 &&
        debris.map((d) => (
          <div
            key={d.key}
            style={{
              position: "absolute",
              left: d.x,
              top: d.y,
              width: d.size,
              height: d.size,
              borderRadius: "50%",
              backgroundColor: `rgba(255,180,50,${d.opacity})`,
              boxShadow: `0 0 ${d.size * 2}px rgba(255,100,0,${d.opacity})`,
            }}
          />
        ))}

      {/* White flash */}
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(255,255,255,${flashOpacity})`,
        }}
      />

      {/* Text content */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `translate(${shakeX * 0.5}px, ${shakeY * 0.5}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 100,
              fontWeight: 900,
              color: "#ff3300",
              opacity: text1Opacity,
              textShadow:
                "0 0 40px rgba(255,0,0,0.8), 0 0 80px rgba(255,50,0,0.5)",
              textAlign: "center",
            }}
          >
            衝突
          </div>
          <div
            style={{
              fontFamily,
              fontSize: 44,
              fontWeight: 700,
              color: "#ffcc88",
              opacity: text2Opacity,
              transform: `scale(${text2Scale})`,
              textShadow: "0 0 20px rgba(255,100,0,0.6)",
              textAlign: "center",
            }}
          >
            地球の歴史が変わった瞬間
          </div>
        </div>
      </AbsoluteFill>

      {/* Bottom info boxes */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          padding: "0 120px 100px",
        }}
      >
        <div style={{ display: "flex", gap: 30 }}>
          {infoTexts.map((text, i) => {
            const start = infoStart[i];
            const opacity = interpolate(frame, [start, start + 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const y = interpolate(frame, [start, start + 30], [30, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={text}
                style={{
                  flex: 1,
                  padding: "20px 24px",
                  background: "rgba(0,0,0,0.7)",
                  borderRadius: 12,
                  borderTop: "3px solid #ff4400",
                  opacity,
                  transform: `translateY(${y}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily,
                    fontSize: 22,
                    color: "#eee",
                    fontWeight: 600,
                    textAlign: "center",
                  }}
                >
                  {text}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
