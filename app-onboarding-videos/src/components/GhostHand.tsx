import { useCurrentFrame, interpolate, spring, AbsoluteFill, useVideoConfig } from "remotion";
import frame1 from "../assets/images/1.png";
import frame2 from "../assets/images/2.png";
import frame3 from "../assets/images/3.png";
import frame4 from "../assets/images/4.png";
import frame5 from "../assets/images/5.png";
import frame6 from "../assets/images/6.png";
import frame7 from "../assets/images/7.png";

interface GhostHandProps {
  targetPosition?: { x: number; y: number };
  press?: boolean; // Whether hand is in "press" state
  progress?: number; // 0-1 timeline progress
  opacity?: number; // For fade in/out
}

/**
 * Ghost Hand component - 7-frame animation sequence
 * Frame sequence:
 * 1: Hand enters scene
 * 2: Moves toward first tap
 * 3: Default/movement frame (hover, hesitate, moving)
 * 4: On tap (pressed)
 * 5: On release
 * 6: Moves to next tap
 * 7: Before next movement (hesitate)
 * Loop: 4→5→6→7→3→4 for subsequent taps
 *
 * Animation is slow and lazy - spends most time on frame 3
 */
export const GhostHand: React.FC<GhostHandProps> = ({
  targetPosition = { x: 50, y: 80 },
  press = false,
  progress = 0,
  opacity = 1,
}) => {
  const { fps } = useVideoConfig();

  // Determine which frame to show based on press state
  let currentFrame = frame3; // Default to frame 3

  if (press) {
    // Frame 4: On tap
    currentFrame = frame4;
  } else {
    // Original faster animation
    const frameProgress = progress * 20;
    const frameIndex = Math.floor(frameProgress) % 7;

    switch (frameIndex) {
      case 0:
        currentFrame = frame1; // Enter scene
        break;
      case 1:
        currentFrame = frame2; // Move toward tap
        break;
      case 2:
        currentFrame = frame3; // Default frame
        break;
      case 3:
        currentFrame = frame3; // Stay on frame 3
        break;
      case 4:
        currentFrame = frame6; // Move to next
        break;
      case 5:
        currentFrame = frame7; // Hesitate
        break;
      case 6:
        currentFrame = frame5; // Release
        break;
    }
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 50,
        opacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: `${targetPosition.x}%`,
          top: `${targetPosition.y}%`,
          transform: `translate(25%, 0%) rotate(-40deg)`,
          transformOrigin: "bottom left",
          filter: "drop-shadow(0px 15px 20px rgba(0, 0, 0, 0.4))",
          overflow: "hidden",
        }}
      >
        <img
          src={currentFrame}
          alt="Ghost Hand animation"
          style={{
            width: 1500,
            height: 1500,
            objectFit: "contain",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
