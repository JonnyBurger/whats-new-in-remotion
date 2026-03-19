import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { Video, Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { LightLeak } from "@remotion/light-leaks";
import { Scene2 } from "./Scene2";
import { Scene3 } from "./Scene3";

export const VIDEO_FILES = [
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
export const SILENCES: Record<string, { leadingEnd: number; trailingStart: number }> =
  {
    "whats1.mov": { leadingEnd: 0, trailingStart: 4.67 },
    "whats2.mov": { leadingEnd: 6.37, trailingStart: 31.8 },
    "whats3.mov": { leadingEnd: 2.3, trailingStart: 43.81 },
    "whats4.mov": { leadingEnd: 2.24, trailingStart: 38.77 },
    "whats5.mov": { leadingEnd: 3.04, trailingStart: 25.31 },
    "whats6.mov": { leadingEnd: 2.32, trailingStart: 31.64 },
    "whats7.mov": { leadingEnd: 4.21, trailingStart: 39.27 },
    "whats8.mov": { leadingEnd: 2.7, trailingStart: 29 },
    "whats9.mov": { leadingEnd: 1.5, trailingStart: 18.5 },
    "whats10.mov": { leadingEnd: 1.84, trailingStart: 15.85 },
    "whats11.mov": { leadingEnd: 3.27, trailingStart: 28 },
  };

const getDuration = (file: string, fps: number) => {
  const silence = SILENCES[file];
  const trimBefore = Math.floor(silence.leadingEnd * fps);
  const trimAfter = Math.ceil(silence.trailingStart * fps);
  return { trimBefore, trimAfter, durationInFrames: trimAfter - trimBefore };
};

const VideoScene: React.FC<{ file: string }> = ({ file }) => {
  const { fps } = useVideoConfig();
  const { trimBefore, trimAfter } = getDuration(file, fps);
  return (
    <Video
      src={staticFile(file)}
      trimBefore={trimBefore}
      trimAfter={trimAfter}
    />
  );
};

export const MyComposition = () => {
  const { fps } = useVideoConfig();
  const overlayDuration = Math.round(0.5 * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <TransitionSeries>
        {VIDEO_FILES.map((file, index) => {
          const { durationInFrames } = getDuration(file, fps);
          const elements: React.ReactNode[] = [];

          elements.push(
            <TransitionSeries.Sequence key={file} durationInFrames={durationInFrames} premountFor={30}>
              {file === "whats2.mov" ? <Scene2 /> : file === "whats3.mov" ? <Scene3 /> : <VideoScene file={file} />}
            </TransitionSeries.Sequence>,
          );

          // Light leak overlay + whoosh between scene 2 and 3
          if (index === 1) {
            elements.push(
              <TransitionSeries.Overlay key="ll-2-3" durationInFrames={overlayDuration}>
                <AbsoluteFill >
                  <LightLeak seed={14} style={{ opacity: 0.7 }} />
                </AbsoluteFill>
                <AbsoluteFill >
                  <LightLeak seed={10} style={{ opacity: 0.7 }} />
                </AbsoluteFill>
                <Sequence from={0} layout="none">
                  <Audio src="https://remotion.media/whoosh.wav" volume={0.1} />
                </Sequence>
              </TransitionSeries.Overlay>,
            );
          }

          return elements;
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
