import "./index.css";
import { Composition, CalculateMetadataFunction } from "remotion";
import { MyComposition } from "./Composition";

const VIDEO_FILES = [
  "whats1.mov",
  "whats2.mov",
  "whats3.mov",
  "whats4.mov",
  "whats5.mov",
  "whats6.mov",
  "whats7.mov",
  "whats8.mov",
  "whats9.mov",
  "whats10.mov",
  "whats11.mov",
];

const SILENCES: Record<string, { leadingEnd: number; trailingStart: number }> =
  {
    "whats1.mov": { leadingEnd: 0, trailingStart: 4.57 },
    "whats2.mov": { leadingEnd: 6.47, trailingStart: 31.13 },
    "whats3.mov": { leadingEnd: 2.89, trailingStart: 43.81 },
    "whats4.mov": { leadingEnd: 2.24, trailingStart: 38.77 },
    "whats5.mov": { leadingEnd: 3.04, trailingStart: 25.31 },
    "whats6.mov": { leadingEnd: 2.32, trailingStart: 31.64 },
    "whats7.mov": { leadingEnd: 4.21, trailingStart: 39.27 },
    "whats8.mov": { leadingEnd: 0, trailingStart: 28.47 },
    "whats9.mov": { leadingEnd: 0, trailingStart: 17.95 },
    "whats10.mov": { leadingEnd: 1.84, trailingStart: 15.85 },
    "whats11.mov": { leadingEnd: 3.27, trailingStart: 27.52 },
  };

const FPS = 30;

const calculateMetadata: CalculateMetadataFunction<
  Record<string, unknown>
> = async () => {
  let totalFrames = 0;
  for (let i = 0; i < VIDEO_FILES.length; i++) {
    const silence = SILENCES[VIDEO_FILES[i]];
    const trimmedDuration = silence.trailingStart - silence.leadingEnd;
    totalFrames += Math.ceil(trimmedDuration * FPS);
  }

  return {
    durationInFrames: totalFrames,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WhatsNew"
        component={MyComposition}
        durationInFrames={300}
        fps={FPS}
        width={1920}
        height={1080}
        calculateMetadata={calculateMetadata}
      />
    </>
  );
};
