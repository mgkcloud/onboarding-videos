import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Series,
} from "remotion";

// UGC App UI Mockup - Shows actual app interface
const UGCAppUI: React.FC<{ phase: 'upload' | 'generating' | 'complete'; progress?: number }> = ({ phase, progress }) => {
  const frame = useCurrentFrame();

  if (phase === 'upload') {
    return (
      <div style={{
        background: 'rgba(17, 24, 39, 0.95)',
        borderRadius: 20,
        padding: 35,
        border: '1px solid rgba(59, 130, 246, 0.3)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 25 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{ color: 'white', fontSize: 16 }}>🎬</span>
          </div>
          <span style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 13, fontWeight: 500 }}>
            UGC Video Generator
          </span>
        </div>

        {/* Script Input */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 12, marginBottom: 8, display: 'block' }}>
            Your Script
          </label>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 8,
            padding: '12px',
            color: 'rgba(156, 163, 175, 1)',
            fontSize: 13,
            minHeight: 80,
          }}>
            "This protein powder has changed my life. I've been using it for 3 months now..."
          </div>
        </div>

        {/* Avatar Selection */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 12, marginBottom: 8, display: 'block' }}>
            Select AI Avatar
          </label>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{
              width: 60,
              height: 60,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              border: '2px solid #3b82f6',
            }}>👩</div>
            <div style={{
              width: 60,
              height: 60,
              borderRadius: 10,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}>👨</div>
            <div style={{
              width: 60,
              height: 60,
              borderRadius: 10,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}>👩‍🦰</div>
          </div>
        </div>

        {/* Generate Button */}
        <div style={{
          width: '100%',
          padding: '14px',
          borderRadius: 10,
          background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
          color: 'white',
          fontSize: 16,
          fontWeight: 500,
          textAlign: 'center',
        }}>
          ✨ Generate Video
        </div>
      </div>
    );
  }

  if (phase === 'generating') {
    const progressValue = progress || 50;
    const pulseScale = interpolate(frame % 60, [0, 30], [1, 1.1], { extrapolateRight: "clamp" });

    return (
      <div style={{
        background: 'rgba(17, 24, 39, 0.95)',
        borderRadius: 20,
        padding: 35,
        border: '1px solid rgba(59, 130, 246, 0.3)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 25 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            }}>
              <span style={{ color: 'white', fontSize: 16 }}>🎬</span>
            </div>
            <span style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 13, fontWeight: 500 }}>
              Generating...
            </span>
          </div>
          <span style={{ color: '#3b82f6', fontSize: 13 }}>Step 2/3</span>
        </div>

        {/* Progress Bar */}
        <div style={{ marginBottom: 25 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 12 }}>Creating your video</span>
            <span style={{ color: '#3b82f6', fontSize: 12, fontWeight: 500 }}>{progressValue}%</span>
          </div>
          <div style={{
            width: '100%',
            height: 8,
            background: 'rgba(255,255,255,0.1)',
            borderRadius: 4,
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${progressValue}%`,
              height: '100%',
              background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
              transition: 'width 0.3s',
            }} />
          </div>
        </div>

        {/* Processing Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{ color: 'white', fontSize: 12 }}>✓</span>
            </div>
            <span style={{ color: 'rgba(209, 213, 219, 1)', fontSize: 13 }}>Analyzing script</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: '#3b82f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{ color: 'white', fontSize: 12 }}>⚡</span>
            </div>
            <span style={{ color: 'rgba(209, 213, 219, 1)', fontSize: 13 }}>Generating scenes</span>
            <div style={{
              width: 60,
              height: 4,
              background: '#3b82f6',
              borderRadius: 2,
              marginLeft: 'auto',
            }} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{ color: 'rgba(107, 114, 128, 1)', fontSize: 12 }}>3</span>
            </div>
            <span style={{ color: 'rgba(107, 114, 128, 1)', fontSize: 13 }}>Adding effects & music</span>
          </div>
        </div>

        {/* Animated Preview */}
        <div style={{
          marginTop: 25,
          padding: 20,
          background: 'rgba(0,0,0,0.3)',
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${pulseScale})`,
        }}>
          <div style={{ fontSize: 40 }}>🎥</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: 'rgba(17, 24, 39, 0.95)',
      borderRadius: 20,
      padding: 35,
      border: '1px solid rgba(34, 197, 94, 0.3)',
    }}>
      {/* Success Header */}
      <div style={{ textAlign: 'center', marginBottom: 25 }}>
        <div style={{ fontSize: 50, marginBottom: 15 }}>🎉</div>
        <h3 style={{ color: 'white', fontSize: 20, fontWeight: 'bold', marginBottom: 8 }}>
          Video Ready!
        </h3>
        <p style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 14 }}>
          Your UGC video is ready to download
        </p>
      </div>

      {/* Video Preview */}
      <div style={{
        background: 'rgba(0,0,0,0.3)',
        borderRadius: 12,
        aspectRatio: '9/16',
        marginBottom: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>▶️</div>
          <span style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 13 }}>Preview Video</span>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: 20 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#3b82f6', fontSize: 20, fontWeight: 'bold' }}>30s</div>
          <div style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 11 }}>Duration</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#3b82f6', fontSize: 20, fontWeight: 'bold' }}>1080p</div>
          <div style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 11 }}>Quality</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#3b82f6', fontSize: 20, fontWeight: 'bold' }}>15MB</div>
          <div style={{ color: 'rgba(156, 163, 175, 1)', fontSize: 11 }}>Size</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: 10 }}>
        <div style={{
          flex: 1,
          padding: '12px',
          borderRadius: 8,
          background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
          color: 'white',
          fontSize: 14,
          fontWeight: 500,
          textAlign: 'center',
        }}>
          📥 Download
        </div>
        <div style={{
          padding: '12px 16px',
          borderRadius: 8,
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: 'white',
          fontSize: 14,
          textAlign: 'center',
        }}>
          🔄
        </div>
      </div>
    </div>
  );
};

// Screen 1: Problem - Time Wasted
const ProblemScreen = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const shake = interpolate(frame, [0, 15, 30], [0, 10, 0]);

  return (
    <AbsoluteFill style={{ background: "#fc8181" }}>
      <div
        style={{
          opacity,
          transform: `translateX(${shake}px)`,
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
          20 HOURS FOR ONE VIDEO?
        </h1>
        <p style={{ fontSize: 45, textAlign: "center", opacity: 0.95, lineHeight: 1.6 }}>
          Editing UGC content takes forever.
          <br />
          Scaling is impossible.
        </p>
        <div style={{ marginTop: 70, fontSize: 42, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>⏱️ 20 hours editing</div>
          <div>💸 Burnout</div>
          <div>📉 Stuck at 3 clients</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Screen 2: Solution - Split Screen
const SolutionScreen = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return (
    <AbsoluteFill style={{ background: "#4299e1" }}>
      <div
        style={{
          opacity,
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: 50,
        }}
      >
        <h2 style={{ fontSize: 95, fontWeight: "bold", marginBottom: 60 }}>
          20 HOURS → 10 MINUTES
        </h2>

        {/* Split Screen Comparison */}
        <div style={{ display: 'flex', gap: 35, marginBottom: 70 }}>
          <div style={{
            flex: 1,
            background: 'rgba(0,0,0,0.2)',
            padding: 35,
            borderRadius: 20,
          }}>
            <div style={{ fontSize: 32, marginBottom: 18, opacity: 0.8 }}>BEFORE</div>
            <div style={{ fontSize: 38, marginBottom: 12 }}>❌ Timeline cluttered</div>
            <div style={{ fontSize: 38, marginBottom: 12 }}>❌ Manual edits</div>
            <div style={{ fontSize: 38 }}>❌ Slow rendering</div>
          </div>

          <div style={{
            flex: 1,
            background: 'rgba(255,255,255,0.15)',
            padding: 35,
            borderRadius: 20,
          }}>
            <div style={{ fontSize: 32, marginBottom: 18, opacity: 0.8 }}>AFTER</div>
            <div style={{ fontSize: 38, marginBottom: 12 }}>✅ Clean AI output</div>
            <div style={{ fontSize: 38, marginBottom: 12 }}>✅ One-click generation</div>
            <div style={{ fontSize: 38 }}>✅ Instant results</div>
          </div>
        </div>

        <p style={{ fontSize: 42, textAlign: "center", opacity: 0.95 }}>
          AI-powered UGC video generation
          <br />
          <span style={{ fontSize: 35, opacity: 0.8 }}>No editing skills needed</span>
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
        <h2 style={{ fontSize: 80, fontWeight: "bold", marginBottom: 55 }}>
          CREATORS MAKING $3K-$15K/MO
        </h2>

        <div style={{
          background: 'rgba(255,255,255,0.15)',
          padding: '45px 55px',
          borderRadius: 25,
          marginBottom: 55,
          maxWidth: 850,
        }}>
          <p style={{ fontSize: 48, textAlign: "center", fontStyle: "italic", lineHeight: 1.5 }}>
            "Scaled from 3 to 20 clients in one month"
          </p>
          <p style={{ fontSize: 38, textAlign: "center", marginTop: 25, opacity: 0.9 }}>
            - Jessica T.
          </p>
        </div>

        <div style={{ fontSize: 42, textAlign: "left", lineHeight: 2.2 }}>
          <div>✓ 10x more videos</div>
          <div>✓ Higher quality</div>
          <div>✓ Happier clients</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Screen 4: App Demo - 3 Step Process with REAL UI
const AppDemoScreen = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  // Animate through 3 phases
  const phaseFrame = frame % 180;
  let currentPhase: 'upload' | 'generating' | 'complete' = 'upload';
  let progress = 0;

  if (phaseFrame < 60) {
    currentPhase = 'upload';
  } else if (phaseFrame < 120) {
    currentPhase = 'generating';
    progress = interpolate(phaseFrame, [60, 120], [0, 100]);
  } else {
    currentPhase = 'complete';
  }

  return (
    <AbsoluteFill style={{ background: "#f7fafc" }}>
      <div
        style={{
          opacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: 40,
        }}
      >
        <h2 style={{ fontSize: 85, fontWeight: "bold", color: "#1a202c", marginBottom: 30 }}>
          Create UGC Videos in Minutes
        </h2>

        {/* REAL UGC APP UI - Animated through phases */}
        <div style={{ width: "100%", maxWidth: 480, marginBottom: 40 }}>
          <UGCAppUI phase={currentPhase} progress={Math.round(progress)} />
        </div>

        <div style={{ fontSize: 38, color: "#4a5568", textAlign: "center", lineHeight: 2 }}>
          <div>✓ Done in 10 minutes</div>
          <div>✓ Professional quality</div>
          <div>✓ Ready to post</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Screen 5: CTA - Free Trial
const CTAScreen = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const pulse = interpolate(frame, [0, 60, 120], [1, 1.05, 1]);

  return (
    <AbsoluteFill style={{ background: "linear-gradient(to bottom, #3182ce, #2b6cb0)" }}>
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
        <h2 style={{ fontSize: 105, fontWeight: "bold", marginBottom: 65 }}>
          5 FREE VIDEOS
        </h2>

        <div style={{ fontSize: 47, textAlign: "center", marginBottom: 85, lineHeight: 2.5 }}>
          <div>✓ No credit card required</div>
          <div>✓ Cancel anytime</div>
          <div>✓ Start now</div>
        </div>

        <div
          style={{
            background: "#48bb78",
            padding: "40px 85px",
            borderRadius: 25,
            fontSize: 58,
            fontWeight: "bold",
            transform: `scale(${pulse})`,
            boxShadow: "0 15px 50px rgba(72, 187, 120, 0.5)",
          }}
        >
          START FREE TRIAL
        </div>

        <p style={{ fontSize: 42, marginTop: 70, opacity: 0.95 }}>
          $99/mo after 5 videos
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Main UGC app onboarding flow with REAL UI
export const UGCAppOnboarding = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={180}>
        <ProblemScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        <SolutionScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        <SocialProofScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={240}>
        <AppDemoScreen />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        <CTAScreen />
      </Series.Sequence>
    </Series>
  );
};
