import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { TitleScene } from "./Scene1";
import { MesozoicScene } from "./Scene2";
import { VolcanoScene } from "./Scene3";
import { AsteroidScene } from "./Scene4";
import { ImpactScene } from "./Scene5";
import { ChainReactionScene } from "./Scene6";
import { ExtinctionScene } from "./Scene7";
import { LegacyScene } from "./Scene8";

export const DinosaurExtinction: React.FC = () => {
  return (
    <TransitionSeries>
      {/* Scene 1: オープニングタイトル (22s) */}
      <TransitionSeries.Sequence durationInFrames={660}>
        <TitleScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 45 })}
      />

      {/* Scene 2: 中生代の解説 (45s) */}
      <TransitionSeries.Sequence durationInFrames={1350}>
        <MesozoicScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 45 })}
      />

      {/* Scene 3: 不吉な前兆・火山活動 (37s) */}
      <TransitionSeries.Sequence durationInFrames={1110}>
        <VolcanoScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-top-left" })}
        timing={linearTiming({ durationInFrames: 45 })}
      />

      {/* Scene 4: 小惑星の接近 (32s) */}
      <TransitionSeries.Sequence durationInFrames={960}>
        <AsteroidScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      {/* Scene 5: 衝突の瞬間 (32s) */}
      <TransitionSeries.Sequence durationInFrames={960}>
        <ImpactScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 45 })}
      />

      {/* Scene 6: 連鎖反応 (46s) */}
      <TransitionSeries.Sequence durationInFrames={1380}>
        <ChainReactionScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 60 })}
      />

      {/* Scene 7: 大量絶滅の統計 (40s) */}
      <TransitionSeries.Sequence durationInFrames={1200}>
        <ExtinctionScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 60 })}
      />

      {/* Scene 8: 生存者と遺産 (42.5s) */}
      <TransitionSeries.Sequence durationInFrames={1275}>
        <LegacyScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
