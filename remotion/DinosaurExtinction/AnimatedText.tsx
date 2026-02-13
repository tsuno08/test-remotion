import { loadFont } from "@remotion/google-fonts/NotoSansJP";
import type React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const { fontFamily } = loadFont();

/** テキストを1文字ずつフェードインさせるコンポーネント */
export const WordByWord: React.FC<{
  text: string;
  startFrame?: number;
  fontSize?: number;
  color?: string;
  fontWeight?: number;
  letterSpacing?: number;
  textShadow?: string;
  textAlign?: React.CSSProperties["textAlign"];
}> = ({
  text,
  startFrame = 0,
  fontSize = 60,
  color = "white",
  fontWeight = 700,
  letterSpacing = 0,
  textShadow = "0 4px 12px rgba(0,0,0,0.7)",
  textAlign = "center",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = text.split("");

  return (
    <div
      style={{
        fontFamily,
        fontSize,
        fontWeight,
        color,
        letterSpacing,
        textShadow,
        textAlign,
        lineHeight: 1.4,
      }}
    >
      {chars.map((char, i) => {
        const delay = startFrame + i * 2;
        const opacity = interpolate(frame, [delay, delay + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const y = interpolate(frame, [delay, delay + 8], [15, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <span
            key={`${char}-${i}`}
            style={{
              display: "inline-block",
              opacity,
              transform: `translateY(${y}px)`,
              whiteSpace: char === " " ? "pre" : undefined,
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
};

/** 数字をカウントアップするコンポーネント */
export const AnimatedCounter: React.FC<{
  from: number;
  to: number;
  startFrame?: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  fontSize?: number;
  color?: string;
  fontWeight?: number;
}> = ({
  from,
  to,
  startFrame = 0,
  duration = 60,
  suffix = "",
  prefix = "",
  fontSize = 80,
  color = "#ffcc00",
  fontWeight = 900,
}) => {
  const frame = useCurrentFrame();
  const value = Math.round(
    interpolate(frame, [startFrame, startFrame + duration], [from, to], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <span
      style={{
        fontFamily,
        fontSize,
        fontWeight,
        color,
        textShadow: `0 0 20px ${color}66`,
      }}
    >
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
};

/** 情報カードコンポーネント（スライドイン） */
export const InfoCard: React.FC<{
  title: string;
  body: string;
  startFrame?: number;
  direction?: "left" | "right";
  accentColor?: string;
}> = ({
  title,
  body,
  startFrame = 0,
  direction = "left",
  accentColor = "#00ccff",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideProgress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const xFrom = direction === "left" ? -600 : 600;
  const x = interpolate(slideProgress, [0, 1], [xFrom, 0]);
  const opacity = interpolate(slideProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        transform: `translateX(${x}px)`,
        opacity,
        background: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(10px)",
        borderRadius: 16,
        padding: "30px 40px",
        borderLeft: `4px solid ${accentColor}`,
        maxWidth: 700,
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize: 32,
          fontWeight: 800,
          color: accentColor,
          marginBottom: 12,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily,
          fontSize: 24,
          fontWeight: 400,
          color: "#ddd",
          lineHeight: 1.6,
        }}
      >
        {body}
      </div>
    </div>
  );
};

/** フェードイン＆上にスライドするテキスト */
export const FadeSlideText: React.FC<{
  text: string;
  startFrame?: number;
  fontSize?: number;
  color?: string;
  fontWeight?: number;
  textShadow?: string;
}> = ({
  text,
  startFrame = 0,
  fontSize = 48,
  color = "white",
  fontWeight = 600,
  textShadow = "0 2px 6px rgba(0,0,0,0.5)",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  return (
    <div
      style={{
        fontFamily,
        fontSize,
        fontWeight,
        color,
        textShadow,
        textAlign: "center",
        opacity: interpolate(progress, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(progress, [0, 1], [40, 0])}px)`,
      }}
    >
      {text}
    </div>
  );
};

/** 横に伸びるプログレスバー */
export const ProgressBar: React.FC<{
  progress: number;
  color?: string;
  height?: number;
  width?: number;
  label?: string;
}> = ({ progress, color = "#ff4444", height = 16, width = 600, label }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {label && (
        <span
          style={{
            fontFamily,
            fontSize: 22,
            color: "#ccc",
            fontWeight: 500,
          }}
        >
          {label}
        </span>
      )}
      <div
        style={{
          width,
          height,
          borderRadius: height / 2,
          background: "rgba(255,255,255,0.15)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${Math.min(progress * 100, 100)}%`,
            height: "100%",
            borderRadius: height / 2,
            background: `linear-gradient(90deg, ${color}, ${color}cc)`,
            boxShadow: `0 0 12px ${color}88`,
          }}
        />
      </div>
    </div>
  );
};
