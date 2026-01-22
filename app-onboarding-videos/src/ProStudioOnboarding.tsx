import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Series,
} from "remotion";
import { PhoneMockup } from "./components/PhoneMockup";
import { CinematicBackground } from "./components/CinematicBackground";

// ============================================================================
// VISUAL DNA - PRO STUDIO AESTHETIC
// ============================================================================
// Canvas: #111111 (deep premium charcoal, not pure black)
// Motion: Bezier(0.2, 0.8, 0.2, 1.0) - fast start, smooth brake
// Isolation: 2.5D layered feel with drop shadows
// ============================================================================

/**
 * Slide 1: Smart Composition (Crop & Frame)
 * Concept: Precision and Control
 * Animation: Tilted image → rotates to 0° → zooms to face (Rule of Thirds)
 */
const SmartCompositionSlide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const loopDuration = 5 * fps; // 5 seconds

  // Calculate loop progress (0-1, resets every 5 seconds)
  const progress = (frame % loopDuration) / loopDuration;

  // Animation phases
  // 0-0.4: Hold tilted state
  // 0.4-0.7: Rotate and zoom (Bezier easing)
  // 0.7-1.0: Hold perfect state, then fade

  const rotation = interpolate(
    progress,
    [0, 0.4, 0.7],
    [15, 15, 0], // 15° tilted → 0° straight
    {
      extrapolateRight: "clamp",
      easing: (t) => {
        // Bezier(0.2, 0.8, 0.2, 1.0)
        const p1 = 0.2;
        const p2 = 0.8;
        const p3 = 0.2;
        const p4 = 1.0;

        const cubic = (t) => {
          const u = 1 - t;
          return (
            3 * u * u * t * p1 +
            3 * u * t * t * p3 +
            t * t * t
          );
        };

        return cubic(t);
      },
    }
  );

  const scale = interpolate(
    progress,
    [0, 0.4, 0.7],
    [1.0, 1.0, 1.3], // Zoom in to frame face
    {
      extrapolateRight: "clamp",
      easing: (t) => {
        // Bezier(0.2, 0.8, 0.2, 1.0)
        const p1 = 0.2;
        const p2 = 0.8;
        const p3 = 0.2;
        const p4 = 1.0;

        const cubic = (t) => {
          const u = 1 - t;
          return (
            3 * u * u * t * p1 +
            3 * u * t * t * p3 +
            t * t * t
          );
        };

        return cubic(t);
      },
    }
  );

  const brightness = interpolate(
    progress,
    [0.6, 0.7, 1.0],
    [0.8, 1.0, 1.0], // Brighten when "selected"
    {
      extrapolateRight: "clamp",
    }
  );

  const opacity = interpolate(
    progress,
    [0.9, 1.0],
    [1.0, 0.0], // Fade out at end
    {
      extrapolateLeft: "clamp",
    }
  );

  // Fade in at start
  const fadeIn = interpolate(
    progress,
    [0, 0.1],
    [0, 1],
    {
      extrapolateRight: "clamp",
    }
  );

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#111111", // Deep premium charcoal
        opacity: fadeIn * opacity,
      }}
    >
      {/* Photo Container */}
      <div
        style={{
          width: "70%",
          aspectRatio: "3/4",
          borderRadius: 8,
          overflow: "hidden",
          boxShadow: `
            0 20px 60px rgba(0, 0, 0, 0.8),
            0 0 1px rgba(255, 255, 255, 0.1)
          `,
          transform: `rotate(${rotation}deg) scale(${scale})`,
          filter: `brightness(${brightness})`,
          transition: "all 0.5s ease-out",
        }}
      >
        {/* Placeholder for fashion photo */}
        {/* TODO: Replace with actual fashion portrait */}
        <div
          style={{
            width: "100%",
            height: "100%",
            background: `
              linear-gradient(135deg, #667eea 0%, #764ba2 100%)
            `,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              color: "rgba(255, 255, 255, 0.3)",
              fontSize: 24,
              fontWeight: "600",
            }}
          >
            Fashion Portrait
          </div>
        </div>

        {/* Grid overlay when "snapped" */}
        {progress >= 0.7 && progress < 0.9 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              border: "2px solid rgba(255, 255, 255, 0.3)",
              pointerEvents: "none",
            }}
          />
        )}
      </div>

      {/* Rule of Thirds grid overlay */}
      {progress >= 0.65 && progress < 0.9 && (
        <div
          style={{
            position: "absolute",
            width: "70%",
            aspectRatio: "3/4",
            border: "1px dashed rgba(255, 255, 255, 0.2)",
            transform: `rotate(${rotation}deg) scale(${scale})`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "33.33%",
              top: 0,
              bottom: 0,
              width: 1,
              background: "rgba(255, 255, 255, 0.15)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "66.66%",
              top: 0,
              bottom: 0,
              width: 1,
              background: "rgba(255, 255, 255, 0.15)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "33.33%",
              left: 0,
              right: 0,
              height: 1,
              background: "rgba(255, 255, 255, 0.15)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "66.66%",
              left: 0,
              right: 0,
              height: 1,
              background: "rgba(255, 255, 255, 0.15)",
            }}
          />
        </div>
      )}
    </div>
  );
};

/**
 * Slide 2: Magic Isolation (Cutout & Context)
 * Concept: Versatility and Speed
 * Animation: Full photo → ripple → background vanishes → new gradient flows in
 */
const MagicIsolationSlide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const loopDuration = 5 * fps;

  const progress = (frame % loopDuration) / loopDuration;

  // Animation phases
  // 0-0.2: Full photo visible
  // 0.2-0.25: Ripple effect (instant cutout)
  // 0.25-0.6: New gradient flows in from bottom
  // 0.6-1.0: Subject pops with drop shadow

  const rippleScale = interpolate(
    progress,
    [0.2, 0.25],
    [0, 2],
    {
      extrapolateRight: "clamp",
    }
  );

  const showCutout = progress >= 0.25;

  const gradientY = interpolate(
    progress,
    [0.25, 0.6],
    [100, 0], // Slides in from bottom
    {
      extrapolateRight: "clamp",
    }
  );

  const subjectScale = interpolate(
    progress,
    [0.6, 0.7],
    [1.0, 1.05], // Pop effect
    {
      extrapolateRight: "clamp",
    }
  );

  const subjectShadow = interpolate(
    progress,
    [0.6, 0.8],
    [0, 30], // Drop shadow grows
    {
      extrapolateRight: "clamp",
    }
  );

  const opacity = interpolate(
    progress,
    [0.9, 1.0],
    [1.0, 0.0],
    {
      extrapolateLeft: "clamp",
    }
  );

  const fadeIn = interpolate(
    progress,
    [0, 0.1],
    [0, 1],
    {
      extrapolateRight: "clamp",
    }
  );

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#111111",
        opacity: fadeIn * opacity,
      }}
    >
      {/* Photo Container */}
      <div
        style={{
          position: "relative",
          width: "70%",
          aspectRatio: "3/4",
        }}
      >
        {/* Background (before cutout) */}
        {!showCutout && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "#2a2a2a", // Busy street placeholder
              borderRadius: 8,
              zIndex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                color: "rgba(255, 255, 255, 0.3)",
              }}
            >
              Busy Street Background
            </div>
          </div>
        )}

        {/* New gradient background (flows in) */}
        {showCutout && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `
                linear-gradient(180deg, #4c1d95 0%, #db2777 50%, #06b6d4 100%)
              `,
              borderRadius: 8,
              transform: `translateY(${gradientY}%)`,
              zIndex: 2,
            }}
          />
        )}

        {/* Subject */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 3,
            transform: `scale(${subjectScale})`,
            filter: `drop-shadow(0px ${subjectShadow}px ${subjectShadow * 2}px rgba(0, 0, 0, 0.5))`,
          }}
        >
          {/* Placeholder for subject cutout */}
          <div
            style={{
              width: "60%",
              height: "80%",
              background: `
                linear-gradient(135deg, #f093fb 0%, #f5576c 100%)
              `,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(255, 255, 255, 0.9)",
              fontSize: 20,
              fontWeight: "600",
            }}
          >
            Subject Cutout
          </div>
        </div>

        {/* Ripple effect */}
        {progress >= 0.2 && progress < 0.3 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 8,
              border: "3px solid rgba(255, 255, 255, 0.5)",
              transform: `scale(${rippleScale})`,
              opacity: 1 - rippleScale / 2,
              zIndex: 10,
            }}
          />
        )}
      </div>
    </div>
  );
};

/**
 * Slide 3: Alchemical Creation (Generative Fill)
 * Concept: Creativity from Nothing
 * Animation: Blinking cursor → swirling mist → coalesces into photo → shimmer
 */
const AlchemicalCreationSlide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const loopDuration = 6 * fps; // 6 seconds for this one

  const progress = (frame % loopDuration) / loopDuration;

  // Animation phases
  // 0-0.17: Blinking cursor in void
  // 0.17-0.25: Digital mist/particles swirl in
  // 0.25-0.6: Mist coalesces into image
  // 0.6-1.0: Image sharpens + shimmer effect

  const cursorVisible = Math.floor(frame / 30) % 2 === 0 && progress < 0.17;

  const mistOpacity = interpolate(
    progress,
    [0.17, 0.25, 0.5],
    [0, 1, 0], // Swirls in, then fades as image forms
    {
      extrapolateRight: "clamp",
    }
  );

  const imageOpacity = interpolate(
    progress,
    [0.25, 0.6],
    [0, 1], // Image forms from mist
    {
      extrapolateRight: "clamp",
    }
  );

  const imageBlur = interpolate(
    progress,
    [0.25, 0.6],
    [20, 0], // Starts blurry, sharpens
    {
      extrapolateRight: "clamp",
    }
  );

  const shimmerX = interpolate(
    progress,
    [0.7, 0.9],
    [-100, 200], // Shimmer sweeps across
    {
      extrapolateRight: "clamp",
    }
  );

  const opacity = interpolate(
    progress,
    [0.9, 1.0],
    [1.0, 0.0],
    {
      extrapolateLeft: "clamp",
    }
  );

  const fadeIn = interpolate(
    progress,
    [0, 0.1],
    [0, 1],
    {
      extrapolateRight: "clamp",
    }
  );

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#111111",
        opacity: fadeIn * opacity,
      }}
    >
      {/* Glowing Frame */}
      <div
        style={{
          position: "relative",
          width: "70%",
          aspectRatio: "16/9",
          border: "2px solid rgba(255, 255, 255, 0.2)",
          borderRadius: 8,
          boxShadow: `
            0 0 30px rgba(255, 255, 255, 0.1),
            inset 0 0 30px rgba(255, 255, 255, 0.05)
          `,
          overflow: "hidden",
        }}
      >
        {/* Blinking Cursor (void phase) */}
        {progress < 0.17 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: 3,
              height: 30,
              background: cursorVisible
                ? "rgba(255, 255, 255, 0.8)"
                : "rgba(255, 255, 255, 0.2)",
              zIndex: 10,
            }}
          />
        )}

        {/* Swirling Mist */}
        {progress >= 0.17 && progress < 0.5 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: mistOpacity,
              background: `
                radial-gradient(
                  circle at 50% 50%,
                  rgba(139, 92, 246, 0.8) 0%,
                  rgba(236, 72, 153, 0.6) 25%,
                  rgba(6, 182, 212, 0.4) 50%,
                  transparent 70%
                )
              `,
              animation: "swirl 2s ease-in-out infinite",
              filter: "blur(20px)",
            }}
          />
        )}

        {/* Resulting Image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: imageOpacity,
            filter: `blur(${imageBlur}px)`,
          }}
        >
          {/* Placeholder for final image */}
          <div
            style={{
              width: "100%",
              height: "100%",
              background: `
                linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #ef4444 100%)
              `,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(255, 255, 255, 0.9)",
              fontSize: 20,
              fontWeight: "600",
            }}
          >
            Woman on Pier at Sunset
          </div>
        </div>

        {/* Shimmer Effect */}
        {progress >= 0.7 && progress < 0.9 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `
                linear-gradient(
                  90deg,
                  transparent 0%,
                  rgba(255, 255, 255, 0.3) 50%,
                  transparent 100%
                )
              `,
              transform: `translateX(${shimmerX}%)`,
              pointerEvents: "none",
            }}
          />
        )}
      </div>
    </div>
  );
};

/**
 * Ambient Backdrop (Behind Phone)
 * Mesh Gradient / Aurora Borealis effect
 */
const AmbientBackdrop: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `
          radial-gradient(
            ellipse at 20% 30%,
            rgba(76, 29, 149, 0.4) 0%,
            transparent 50%
          ),
          radial-gradient(
            ellipse at 80% 70%,
            rgba(219, 39, 119, 0.3) 0%,
            transparent 50%
          ),
          radial-gradient(
            ellipse at 50% 50%,
            rgba(6, 182, 212, 0.2) 0%,
            transparent 50%
          )
        `,
        filter: "blur(150px)",
        animation: "ambientShift 10s ease-in-out infinite alternate",
      }}
    />
  );
};

/**
 * Main Composition: Pro Studio Onboarding
 * 3-part looped videos with ambient backdrop behind phone
 */
export const ProStudioOnboarding: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "#000000",
      }}
    >
      {/* Ambient Backdrop (Behind Phone) */}
      <AmbientBackdrop />

      <PhoneMockup>
        <Series>
          <Series.Sequence durationInFrames={150}><SmartCompositionSlide /></Series.Sequence>
          <Series.Sequence durationInFrames={150}><MagicIsolationSlide /></Series.Sequence>
          <Series.Sequence durationInFrames={180}><AlchemicalCreationSlide /></Series.Sequence>
        </Series>
      </PhoneMockup>
    </AbsoluteFill>
  );
};
