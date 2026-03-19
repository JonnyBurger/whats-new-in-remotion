import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type SlideInOverlayProps = {
  /** The main background content (e.g. a video) */
  background: React.ReactNode;
  /** Content rendered inside the sliding panel */
  children: React.ReactNode;
  /** When the slide-in starts, in seconds */
  startAt: number;
  /** Duration of the slide-in animation, in seconds. Default: 1.5 */
  slideInDuration?: number;
  /** Duration the overlay stays fully visible, in seconds. Default: 3.5 */
  holdDuration?: number;
  /** Duration of the slide-out animation, in seconds. Default: 1.5 */
  slideOutDuration?: number;
  /** Width of the overlay as a percentage of the composition. Default: 40 */
  widthPercent?: number;
  /** How much the background shifts left as a percentage. Default: 20 */
  backgroundShift?: number;
  /** Background color of the overlay panel. Default: "white" */
  backgroundColor?: string;
};

export const SlideInOverlay: React.FC<SlideInOverlayProps> = ({
  background,
  children,
  startAt,
  slideInDuration = 1,
  holdDuration = 3.5,
  slideOutDuration = 1,
  widthPercent = 40,
  backgroundShift = 20,
  backgroundColor = "white",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const inStart = startAt * fps;
  const inDuration = slideInDuration * fps;
  const outStart = inStart + inDuration + holdDuration * fps;
  const outDuration = slideOutDuration * fps;

  const slideIn = interpolate(
    frame,
    [inStart, inStart + inDuration],
    [0, 1],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const slideOut = interpolate(
    frame,
    [outStart, outStart + outDuration],
    [0, 1],
    {
      easing: Easing.in(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const progress = slideIn - slideOut;

  const overlayX = interpolate(progress, [0, 1], [102, 0]);
  const videoX = interpolate(progress, [0, 1], [0, -backgroundShift]);

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${videoX}%)` }}>
        {background}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          left: `${100 - widthPercent}%`,
          width: `${widthPercent}%`,
          transform: `translateX(${overlayX}%)`,
          backgroundColor,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
