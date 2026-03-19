import { AbsoluteFill, Series, staticFile, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";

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

// Leading silence end (seconds) and trailing silence start (seconds) for each video
// Detected via ffmpeg silencedetect using adaptive per-video EBU R128 loudness threshold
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

export const MyComposition = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        {VIDEO_FILES.map((file) => {
          const silence = SILENCES[file];
          const trimBefore = Math.floor(silence.leadingEnd * fps);
          const trimAfter = Math.ceil(silence.trailingStart * fps);
          const durationInFrames = trimAfter - trimBefore;

          return (
            <Series.Sequence key={file} durationInFrames={durationInFrames} premountFor={30}>
              <Video
                src={staticFile(file)}
                trimBefore={trimBefore}
                trimAfter={trimAfter}
                
              />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
