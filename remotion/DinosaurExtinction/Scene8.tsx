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
import { InfoCard, WordByWord } from "./AnimatedText";

const { fontFamily } = loadFont();

/** Scene 8: 生存者と遺産 */
export const LegacyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase control: survivors (0-600), legacy (600-1275)
  const phase = frame < 600 ? 1 : 2;

  // Background crossfade between mammals and birds
  const mammalOpacity =
    phase === 1
      ? interpolate(frame, [0, 40], [0, 0.6], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [600, 700], [0.6, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const birdOpacity =
    phase === 2
      ? interpolate(frame, [600, 700], [0, 0.7], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Subtle background movement
  const bgScale1 = interpolate(frame, [0, 600], [1.0, 1.1], {
    extrapolateRight: "clamp",
  });
  const bgScale2 = interpolate(frame, [600, 1275], [1.0, 1.1], {
    extrapolateRight: "clamp",
  });

  // Light rays (for phase 2)
  const rayOpacity =
    phase === 2
      ? interpolate(frame, [700, 800], [0, 0.15], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const rayAngle = interpolate(frame, [600, 1275], [0, 15], {
    extrapolateRight: "clamp",
  });

  // Survivors list
  const survivors = [
    { name: "小型哺乳類", reason: "地下に潜んで生き延びた", frame: 120 },
    {
      name: "鳥類（一部の恐竜の子孫）",
      reason: "小型で適応力が高かった",
      frame: 220,
    },
    { name: "ワニ類", reason: "水中で低代謝を維持", frame: 320 },
    { name: "昆虫・両生類", reason: "多様な環境に適応可能", frame: 420 },
  ];

  // Ending text
  const endTextOpacity = interpolate(frame, [1000, 1050], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const endTextScale = spring({
    frame: frame - 1000,
    fps,
    config: { damping: 15 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#060d15" }}>
      {/* Background: mammals */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile("dinosaur/scene8.png")}
          style={{
            width: "110%",
            height: "110%",
            objectFit: "cover",
            opacity: mammalOpacity,
            transform: `scale(${bgScale1})`,
          }}
        />
      </AbsoluteFill>

      {/* Background: birds */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile("dinosaur/scene4.png")}
          style={{
            width: "110%",
            height: "110%",
            objectFit: "cover",
            opacity: birdOpacity,
            transform: `scale(${bgScale2})`,
          }}
        />
      </AbsoluteFill>

      {/* Light rays for phase 2 */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(${130 + rayAngle}deg, rgba(255,220,150,${rayOpacity}) 0%, transparent 50%)`,
        }}
      />

      {/* Dark overlay */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)",
        }}
      />

      {/* Phase 1: Survivors content */}
      {phase === 1 && (
        <AbsoluteFill style={{ padding: "80px 100px" }}>
          <div style={{ marginBottom: 50 }}>
            <WordByWord
              text="生き残ったもの"
              startFrame={10}
              fontSize={56}
              color="#44ddaa"
              fontWeight={900}
              textAlign="left"
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 25,
              maxWidth: 800,
            }}
          >
            {survivors.map((s, i) => {
              const opacity = interpolate(
                frame,
                [s.frame, s.frame + 30],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              const x = interpolate(frame, [s.frame, s.frame + 30], [-40, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={s.name}
                  style={{
                    opacity,
                    transform: `translateX(${x}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    padding: "20px 28px",
                    background: "rgba(0,0,0,0.5)",
                    backdropFilter: "blur(8px)",
                    borderRadius: 14,
                    borderLeft: "4px solid #44ddaa",
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      backgroundColor: "rgba(68,221,170,0.2)",
                      border: "2px solid #44ddaa",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontFamily,
                      fontSize: 20,
                      color: "#44ddaa",
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily,
                        fontSize: 28,
                        fontWeight: 700,
                        color: "white",
                      }}
                    >
                      {s.name}
                    </div>
                    <div
                      style={{
                        fontFamily,
                        fontSize: 20,
                        color: "#aaa",
                        marginTop: 4,
                      }}
                    >
                      {s.reason}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 2: Legacy content */}
      {phase === 2 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 30,
              maxWidth: 1000,
            }}
          >
            <WordByWord
              text="鳥は恐竜である"
              startFrame={620}
              fontSize={80}
              color="#88ddff"
              fontWeight={900}
            />

            <InfoCard
              title="進化の証拠"
              body="現代の約1万種の鳥類はすべて、白亜紀を生き延びた小型の獣脚類恐竜の子孫。羽毛、叉骨、中空の骨など、恐竜と鳥の共通点は数え切れない。"
              startFrame={750}
              direction="left"
              accentColor="#88ddff"
            />

            <InfoCard
              title="命のリレー"
              body="大量絶滅は終わりではなく、新たな始まりだった。哺乳類が空いたニッチに進出し、やがて人類が誕生する。恐竜の絶滅がなければ、私たちは存在しなかった。"
              startFrame={900}
              direction="right"
              accentColor="#44ddaa"
            />

            {/* Final message */}
            <div
              style={{
                fontFamily,
                fontSize: 50,
                fontWeight: 800,
                color: "#ffdd88",
                textAlign: "center",
                opacity: endTextOpacity,
                transform: `scale(${endTextScale})`,
                textShadow: "0 0 30px rgba(255,220,100,0.4)",
                marginTop: 40,
              }}
            >
              命は形を変えて、つながり続ける
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
