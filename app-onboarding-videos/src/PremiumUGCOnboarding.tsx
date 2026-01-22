import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  useVideoConfig,
  Series,
} from "remotion";
import { PhoneMockup } from "./components/PhoneMockup";
import { GhostHand } from "./components/GhostHand";

/**
 * Screen 1: Client Setup Form
 * Clean UI with typing animation
 */
const ClientSetupScreen: React.FC<{
  buttonPress: boolean;
  typingProgress: number;
}> = ({ buttonPress, typingProgress }) => {
  const buttonScale = buttonPress ? 0.92 : 1;
  const clientName = "Acme Corp";
  const visibleChars = Math.floor(typingProgress * clientName.length);
  const displayName = clientName.slice(0, visibleChars) + (typingProgress < 1 ? "|" : "");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        padding: 60,
        color: "#FFFFFF",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
        transform: "scale(1.0)",
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div style={{ fontSize: 112, fontWeight: "600", color: "#FFE600" }}>New Client</div>
        <div style={{ fontSize: 36, color: "#888" }}>Step 1 of 3</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div>
          <label style={{ display: "block", fontSize: 40, color: "#888", marginBottom: 10 }}>
            Client Name
          </label>
          <div
            style={{
              background: "#1a1a1a",
              border: `1px solid ${typingProgress > 0 ? "#FFE600" : "#333"}`,
              borderRadius: 10,
              padding: "16px 20px",
              fontSize: 40,
            }}
          >
            {displayName}
          </div>
        </div>

        <div>
          <label style={{ display: "block", fontSize: 40, color: "#888", marginBottom: 10 }}>
            Industry
          </label>
          <div
            style={{
              background: "#1a1a1a",
              border: "1px solid #333",
              borderRadius: 10,
              padding: "16px 20px",
              fontSize: 40,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ color: "#ccc" }}>E-commerce</span>
            <span style={{ color: "#888" }}>▼</span>
          </div>
        </div>

        <div>
          <label style={{ display: "block", fontSize: 40, color: "#888", marginBottom: 10 }}>
            Notes
          </label>
          <div
            style={{
              background: "#1a1a1a",
              border: "1px solid #333",
              borderRadius: 10,
              padding: "16px 20px",
              fontSize: 40,
              color: "#888",
              minHeight: 100,
            }}
          >
            Add notes...
          </div>
        </div>
      </div>

      <div style={{ marginTop: "auto" }}>
        <div
          style={{
            background: "#FFE600",
            color: "#000000",
            borderRadius: 14,
            padding: "20px",
            textAlign: "center",
            fontSize: 40,
            fontWeight: "600",
            transform: `scale(${buttonScale})`,
          }}
        >
          Save Client
        </div>
      </div>
    </div>
  );
};

/**
 * Screen 2: Character Selection Grid
 * Uses R2 images for avatars, hand moves up to select
 */
const AddCharacterScreen: React.FC<{
  buttonPress: boolean;
  selectionProgress: number;
  selectedId: number;
}> = ({ buttonPress, selectionProgress, selectedId }) => {
  // Use actual R2 images for avatars
  const avatars = [
    { id: 1, image: "https://gnn.fy.studio/2108-0.jpg" },
    { id: 2, image: "https://gnn.fy.studio/2108-1.jpg" },
    { id: 3, image: "https://gnn.fy.studio/2108-2.jpg" },
    { id: 4, image: "https://gnn.fy.studio/2108-3.jpg" },
    { id: 5, image: "https://gnn.fy.studio/2108-4.jpg" },
    { id: 6, image: "https://gnn.fy.studio/2108-5.jpg" },
    { id: 7, image: "https://gnn.fy.studio/2108-6.jpg" },
    { id: 8, image: "https://gnn.fy.studio/2108-7.jpg" },
  ];

  // Calculate tap position based on grid layout
  // Grid: 4 columns, padding: 60, gap: 20
  // Each cell is roughly 22% wide (100% / 4 - gaps)
  const getTapPosition = (characterId: number) => {
    const col = ((characterId - 1) % 4); // 0-3 (left to right)
    const row = Math.floor((characterId - 1) / 4); // 0-1 (top to bottom)

    // Grid area: starts at y: ~15% (after header), ends at y: ~95%
    // Horizontal: left padding (60px) + col * (cell width + gap)
    // Approximate percentages based on visual layout
    const x = 12 + (col * 24); // Column positions: 12, 36, 60, 84
    const y = 22 + (row * 25); // Row positions: 22, 47, 72, 97

    return { x, y };
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        padding: 60,
        color: "#FFFFFF",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
        transform: "scale(1.0)",
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div style={{ fontSize: 112, fontWeight: "600", color: "#FFE600" }}>Add Character</div>
        <div style={{ fontSize: 36, color: "#888" }}>Step 2 of 3</div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
          marginBottom: 24,
        }}
      >
        {avatars.map((avatar) => (
          <div key={avatar.id} style={{ position: "relative" }}>
            <img
              src={avatar.image}
              alt={`Character ${avatar.id}`}
              style={{
                width: "100%",
                height: "100%",
                aspectRatio: 1,
                borderRadius: 14,
                objectFit: "cover",
                border: selectedId === avatar.id ? "4px solid #FFE600" : "2px solid #333",
                transform: selectedId === avatar.id ? "scale(1.08)" : "scale(1.0)",
                transition: "all 0.3s ease",
              }}
            />
            {selectedId === avatar.id && (
              <div
                style={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  width: 24,
                  height: 24,
                  background: "#FFE600",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 32,
                  fontWeight: "bold",
                  color: "#000",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
                }}
              >
                ✓
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Screen 3: Generate Video with Progress
 */
const GenerateVideoScreen: React.FC<{
  buttonPress: boolean;
  generateProgress: number;
}> = ({ buttonPress, generateProgress }) => {
  const buttonScale = buttonPress ? 0.92 : 1;
  const progressPercent = Math.floor(generateProgress * 100);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        padding: 60,
        color: "#FFFFFF",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
        transform: "scale(1.0)",
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div style={{ fontSize: 112, fontWeight: "600", color: "#FFE600" }}>Generate Video</div>
        <div style={{ fontSize: 36, color: "#888" }}>Step 3 of 3</div>
      </div>

      <div
        style={{
          flex: 1,
          background: "#1a1a1a",
          border: "2px dashed #333",
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 24,
        }}
      >
        {generateProgress < 1 ? (
          <div style={{ textAlign: "center", color: "#888" }}>
            <div style={{ fontSize: 112, marginBottom: 20 }}>🎬</div>
            <div style={{ fontSize: 18 }}>Generating...</div>
          </div>
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ fontSize: 56 }}>✨</div>
          </div>
        )}
      </div>

      <div style={{ marginBottom: 20 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 40,
            color: "#888",
            marginBottom: 8,
          }}
        >
          <span>Progress</span>
          <span>{progressPercent}%</span>
        </div>
        <div
          style={{
            width: "100%",
            height: 10,
            background: "#1a1a1a",
            borderRadius: 5,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${generateProgress * 100}%`,
              height: "100%",
              background: `linear-gradient(90deg, #FFE600 0%, #ff9500 100%)`,
              borderRadius: 5,
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          marginBottom: 24,
        }}
      >
        <div style={{ fontSize: 40, color: generateProgress > 0.33 ? "#FFE600" : "#333", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 6 }}>{generateProgress > 0.33 ? "✓" : "1"}</div>
          Script
        </div>
        <div style={{ fontSize: 40, color: generateProgress > 0.66 ? "#FFE600" : "#333", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 6 }}>{generateProgress > 0.66 ? "✓" : "2"}</div>
          Render
        </div>
        <div style={{ fontSize: 40, color: generateProgress > 0.95 ? "#FFE600" : "#333", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 6 }}>{generateProgress > 0.95 ? "✓" : "3"}</div>
          Export
        </div>
      </div>

      <div style={{ marginTop: "auto" }}>
        <div
          style={{
            background: generateProgress >= 1 ? "#00c853" : "#FFE600",
            color: "#000000",
            borderRadius: 14,
            padding: "20px",
            textAlign: "center",
            fontSize: 40,
            fontWeight: "600",
            transform: `scale(${buttonScale})`,
          }}
        >
          {generateProgress >= 1 ? "Download Video" : "Generate Video"}
        </div>
      </div>
    </div>
  );
};

/**
 * Premium UGC App Onboarding - 3 Clean Screens Only
 * No text overlays, just phone mockup + UI + Ghost Hand
 */
export const PremiumUGCOnboarding: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3 screens, 5 seconds each (150 frames @ 30fps) - extended for longer taps
  const screenDuration = 150;
  const totalDuration = 450;

  // Calculate which screen and progress
  const screenIndex = Math.floor(frame / screenDuration);
  const screenFrame = frame % screenDuration;
  const screenProgress = screenFrame / screenDuration;

  // State for each screen
  let currentScreen: "client" | "character" | "generate" = "client";
  let typingProgress = 0;
  let selectionProgress = 0;
  let generateProgress = 0;
  let selectedId = 0;
  let showHand = false;
  let buttonPress = false;
  let buttonX = 50;
  let buttonY = 85;
  let handOpacity = 1;

  if (screenIndex === 0) {
    // Screen 1: Client Setup
    currentScreen = "client";
    typingProgress = interpolate(screenProgress, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });

    // Ghost Hand appears at 60%, presses at 80%, exits at 95% (slower, smoother)
    showHand = screenProgress >= 0.6 && screenProgress < 0.95;
    buttonPress = screenProgress >= 0.8 && screenProgress < 0.86; // Extended tap: 0.8-0.86 (9 frames)
    buttonX = 50;
    buttonY = 85;

    // Fade in/out
    handOpacity = interpolate(
      screenProgress,
      [0.6, 0.7, 0.85, 0.95],
      [0, 1, 1, 0],
      { extrapolateRight: "clamp" }
    );
  } else if (screenIndex === 1) {
    // Screen 2: Add Character - Human-like tap sequence: 1st → 3rd → (hesitate) → 5th
    currentScreen = "character";

    // Calculate tap positions dynamically based on grid layout
    const getTapPosition = (characterId: number) => {
      const col = ((characterId - 1) % 4); // 0-3 (left to right)
      const row = Math.floor((characterId - 1) / 4); // 0-1 (top to bottom)
      const x = 12 + (col * 24); // Column positions: 12, 36, 60, 84
      const y = 22 + (row * 25); // Row positions: 22, 47, 72, 97
      return { x, y };
    };

    const char1 = getTapPosition(1); // { x: 12, y: 22 }
    const char3 = getTapPosition(3); // { x: 60, y: 22 }
    const char5 = getTapPosition(5); // { x: 12, y: 47 }

    // Phase-based timeline (120 frames = 4 seconds)
    const p = screenProgress;

    // Update selectedId based on phase
    if (p < 0.18) {
      selectedId = 0;
    } else if (p < 0.43) {
      selectedId = 1;
    } else if (p < 0.78) {
      selectedId = 3;
    } else {
      selectedId = 5;
    }

    // Hand position animation with smooth interpolation
    if (p < 0.25) {
      // Phase 1: Enter and move to character 1 (slower)
      const moveProgress = interpolate(p, [0, 0.25], [0, 1], { extrapolateRight: "clamp" });
      buttonX = interpolate(moveProgress, [0, 1], [50, char1.x], { extrapolateRight: "clamp" });
      buttonY = interpolate(moveProgress, [0, 1], [85, char1.y], { extrapolateRight: "clamp" });
      buttonPress = false;
      showHand = true;
    } else if (p < 0.35) {
      // Phase 2: Tap character 1 (longer tap)
      buttonX = char1.x;
      buttonY = char1.y;
      buttonPress = p >= 0.28 && p < 0.35; // Extended tap: 10 frames
      showHand = true;
    } else if (p < 0.55) {
      // Phase 3: Move to character 3 (slower)
      const moveProgress = interpolate(p, [0.35, 0.55], [0, 1], { extrapolateRight: "clamp" });
      buttonX = interpolate(moveProgress, [0, 1], [char1.x, char3.x], { extrapolateRight: "clamp" });
      buttonY = interpolate(moveProgress, [0, 1], [char1.y, char3.y], { extrapolateRight: "clamp" });
      buttonPress = false;
      showHand = true;
    } else if (p < 0.65) {
      // Phase 4: Tap character 3 (longer tap)
      buttonX = char3.x;
      buttonY = char3.y;
      buttonPress = p >= 0.58 && p < 0.65; // Extended tap: 10 frames
      showHand = true;
    } else if (p < 0.75) {
      // Phase 5: Hesitate/pause
      buttonX = char3.x;
      buttonY = char3.y;
      buttonPress = false;
      showHand = true;
    } else if (p < 0.90) {
      // Phase 6: Move to character 5 (slower)
      const moveProgress = interpolate(p, [0.75, 0.90], [0, 1], { extrapolateRight: "clamp" });
      buttonX = interpolate(moveProgress, [0, 1], [char3.x, char5.x], { extrapolateRight: "clamp" });
      buttonY = interpolate(moveProgress, [0, 1], [char3.y, char5.y], { extrapolateRight: "clamp" });
      buttonPress = false;
      showHand = true;
    } else if (p < 0.95) {
      // Phase 7: Tap character 5 (longer tap)
      buttonX = char5.x;
      buttonY = char5.y;
      buttonPress = p >= 0.90 && p < 0.97; // Extended tap: 10 frames
      showHand = true;
    } else {
      // Phase 8: Exit
      showHand = false;
    }

    // Fade in/out for character screen (slower to match movements)
    handOpacity = interpolate(
      p,
      [0, 0.15, 0.90, 0.95],
      [0, 1, 1, 0],
      { extrapolateRight: "clamp" }
    );
  } else {
    // Screen 3: Generate Video
    currentScreen = "generate";
    generateProgress = interpolate(screenProgress, [0.15, 0.85], [0, 1], { extrapolateRight: "clamp" });

    // Ghost Hand taps Generate at 8-22%, then Download at 90-99% (extended taps)
    showHand = (screenProgress >= 0.08 && screenProgress < 0.22) || (screenProgress >= 0.9 && screenProgress < 0.99);
    buttonPress = (screenProgress >= 0.15 && screenProgress < 0.22) || (screenProgress >= 0.93 && screenProgress < 0.99); // Extended taps: 10 frames each
    buttonX = 50;
    buttonY = 85;

    // Fade in/out for generate screen
    handOpacity = interpolate(
      screenProgress,
      [0.08, 0.15, 0.9, 0.98],
      [0, 1, 1, 0],
      { extrapolateRight: "clamp" }
    );
  }

  return (
    <AbsoluteFill
      style={{
        background: "#000000",
      }}
    >
      <PhoneMockup>
        {currentScreen === "client" && (
          <ClientSetupScreen buttonPress={buttonPress} typingProgress={typingProgress} />
        )}
        {currentScreen === "character" && (
          <AddCharacterScreen buttonPress={buttonPress} selectionProgress={selectionProgress} selectedId={selectedId} />
        )}
        {currentScreen === "generate" && (
          <GenerateVideoScreen buttonPress={buttonPress} generateProgress={generateProgress} />
        )}

        {/* Ghost Hand for button taps */}
        {showHand && <GhostHand targetPosition={{ x: buttonX, y: buttonY }} press={buttonPress} progress={0.5} opacity={handOpacity} />}
      </PhoneMockup>

      {/* Studio gradient overlay - bottom 1/3 fade */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "33%",
          background: "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
          pointerEvents: "none",
          zIndex: 40,
        }}
      />

      {/* Vignette overlay - edges fade to black (over hand) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at center, transparent 40%, rgba(0,0,0,1) 100%)",
          pointerEvents: "none",
          zIndex: 55,
        }}
      />
    </AbsoluteFill>
  );
};
