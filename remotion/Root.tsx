import type React from "react";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { DinosaurExtinction } from "./DinosaurExtinction";
import { StylishComposition } from "./Stylish";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Stylish"
        component={StylishComposition}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="DinosaurExtinction"
        component={DinosaurExtinction}
        durationInFrames={8580}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
