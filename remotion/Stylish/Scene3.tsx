import { loadFont } from "@remotion/google-fonts/Montserrat";
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";

const { fontFamily } = loadFont();

export const Scene3: React.FC = () => {
	const frame = useCurrentFrame();
	const { durationInFrames } = useVideoConfig();

	const opacity = interpolate(frame, [0, 30], [0, 1], {
		extrapolateRight: "clamp",
	});

	// Fade out at the end
	const fadeOut = interpolate(
		frame,
		[durationInFrames - 30, durationInFrames],
		[1, 0],
		{ extrapolateLeft: "clamp", extrapolateRight: "clamp" },
	);

	return (
		<AbsoluteFill
			style={{
				backgroundColor: "#000",
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<h1
				style={{
					fontFamily,
					fontSize: 120,
					background: "linear-gradient(to right, #ff00cc, #3333ff)",
					WebkitBackgroundClip: "text",
					WebkitTextFillColor: "transparent",
					opacity: opacity * fadeOut,
					fontWeight: 900,
					letterSpacing: "-5px",
				}}
			>
				REMOTION
			</h1>
			<p
				style={{
					fontFamily,
					color: "#888",
					marginTop: 20,
					fontSize: 24,
					opacity: opacity * fadeOut,
				}}
			>
				Make Videos Programmatically
			</p>
		</AbsoluteFill>
	);
};
