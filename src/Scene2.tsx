import {
  AbsoluteFill,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Video } from "@remotion/media";
import { SILENCES } from "./Composition";
import { LightLeakGrid } from "./LightLeakGrid";
import { SlideInOverlay } from "./SlideInOverlay";
import { NumberedChapter } from "./NumberedChapter";
import { Prompt } from "./Prompt";

const FILE = "whats2.mov";

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const silence = SILENCES[FILE];
  const trimBefore = Math.floor(silence.leadingEnd * fps);
  const trimAfter = Math.ceil(silence.trailingStart * fps);

  // Light leak overlay: 8s to 14s with 0.2s fade
  const llStart = 8 * fps;
  const llEnd = 14 * fps;
  const llFade = 0.2 * fps;
  const llOpacity = interpolate(
    frame,
    [llStart, llStart + llFade, llEnd - llFade, llEnd],
    [0, 1, 1, 0],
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
        <NumberedChapter chapterNumber={1} chapterTitle="Light Leaks" />
      </SlideInOverlay>
      <Sequence from={540} durationInFrames={Math.round(3 * fps)} layout="none">
        {(() => {
          const srDuration = Math.round(3 * fps);
          const srFade = 0.2 * fps;
          const localFrame = frame - 540;
          const srOpacity = interpolate(
            localFrame,
            [0, srFade, srDuration - srFade, srDuration],
            [0, 1, 1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const srScale = interpolate(localFrame, [0, srDuration], [1, 1.05], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <AbsoluteFill
              style={{
                backgroundColor: "white",
                justifyContent: "center",
                alignItems: "center",
                opacity: srOpacity,
              }}
            >
              <Video
                src={staticFile("screen-recording.mov")}
                muted
                style={{
                  height: "100%",
                  objectFit: "contain",
                  transformOrigin: "top center",
                  transform: `scale(${srScale})`,
                }}
              />
            </AbsoluteFill>
          );
        })()}
      </Sequence>
      <Sequence from={655} durationInFrames={Math.round(3.7 * fps)} layout="none">
        {(() => {
          const promptDuration = Math.round(3.7 * fps);
          const fadeOut = 0.2 * fps;
          const localFrame = frame - 655;
          const promptOpacity = interpolate(
            localFrame,
            [promptDuration - fadeOut, promptDuration],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          return (
            <AbsoluteFill style={{ opacity: promptOpacity }}>
              <Prompt prompt="Add a Light Leak transition between scenes" thinkingIndex={5} />
            </AbsoluteFill>
          );
        })()}
      </Sequence>
      {llOpacity > 0 && (
        <Sequence from={Math.floor(llStart)} durationInFrames={Math.ceil(llEnd - llStart)} layout="none">
          <AbsoluteFill style={{ opacity: llOpacity }}>
            <LightLeakGrid durationInFrames={Math.ceil(llEnd - llStart)} />
          </AbsoluteFill>
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
