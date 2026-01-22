import { AbsoluteFill } from "remotion";

interface PhoneMockupProps {
  children: React.ReactNode;
}

/**
 * Clean Portrait Container (No Frame)
 * Features:
 * - Transparent background for video overlays
 * - Centered content (vertical + horizontal)
 * - Portrait aspect ratio (9:16) suitable for tablets/phones
 * - Zoomed elements for visibility
 */
export const PhoneMockup: React.FC<PhoneMockupProps> = ({ children }) => {
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
      }}
    >
      {/* Portrait Container - No Frame */}
      <div
        style={{
          position: "relative",
          width: "80%",
          maxWidth: 900,
          aspectRatio: "9/16",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
