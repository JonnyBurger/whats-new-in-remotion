import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Video } from "@remotion/media";
import { SILENCES } from "./Composition";
import { SlideInOverlay } from "./SlideInOverlay";
import { NumberedChapter } from "./NumberedChapter";

const FILE = "whats3.mov";

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const silence = SILENCES[FILE];
  const trimBefore = Math.floor(silence.leadingEnd * fps);
  const trimAfter = Math.ceil(silence.trailingStart * fps);

  // Screenshot overlay starting at frame 440
  const ssStart = 440;
  const ssDuration = Math.round(4 * fps);
  const ssFade = 0.2 * fps;
  const localFrame = frame - ssStart;

  const ssOpacity = interpolate(
    localFrame,
    [0, ssFade, ssDuration - ssFade, ssDuration],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Zoom in slightly (1.15x) and pan from top to bottom
  const ssScale = 1.15;
  // At scale 1.15, the image is bigger than the container.
  // We pan the image vertically from showing the top to showing the bottom.
  // The visible height at this scale = containerHeight / scale
  // The overflow = imgDisplayHeight - visibleHeight
  const ssTranslateY = interpolate(
    localFrame,
    [0, ssDuration],
    [0, -15],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill>
      <SlideInOverlay
        startAt={0.5}
        background={
          <Video
            src={staticFile(FILE)}
            trimBefore={trimBefore}
            trimAfter={trimAfter}
          />
        }
      >
        <NumberedChapter chapterNumber={2} chapterTitle="Sound Effects" />
      </SlideInOverlay>
      <Sequence from={ssStart} durationInFrames={ssDuration} layout="none">
        <AbsoluteFill
          style={{
            backgroundColor: "white",
            justifyContent: "center",
            alignItems: "center",
            opacity: ssOpacity,
          }}
        >
          <Img
            src={staticFile("sfx-screenshot.png")}
            style={{
              height: "100%",
              objectFit: "contain",
              transformOrigin: "top center",
              transform: `scale(${ssScale}) translateY(${ssTranslateY}%)`,
            }}
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
