import "./index.css";
import { Composition, CalculateMetadataFunction } from "remotion";
import { MyComposition, MyCompositionSchema, VIDEO_FILES, SILENCES } from "./Composition";
import type { MyCompositionProps } from "./Composition";
import { CodeTransitionDemo } from "./CodeTransitionDemo";

const FPS = 30;

const calculateMetadata: CalculateMetadataFunction<
  MyCompositionProps
> = async ({ props }) => {
  let totalFrames = 0;
  for (const file of VIDEO_FILES) {
    const silence = SILENCES[file];
    const trimBefore = Math.floor(silence.leadingEnd * FPS);
    const trimAfter = Math.ceil(silence.trailingStart * FPS);
    totalFrames += trimAfter - trimBefore;
  }

  return {
    durationInFrames: totalFrames,
    defaultOutName: `whats-new-${props.platform}`,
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
        schema={MyCompositionSchema}
        defaultProps={{ platform: "youtube" } satisfies MyCompositionProps}
        calculateMetadata={calculateMetadata}
      />
      <Composition
        id="CodeTransitionDemo"
        component={CodeTransitionDemo}
        durationInFrames={90}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
