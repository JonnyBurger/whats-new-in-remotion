import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { z } from "zod";
import { Video, Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { LightLeak } from "@remotion/light-leaks";
import { Scene1 } from "./Scene1";
import { Scene2 } from "./Scene2";
import { Scene3 } from "./Scene3";
import { Scene4 } from "./Scene4";
import { Scene5 } from "./Scene5";
import { Scene6 } from "./Scene6";
import { Scene7 } from "./Scene7";
import { Scene8 } from "./Scene8";
import { Scene9 } from "./Scene9";
import { Scene10 } from "./Scene10";
import { Scene11 } from "./Scene11";

export const MyCompositionSchema = z.object({
  platform: z.enum(["youtube", "x", "linkedin"]),
});

export type MyCompositionProps = z.infer<typeof MyCompositionSchema>;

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

const SCENE_NAMES: Record<string, string> = {
  "whats1.mov": "Intro",
  "whats2.mov": "Light Leaks",
  "whats3.mov": "Sound Effects",
  "whats4.mov": "Render on Vercel",
  "whats5.mov": "New Skills",
  "whats6.mov": "Web Renderer Progress",
  "whats7.mov": "Work better with Agents",
  "whats8.mov": "Rspack",
  "whats9.mov": "Preview: Visual Mode",
  "whats10.mov": "Mediabunny",
  "whats11.mov": "Outro",
};

// Leading silence end (seconds) and trailing silence start (seconds) for each video
// Detected via ffmpeg silencedetect using adaptive per-video EBU R128 loudness threshold
export const SILENCES: Record<string, { leadingEnd: number; trailingStart: number }> =
  {
    "whats1.mov": { leadingEnd: 0.9, trailingStart: 4.67 },
    "whats2.mov": { leadingEnd: 6.37, trailingStart: 31.8 },
    "whats3.mov": { leadingEnd: 2.3, trailingStart: 44.5 },
    "whats4.mov": { leadingEnd: 1.5, trailingStart: 38.77 },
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

export const MyComposition: React.FC<MyCompositionProps> = ({ platform }) => {
  const { fps } = useVideoConfig();
  const overlayDuration = Math.round(0.5 * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <TransitionSeries>
        {VIDEO_FILES.map((file, index) => {
          const { durationInFrames } = getDuration(file, fps);
          const elements: React.ReactNode[] = [];

          elements.push(
            <TransitionSeries.Sequence key={file} durationInFrames={durationInFrames} premountFor={30} name={SCENE_NAMES[file]}>
              {file === "whats1.mov" ? <Scene1 /> : file === "whats2.mov" ? <Scene2 /> : file === "whats3.mov" ? <Scene3 /> : file === "whats4.mov" ? <Scene4 /> : file === "whats5.mov" ? <Scene5 /> : file === "whats6.mov" ? <Scene6 /> : file === "whats7.mov" ? <Scene7 /> : file === "whats8.mov" ? <Scene8 /> : file === "whats9.mov" ? <Scene9 /> : file === "whats10.mov" ? <Scene10 /> : file === "whats11.mov" ? <Scene11 platform={platform} /> : <VideoScene file={file} />}
            </TransitionSeries.Sequence>,
          );

          // Light leak overlay + whoosh between scene 2 and 3
          if (index === 1) {
            elements.push(
              <TransitionSeries.Overlay key="ll-2-3" durationInFrames={overlayDuration}>
                <AbsoluteFill>
                  <LightLeak seed={14} style={{ opacity: 0.7 }} />
                </AbsoluteFill>
                <AbsoluteFill>
                  <LightLeak seed={10} style={{ opacity: 0.7 }} />
                </AbsoluteFill>
                <Sequence from={0} layout="none">
                  <Audio src="https://remotion.media/whoosh.wav" volume={0.1} />
                </Sequence>
              </TransitionSeries.Overlay>,
            );
          }

          // Light leak overlay + whoosh between scene 3 and 4
          if (index === 2) {
            elements.push(
              <TransitionSeries.Overlay key="ll-3-4" durationInFrames={overlayDuration}>
                <AbsoluteFill>
                  <LightLeak seed={8} style={{ opacity: 0.7 }} />
                </AbsoluteFill>
                <AbsoluteFill>
                  <LightLeak seed={19} style={{ opacity: 0.7 }} />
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
