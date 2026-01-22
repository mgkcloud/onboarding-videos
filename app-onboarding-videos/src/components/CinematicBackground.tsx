import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

interface CinematicBackgroundProps {
  color?: string;
  speed?: number;
}

/**
 * Cinematic animated mesh gradient background
 * Creates ambient glow effects with slow rotation
 */
export const CinematicBackground: React.FC<CinematicBackgroundProps> = ({
  color = "#8B008B", // Deep magenta default
  speed = 0.2 // Slow rotation
}) => {
  const frame = useCurrentFrame();

  // Animate gradient rotation
  const rotation = interpolate(frame, [0, 360], [0, 360], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `
          radial-gradient(
            circle at ${50 + Math.cos(rotation * speed * Math.PI / 180) * 30}%
              ${50 + Math.sin(rotation * speed * Math.PI / 180) * 30}%,
            ${color} 0%,
            transparent 70%
          ),
          radial-gradient(
            circle at ${50 + Math.cos((rotation + 180) * speed * Math.PI / 180) * 40}%
              ${50 + Math.sin((rotation + 180) * speed * Math.PI / 180) * 40}%
              ,
            ${color}33 0%,
            transparent 50%
          )
        `,
        filter: "blur(60px)",
        opacity: 0.6,
      }}
    />
  );
};
