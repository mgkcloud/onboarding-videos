import { Composition } from "remotion";
import { BreathingAppOnboarding } from "./BreathingAppOnboarding";
import { UGCAppOnboarding } from "./UGCAppOnboarding";
import { PremiumBreathingOnboarding } from "./PremiumBreathingOnboarding";
import { PremiumUGCOnboarding } from "./PremiumUGCOnboarding";
import { ProStudioOnboarding } from "./ProStudioOnboarding";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BreathingAppOnboarding"
        component={BreathingAppOnboarding}
        durationInFrames={900} // 30 seconds @ 30fps
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          appName: "Breathe - Anxiety Relief",
        }}
      />

      <Composition
        id="UGCAppOnboarding"
        component={UGCAppOnboarding}
        durationInFrames={900} // 30 seconds @ 30fps
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          appName: "UGC AI - Video Generator",
        }}
      />

      <Composition
        id="PremiumBreathingOnboarding"
        component={PremiumBreathingOnboarding}
        durationInFrames={960} // 32 seconds @ 30fps
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          appName: "Breathe - Anxiety Relief",
        }}
      />

      <Composition
        id="PremiumUGCOnboarding"
        component={PremiumUGCOnboarding}
        durationInFrames={360} // 12 seconds @ 30fps (3 screens × 4s)
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          appName: "UGC AI - Video Generator",
        }}
      />

      <Composition
        id="ProStudioOnboarding"
        component={ProStudioOnboarding}
        durationInFrames={480} // 16 seconds total (5s + 5s + 6s)
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          appName: "Pro Studio",
        }}
      />
    </>
  );
};
