import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Series,
  spring,
  useSpring,
} from "remotion";
import { PhoneMockup } from "./components/PhoneMockup";
import { GhostHand } from "./components/GhostHand";
import { CinematicBackground } from "./components/CinematicBackground";

// Breathing App Screen - Idle State with "Start Session" button
const BreathingIdleScreen: React.FC<{ buttonPress: boolean }> = ({ buttonPress }) => {
  const buttonScale = buttonPress ? 0.92 : 1; // Squish effect when pressed

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        padding: 40,
        color: "#FFFFFF",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 32, display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
          }}
        >
          💨
        </div>
        <span style={{ fontSize: 15, fontWeight: "500", color: "#8E8E93" }}>
          Breathing Exercise
        </span>
      </div>

      {/* Description */}
      <div style={{ marginBottom: 40, flex: 1 }}>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.5,
            color: "#8E8E93",
            textAlign: "center",
          }}
        >
          Start a breathing session to practice hyperventilation with breath holds.
        </p>
      </div>

      {/* Start Session Button */}
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: 100,
          padding: "18px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          transform: `scale(${buttonScale})`,
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
          transition: "transform 0.15s ease",
        }}
      >
        <span style={{ fontSize: 18, fontWeight: "600", color: "#000000" }}>
          ▶
        </span>
        <span style={{ fontSize: 17, fontWeight: "600", color: "#000000" }}>
          Start Session
        </span>
      </div>
    </div>
  );
};

// Breathing App Screen - During Exercise (with animated circle)
const BreathingExerciseScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animate breathing circle (4-7-8 rhythm: 4s in, 2s hold, 4s out)
  const breathCycle = (frame % (10 * fps)) / fps; // 10 second cycle
  let scale = 1;
  let breathText = "Inhale";

  if (breathCycle < 4) {
    // Inhale: 1-4 scale up
    scale = interpolate(breathCycle, [0, 4], [1, 2]);
    breathText = "Inhale...";
  } else if (breathCycle < 6) {
    // Hold: 4-6 stay expanded
    scale = 2;
    breathText = "Hold...";
  } else {
    // Exhale: 6-10 scale down
    scale = interpolate(breathCycle, [6, 10], [2, 1]);
    breathText = "Exhale...";
  }

  // Breath counter
  const breathCount = Math.floor((frame % (30 * fps)) / fps); // Every 30 frames (1 sec)

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        padding: 32,
        color: "#FFFFFF",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
      }}
    >
      {/* Round indicator */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 40,
          fontSize: 13,
          color: "#8E8E93",
        }}
      >
        Round 1/2
      </div>

      {/* Breathing Circle */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        {/* Animated Circle */}
        <div
          style={{
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            transform: `scale(${scale})`,
            boxShadow: "0 0 60px rgba(102, 126, 234, 0.6)",
          }}
        />

        {/* Breath Count */}
        <div
          style={{
            marginTop: 24,
            fontSize: 56,
            fontWeight: "bold",
            color: "#FFE600", // Electric yellow accent
          }}
        >
          {30 - breathCount}
        </div>
        <div
          style={{
            fontSize: 14,
            color: "#8E8E93",
            marginTop: 4,
          }}
        >
          breaths remaining
        </div>
      </div>

      {/* Instructions */}
      <div
        style={{
          fontSize: 15,
          textAlign: "center",
          color: "#8E8E93",
          lineHeight: 1.4,
          marginBottom: 20,
        }}
      >
        {breathText} • Keep HR under 75
      </div>

      {/* Tap for Breath Button */}
      <div
        style={{
          background: "linear-gradient(to right, rgba(255, 229, 59, 0.3), rgba(245, 158, 11, 0.3))",
          border: "1px solid rgba(255, 229, 59, 0.5)",
          borderRadius: 16,
          padding: "20px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 16, color: "#FFFFFF", fontWeight: "500" }}>💨 Tap for Breath</div>
      </div>
    </div>
  );
};

// Breathing App Screen - Complete State
const BreathingCompleteScreen: React.FC = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 40,
        color: "#FFFFFF",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
      }}
    >
      {/* Success Icon */}
      <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>

      {/* Success Message */}
      <h2
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 12,
          textAlign: "center",
        }}
      >
        Session Complete!
      </h2>

      <p
        style={{
          fontSize: 17,
          color: "#8E8E93",
          textAlign: "center",
          marginBottom: 32,
        }}
      >
        Great work breathing.
      </p>

      {/* Session Summary Card */}
      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 20,
          padding: 24,
          width: "100%",
          maxWidth: 300,
        }}
      >
        <div
          style={{
            fontSize: 13,
            color: "#8E8E93",
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          Session Summary
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 12,
            fontSize: 15,
          }}
        >
          <span style={{ color: "#8E8E93" }}>Avg Heart Rate</span>
          <span style={{ color: "#FFE600", fontWeight: "600" }}>68 bpm</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 15,
          }}
        >
          <span style={{ color: "#8E8E93" }}>O2 Drop</span>
          <span style={{ color: "#10b981", fontWeight: "600" }}>98% → 92%</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 15,
          }}
        >
          <span style={{ color: "#8E8E93" }}>Rounds</span>
          <span style={{ color: "#FFFFFF", fontWeight: "600" }}>2</span>
        </div>
      </div>

      {/* New Session Button */}
      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 100,
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 24,
        }}
      >
        <span style={{ fontSize: 17, fontWeight: "500" }}>🔄</span>
        <span style={{ fontSize: 17, fontWeight: "500" }}>New Session</span>
      </div>
    </div>
  );
};

// Screen 1: Problem Agitation
const ProblemScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const scale = interpolate(frame, [0, 60], [0.9, 1]);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      <CinematicBackground color="#667eea" speed={0.3} />

      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          textAlign: "center",
          zIndex: 1,
          maxWidth: 600,
        }}
      >
        <h1
          style={{
            fontSize: 90,
            fontWeight: "bold",
            marginBottom: 30,
            textShadow: "0 4px 30px rgba(0,0,0,0.5)",
          }}
        >
          Feeling overwhelmed?
        </h1>
        <p
          style={{
            fontSize: 42,
            lineHeight: 1.5,
            color: "rgba(255,255,255,0.9)",
            textAlign: "center",
          }}
        >
          Stress affects 70% of people daily.
          <br />
          Anxiety doesn't have to control your life.
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Screen 2: Solution - Ghost Hand demonstrates starting breathing exercise
const SolutionScreen: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // Timeline: 0-180 frames (6 seconds)
  // 0-60: Hand approaches button
  // 60-90: Hand hovers
  // 90-108: Hand presses button
  // 108-126: Button reacts (app loads breathing screen)
  // 126-180: Show breathing exercise with hand still present

  const phaseProgress = frame / 180;

  // Calculate hand position (bottom-right corner for "Start Session" button)
  const buttonX = 70; // 70% from left
  const buttonY = 80; // 80% from top

  const showHand = phaseProgress < 0.7; // Hand visible until 70%
  const showBreathing = phaseProgress >= 0.7; // Show breathing screen after 70%
  const buttonPress = phaseProgress >= 0.5 && phaseProgress < 0.6; // Press at 50-60%

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      <CinematicBackground color="#48bb78" speed={0.25} />

      <div
        style={{
          zIndex: 1,
          textAlign: "center",
          maxWidth: 600,
        }}
      >
        <h2
          style={{
            fontSize: 80,
            fontWeight: "bold",
            marginBottom: 40,
            textShadow: "0 4px 30px rgba(0,0,0,0.5)",
          }}
        >
          Breathe through it
        </h2>

        {/* Phone Mockup with App */}
        <PhoneMockup>
          {showBreathing ? (
            <BreathingExerciseScreen />
          ) : (
            <BreathingIdleScreen buttonPress={buttonPress} />
          )}
        </PhoneMockup>

        {/* Ghost Hand */}
        {showHand && (
          <GhostHand
            targetPosition={{ x: buttonX, y: buttonY }}
            press={buttonPress}
            progress={phaseProgress}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};

// Screen 3: Social Proof
const SocialProofScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const scale = interpolate(frame, [0, 60], [0.9, 1]);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      <CinematicBackground color="#48bb78" speed={0.2} />

      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          textAlign: "center",
          zIndex: 1,
        }}
      >
        <h2
          style={{
            fontSize: 80,
            fontWeight: "bold",
            marginBottom: 30,
            textShadow: "0 4px 30px rgba(0,0,0,0.5)",
          }}
        >
          Join 50,000+ people
        </h2>

        <div
          style={{
            fontSize: 56,
            marginBottom: 24,
            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
          }}
        >
          ⭐⭐⭐⭐⭐{" "}
          <span style={{ fontSize: 35, marginLeft: 12, color: "#FFE600" }}>4.9</span>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
            padding: "24px 32px",
            borderRadius: 16,
            marginBottom: 30,
            maxWidth: 480,
          }}
        >
          <p
            style={{
              fontSize: 42,
              fontStyle: "italic",
              fontWeight: "500",
              lineHeight: 1.4,
              textAlign: "center",
            }}
          >
            "Finally, something that actually works"
          </p>
          <p
            style={{
              fontSize: 35,
              color: "rgba(255,255,255,0.8)",
              marginTop: 12,
            }}
          >
            - Sarah M.
          </p>
        </div>

        <p
          style={{
            fontSize: 40,
            color: "#10b981",
            fontWeight: "500",
          }}
        >
          Reduce anxiety in 5 min/day
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Screen 4: App Preview - Ghost Hand demonstrates complete flow
const AppPreviewScreen: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // Timeline: 0-240 frames (8 seconds)
  // Show breathing exercise first, then transition to complete screen

  const showBreathing = frame < 140; // First 4.6 seconds
  const showComplete = frame >= 140; // Last 3.4 seconds

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      <CinematicBackground color="#667eea" speed={0.3} />

      <div
        style={{
          zIndex: 1,
          textAlign: "center",
          maxWidth: 600,
        }}
      >
        <h2
          style={{
            fontSize: 72,
            fontWeight: "bold",
            marginBottom: 40,
            textShadow: "0 4px 30px rgba(0,0,0,0.5)",
          }}
        >
          Real Breathing Exercises
        </h2>

        {/* Phone Mockup showing app flow */}
        <PhoneMockup>
          {showBreathing ? <BreathingExerciseScreen /> : <BreathingCompleteScreen />}
        </PhoneMockup>

        <div
          style={{
            marginTop: 32,
            fontSize: 36,
            color: "#FFFFFF",
            textAlign: "left",
            lineHeight: 2,
            maxWidth: 480,
          }}
        >
          <div>✓ Guided hyperventilation exercises</div>
          <div>✓ Breath hold tracking with O₂ monitor</div>
          <div>✓ Heart rate monitoring</div>
          <div>✓ Session history & progress</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Screen 5: Call to Action - Ghost Hand demonstrates subscription
const CTAScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const pulse = interpolate(frame, [0, 120, 240], [1, 1.05, 1]);

  const { fps } = useVideoConfig();

  // Timeline: 0-180 frames (6 seconds)
  // 0-90: Show CTA text
  // 90-150: Ghost Hand approaches and presses "Get Started" button
  // 150-180: Success state

  const phaseProgress = frame / 180;

  // Button position (center screen, lower third)
  const buttonX = 50;
  const buttonY = 75;

  const showHand = phaseProgress >= 0.5 && phaseProgress < 0.83; // Hand appears at 50-83%
  const buttonPress = phaseProgress >= 0.65 && phaseProgress < 0.75; // Press at 65-75%
  const showSuccess = phaseProgress >= 0.83; // Success after 83%

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      <CinematicBackground color="#764ba2" speed={0.2} />

      <div
        style={{
          opacity,
          zIndex: 1,
          textAlign: "center",
          maxWidth: 600,
        }}
      >
        <h2
          style={{
            fontSize: 85,
            fontWeight: "bold",
            marginBottom: 50,
            textShadow: "0 4px 30px rgba(0,0,0,0.5)",
          }}
        >
          Start your free trial
        </h2>

        {/* Features */}
        <div
          style={{
            fontSize: 40,
            lineHeight: 2.5,
            marginBottom: 60,
            color: "rgba(255,255,255,0.95)",
          }}
        >
          <div>✓ 7 days free</div>
          <div>✓ Cancel anytime</div>
          <div>✓ No commitment</div>
        </div>

        {/* CTA Button with Hand */}
        {!showSuccess && (
          <div style={{ position: "relative", display: "inline-block" }}>
            <div
              style={{
                background: "#48bb78",
                padding: "18px 48px",
                borderRadius: 16,
                fontSize: 52,
                fontWeight: "bold",
                transform: `scale(${pulse})`,
                boxShadow: "0 10px 40px rgba(72, 187, 120, 0.5)",
                transition: "transform 0.2s ease",
              }}
            >
              GET STARTED
            </div>

            {/* Ghost Hand */}
            {showHand && (
              <GhostHand
                targetPosition={{ x: buttonX, y: buttonY }}
                press={buttonPress}
                progress={phaseProgress}
              />
            )}
          </div>
        )}

        {/* Success State */}
        {showSuccess && (
          <div style={{ marginTop: 40 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
            <p
              style={{
                fontSize: 32,
                color: "#48bb78",
                fontWeight: "600",
              }}
            >
              Trial Activated!
            </p>
          </div>
        )}

        <p
          style={{
            fontSize: 36,
            marginTop: 50,
            opacity: 0.9,
          }}
        >
          Most popular: $4.99/mo
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Main composition with premium Ghost Hand aesthetic
export const PremiumBreathingOnboarding = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={180}>
        {/* 6 seconds: Problem */}
        <ProblemScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        {/* 6 seconds: Solution with Ghost Hand interaction */}
        <SolutionScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        {/* 6 seconds: Social Proof */}
        <SocialProofScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={240}>
        {/* 8 seconds: App Preview */}
        <AppPreviewScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        {/* 6 seconds: CTA with Ghost Hand */}
        <CTAScreen />
      </Series.Sequence>
    </Series>
  );
};
