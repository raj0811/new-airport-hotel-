import { ImageReveal } from "./ImageReveal";

export function ParallaxImage(props: Omit<React.ComponentProps<typeof ImageReveal>, "parallax">) {
  return <ImageReveal {...props} parallax />;
}
