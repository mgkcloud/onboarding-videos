import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Series,
  spring,
  useSpring,
} from "remotion";

// Breathing Circle Animation Component
const BreathingCircle: React.FC<{ scale: number; color: string }> = ({ scale, color }) => {
  return (
    <div
      style={{
        width: 250,
        height: 250,
        borderRadius: "50%",
        background: color,
        transform: `scale(${scale})`,
        boxShadow: "0 20px 60px rgba(102, 126, 234, 0.4)",
        margin: "0 auto",
      }}
    />
  );
};

// Breathing UI Mockup - Shows actual app interface
const BreathingUI: React.FC<{ phase: 'idle' | 'breathing' | 'complete'; breathCount?: number }> = ({ phase, breathCount }) => {
  const frame = useCurrentFrame();

  if (phase === 'idle') {
    return (
      <div style={{
        background: 'rgba(17, 24, 39, 0.95)',
        borderRadius: 20,
        padding: 40,
        border: '1px solid rgba(255,255,255,0.1)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 30 }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{ color: 'white', fontSize: 18 }}>💨</span>
          </div>
          <span style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 14, fontWeight: 500 }}>
            Breathing Exercise
          </span>
        </div>

        {/* Content */}
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <p style={{ color: 'rgba(209, 213, 219, 1)', fontSize: 18, lineHeight: 1.5 }}>
            Start a breathing session to practice hyperventilation with breath holds.
          </p>
        </div>

        {/* Start Button */}
        <div style={{
          width: '100%',
          padding: '16px',
          borderRadius: 12,
          background: 'linear-gradient(to right, #06b6d4, #3b82f6)',
          color: 'white',
          fontSize: 18,
          fontWeight: 500,
          textAlign: 'center',
        }}>
          ▶ Start Session
        </div>
      </div>
    );
  }

  if (phase === 'breathing') {
    const scale = interpolate(
      frame % 180,
      [0, 60, 120],
      [1, 2, 1],
      { extrapolate: 'clamp' }
    );

    const remaining = 30 - (breathCount || 0);

    return (
      <div style={{
        background: 'rgba(17, 24, 39, 0.95)',
        borderRadius: 20,
        padding: 40,
        border: '1px solid rgba(251, 146, 60, 0.3)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{ color: 'white', fontSize: 18 }}>💨</span>
            </div>
            <span style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 14, fontWeight: 500 }}>
              Breathing Exercise
            </span>
          </div>
          <span style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 13 }}>
            Round 1/2
          </span>
        </div>

        {/* Instructions */}
        <p style={{ color: 'rgba(209, 213, 219, 1)', fontSize: 16, textAlign: 'center', marginBottom: 30 }}>
          Quick breaths in, slow breaths out. Tap for each breath ({breathCount || 0}/30). Keep HR under 75.
        </p>

        {/* Animated Breathing Circle */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 30 }}>
          <div style={{
            fontSize: 80,
            fontWeight: 'bold',
            color: '#fb923c',
            marginBottom: 10,
          }}>
            {remaining}
          </div>
          <span style={{ color: 'rgba(107, 114, 128, 1)', fontSize: 13 }}>
            breaths remaining
          </span>
        </div>

        {/* Breathing Circle Animation */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 30 }}>
          <BreathingCircle scale={scale} color="linear-gradient(135deg, #667eea, #764ba2)" />
        </div>

        {/* Tap Button */}
        <div style={{
          width: '100%',
          padding: '32px',
          borderRadius: 12,
          background: 'linear-gradient(to right, rgba(249, 115, 22, 0.3), rgba(245, 158, 11, 0.3))',
          border: '1px solid rgba(249, 115, 22, 0.5)',
          color: 'white',
          fontSize: 18,
          fontWeight: 500,
          textAlign: 'center',
        }}>
          💨 Tap for Breath
        </div>

        {/* Heart Rate Input */}
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <div style={{
            flex: 1,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 8,
            padding: '12px',
            color: 'rgba(156, 163, 175, 1)',
            fontSize: 14,
          }}>
            HR (bpm)
          </div>
          <div style={{
            padding: '12px 16px',
            borderRadius: 8,
            background: 'rgba(239, 68, 68, 0.2)',
            color: '#f87171',
            fontSize: 14,
          }}>
            ❤
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: 'rgba(17, 24, 39, 0.95)',
      borderRadius: 20,
      padding: 40,
      border: '1px solid rgba(34, 197, 94, 0.3)',
    }}>
      <div style={{ textAlign: 'center', padding: '40px 0' }}>
        <div style={{ fontSize: 60, marginBottom: 20 }}>✅</div>
        <h3 style={{ color: 'white', fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>
          Session Complete!
        </h3>
        <p style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 16 }}>
          Great work breathing.
        </p>
      </div>

      {/* Session Summary */}
      <div style={{
        background: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
      }}>
        <div style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 13, marginBottom: 12 }}>
          Session Summary
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 14 }}>Avg Heart Rate</span>
          <span style={{ color: 'white', fontSize: 14, fontWeight: 500 }}>68 bpm</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 14 }}>O2 Drop</span>
          <span style={{ color: 'white', fontSize: 14, fontWeight: 500 }}>98% → 92%</span>
        </div>
      </div>

      {/* New Session Button */}
      <div style={{
        width: '100%',
        padding: '14px',
        borderRadius: 10,
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.1)',
        color: 'white',
        fontSize: 16,
        fontWeight: 500,
        textAlign: 'center',
      }}>
        🔄 New Session
      </div>
    </div>
  );
};

// Screen 1: Problem Agitation
const ProblemScreen = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const scale = interpolate(frame, [0, 60], [0.9, 1]);

  return (
    <AbsoluteFill style={{ background: "linear-gradient(to bottom, #667eea, #764ba2)" }}>
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: 60,
        }}
      >
        <h1 style={{ fontSize: 90, fontWeight: "bold", textAlign: "center", marginBottom: 50 }}>
          Feeling overwhelmed?
        </h1>
        <p style={{ fontSize: 45, textAlign: "center", opacity: 0.9, lineHeight: 1.5 }}>
          Stress affects 70% of people daily.
          <br />
          Anxiety doesn't have to control your life.
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Screen 2: Solution with REAL Breathing UI Demo
const SolutionScreen = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const slideUp = interpolate(frame, [0, 60], [200, 0], { extrapolateRight: "clamp" });

  // Animate breath count
  const breathCount = Math.floor(frame / 20) % 31;

  return (
    <AbsoluteFill style={{ background: "white" }}>
      <div
        style={{
                          opacity,
          color: "#1a202c",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: 40,
        }}
      >
        <h2 style={{ fontSize: 75, fontWeight: "bold", marginBottom: 50 }}>
          Breathe through it
        </h2>

        {/* REAL BREATHING UI COMPONENT */}
        <div style={{ transform: `translateY(${slideUp}px)`, marginBottom: 40 }}>
          <BreathingUI phase="breathing" breathCount={breathCount} />
        </div>

        <p style={{ fontSize: 40, color: "#4a5568", textAlign: "center" }}>
          4-7-8 technique • 5 minutes • No experience needed
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Screen 3: Social Proof
const SocialProofScreen = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const scale = interpolate(frame, [0, 60], [0.9, 1]);

  return (
    <AbsoluteFill style={{ background: "#48bb78" }}>
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: 60,
        }}
      >
        <h2 style={{ fontSize: 75, fontWeight: "bold", marginBottom: 50 }}>
          Join 50,000+ people
        </h2>

        <div style={{ fontSize: 60, marginBottom: 30 }}>⭐⭐⭐⭐⭐ <span style={{ fontSize: 35, marginLeft: 15 }}>4.9</span></div>

        <p style={{ fontSize: 45, fontStyle: "italic", opacity: 0.95, marginBottom: 30, textAlign: "center" }}>
          "Finally, something that actually works"
          <br />
          <span style={{ fontSize: 35, opacity: 0.8 }}>- Sarah M.</span>
        </p>

        <p style={{ fontSize: 40, opacity: 0.9 }}>Reduce anxiety in 5 min/day</p>
      </div>
    </AbsoluteFill>
  );
};

// Screen 4: App Preview with IDLE State
const AppPreviewScreen = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const scale = interpolate(frame, [0, 60], [0.8, 1]);

  return (
    <AbsoluteFill style={{ background: "#f7fafc" }}>
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: 40,
        }}
      >
        <h2 style={{ fontSize: 75, fontWeight: "bold", color: "#1a202c", marginBottom: 50 }}>
          Real Breathing Exercises
        </h2>

        {/* REAL IDLE STATE UI */}
        <div style={{ width: "100%", maxWidth: 500, marginBottom: 40 }}>
          <BreathingUI phase="idle" />
        </div>

        <div style={{ fontSize: 38, color: "#2d3748", textAlign: "left", lineHeight: 2 }}>
          <div>✓ Guided hyperventilation exercises</div>
          <div>✓ Breath hold tracking with O2 monitor</div>
          <div>✓ Heart rate monitoring</div>
          <div>✓ Session history & progress</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Screen 5: Call to Action
const CTAScreen = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const pulse = interpolate(frame, [0, 60, 120], [1, 1.05, 1]);

  return (
    <AbsoluteFill style={{ background: "linear-gradient(to bottom, #764ba2, #667eea)" }}>
      <div
        style={{
          opacity,
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: 60,
        }}
      >
        <h2 style={{ fontSize: 80, fontWeight: "bold", marginBottom: 60 }}>
          Start your free trial
        </h2>

        <div style={{ fontSize: 42, textAlign: "center", marginBottom: 70, lineHeight: 2.5 }}>
          <div>✓ 7 days free</div>
          <div>✓ Cancel anytime</div>
          <div>✓ No commitment</div>
        </div>

        <div
          style={{
            background: "#48bb78",
            padding: "35px 70px",
            borderRadius: 20,
            fontSize: 50,
            fontWeight: "bold",
            transform: `scale(${pulse})`,
            boxShadow: "0 10px 40px rgba(72, 187, 120, 0.4)",
          }}
        >
          GET STARTED
        </div>

        <p style={{ fontSize: 38, marginTop: 60, opacity: 0.9 }}>Most popular: $4.99/mo</p>
      </div>
    </AbsoluteFill>
  );
};

// Main composition with REAL UI components
export const BreathingAppOnboarding = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={180}>
        <ProblemScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={240}>
        <SolutionScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        <SocialProofScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        <AppPreviewScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        <CTAScreen />
      </Series.Sequence>
    </Series>
  );
};
