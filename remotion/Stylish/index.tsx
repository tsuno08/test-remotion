import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Scene1 } from "./Scene1";
import { Scene2 } from "./Scene2";
import { Scene3 } from "./Scene3";

export const StylishComposition: React.FC = () => {
	return (
		<TransitionSeries>
			<TransitionSeries.Sequence durationInFrames={90}>
				<Scene1 />
			</TransitionSeries.Sequence>

			<TransitionSeries.Transition
				presentation={slide({ direction: "from-right" })}
				timing={linearTiming({ durationInFrames: 30 })}
			/>

			<TransitionSeries.Sequence durationInFrames={120}>
				<Scene2 />
			</TransitionSeries.Sequence>

			<TransitionSeries.Transition
				presentation={fade()}
				timing={linearTiming({ durationInFrames: 30 })}
			/>

			<TransitionSeries.Sequence durationInFrames={90}>
				<Scene3 />
			</TransitionSeries.Sequence>
		</TransitionSeries>
	);
};
