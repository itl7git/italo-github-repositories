import { AvatarImage } from "./styles";

export function Avatar({ alt, size = "6rem", src }) {
  return <AvatarImage src={src} alt={alt} $size={size} />;
}
