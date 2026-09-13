import { AbsoluteFill, interpolate, staticFile, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import { SILENCES } from "./Composition";
import { SlideInOverlay, useSlideInProgress } from "./SlideInOverlay";
import { EndCard, EndCardPlatform } from "./EndCard";

const FILE = "whats11.mov";

export const Scene11: React.FC<{ platform: EndCardPlatform }> = ({ platform }) => {
  const { fps } = useVideoConfig();
  const silence = SILENCES[FILE];
  const trimBefore = Math.floor(silence.leadingEnd * fps);
  const trimAfter = Math.ceil(silence.trailingStart * fps);
  const sceneDuration = silence.trailingStart - silence.leadingEnd;

  const overlayStartAt = sceneDuration - 7 - 1;
  const overlayProgress = useSlideInProgress({
    startAt: overlayStartAt,
    holdDuration: 9999,
  });
  const videoX = interpolate(overlayProgress, [0, 1], [0, -20]);

  return (
    <AbsoluteFill name={"Video"}>
      <AbsoluteFill style={{ transform: `translateX(${videoX}%)` }} name={"Container"}>
        <Video
          src={staticFile(FILE)}
          trimBefore={trimBefore}
          trimAfter={trimAfter}
        />
      </AbsoluteFill>
      <SlideInOverlay
        startAt={overlayStartAt}
        holdDuration={9999}
      >
        <EndCard platform={platform} />
      </SlideInOverlay>
    </AbsoluteFill>
  );
};
