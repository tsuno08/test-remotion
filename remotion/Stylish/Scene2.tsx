import { loadFont } from "@remotion/google-fonts/Inter";
import {
	AbsoluteFill,
	Sequence,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";

const { fontFamily } = loadFont();

const Item: React.FC<{ text: string; index: number }> = ({ text, index }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Stagger the entrance based on index
	const delay = index * 10;
	const activeFrame = frame - delay;

	const opacity = spring({
		frame: activeFrame,
		fps,
		config: { damping: 200 },
		durationInFrames: 30,
		from: 0,
		to: 1,
	});

	const translateY = spring({
		frame: activeFrame,
		fps,
		config: { damping: 200 },
		from: 50,
		to: 0,
	});

	return (
		<div
			style={{
				fontFamily,
				fontSize: 60,
				color: "#fff",
				opacity,
				transform: `translateY(${translateY}px)`,
				marginBottom: 20,
				fontWeight: 600,
			}}
		>
			• {text}
		</div>
	);
};

export const Scene2: React.FC = () => {
	return (
		<AbsoluteFill
			style={{
				backgroundColor: "#1a1a1a", // Slightly lighter dark
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					alignItems: "flex-start",
				}}
			>
				<Sequence from={0} layout="none">
					<Item text="Programmatic" index={0} />
				</Sequence>
				<Sequence from={15} layout="none">
					<Item text="Reusuable Components" index={1} />
				</Sequence>
				<Sequence from={30} layout="none">
					<Item text="Fast Rendering" index={2} />
				</Sequence>
			</div>
		</AbsoluteFill>
	);
};
