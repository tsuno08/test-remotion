import { loadFont } from "@remotion/google-fonts/NotoSansJP";
import type React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { InfoCard } from "./AnimatedText";

const { fontFamily } = loadFont();

/** Scene 3: 不吉な前兆 - デカン高原火山活動 */
export const VolcanoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pulsating red glow
  const glowIntensity = 0.3 + Math.sin(frame * 0.08) * 0.15;

  // Background slow zoom
  const bgScale = interpolate(frame, [0, 1110], [1.0, 1.15], {
    extrapolateRight: "clamp",
  });

  // Header
  const headerProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 20 },
  });

  // Smoke particles
  const smokeParticles = Array.from({ length: 25 }, (_, i) => {
    const seed = i * 97.3;
    const baseX = 300 + ((seed * 3.7) % 1320);
    const baseY = 800 - ((seed * 2.3) % 400);
    const speed = 0.5 + (i % 4) * 0.3;
    const wobble = Math.sin(frame * 0.03 + seed) * 30;
    const y = baseY - frame * speed;
    const opacity = interpolate(y, [-100, 100, 600, 800], [0, 0.3, 0.3, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const size = 15 + (i % 6) * 10;
    return { x: baseX + wobble, y, size, opacity, key: i };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0800" }}>
      {/* Background image */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile("dinosaur/scene6.png")}
          style={{
            width: "110%",
            height: "110%",
            objectFit: "cover",
            transform: `scale(${bgScale})`,
            opacity: 0.7,
          }}
        />
      </AbsoluteFill>

      {/* Red glow overlay */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 80%, rgba(255,60,0,${glowIntensity}) 0%, transparent 70%)`,
        }}
      />

      {/* Smoke particles */}
      {smokeParticles.map((p) => (
        <div
          key={p.key}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: `rgba(80,60,40,${p.opacity})`,
            filter: `blur(${p.size / 3}px)`,
          }}
        />
      ))}

      {/* Content */}
      <AbsoluteFill style={{ padding: "80px 120px" }}>
        <div
          style={{
            fontFamily,
            fontSize: 52,
            fontWeight: 900,
            color: "#ff8844",
            opacity: headerProgress,
            transform: `translateX(${interpolate(headerProgress, [0, 1], [-50, 0])}px)`,
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 80,
          }}
        >
          <div
            style={{
              width: 6,
              height: 50,
              backgroundColor: "#ff4400",
              borderRadius: 3,
            }}
          />
          忍び寄る危機
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 30,
            position: "absolute",
            bottom: 120,
            left: 120,
            right: 120,
          }}
        >
          <InfoCard
            title="デカン高原の大噴火"
            body="インド亜大陸で数十万年にわたる大規模火山活動が発生。大量の二酸化炭素と硫酸エアロゾルが大気中に放出された。"
            startFrame={180}
            direction="left"
            accentColor="#ff6622"
          />
          <InfoCard
            title="環境の不安定化"
            body="火山ガスによる酸性雨、気温変動、海洋酸性化が進行。生態系は隕石衝突の前から既にストレスを受けていた。"
            startFrame={450}
            direction="right"
            accentColor="#ff8844"
          />
          <InfoCard
            title="しかし決定打は別にあった"
            body="火山活動だけでは大量絶滅は起きなかった。真の原因は、宇宙からやってくる巨大な岩の塊だった…"
            startFrame={720}
            direction="left"
            accentColor="#ffaa66"
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
