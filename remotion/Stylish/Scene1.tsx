import { loadFont } from "@remotion/google-fonts/Inter";
import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";

const { fontFamily } = loadFont();

export const Scene1: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const opacity = interpolate(frame, [0, 30], [0, 1], {
		extrapolateRight: "clamp",
	});
	const scale = spring({ frame, fps, config: { damping: 200 } });

	return (
		<AbsoluteFill
			style={{
				backgroundColor: "#111",
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<h1
				style={{
					fontFamily,
					color: "white",
					fontSize: 100,
					fontWeight: 800,
					opacity,
					transform: `scale(${scale})`,
					textAlign: "center",
					margin: 0,
				}}
			>
				CREATE
				<br />
				<span style={{ color: "#00ccff" }}>VIDEOS</span>
				<br />
				IN REACT
			</h1>
		</AbsoluteFill>
	);
};
