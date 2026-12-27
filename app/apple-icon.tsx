import { ImageResponse } from "next/og";
import { identityColors } from "./identity/identity";
import { Logo } from "./identity/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: identityColors.ground,
        }}
      >
        <Logo color={identityColors.ink} size={120} />
      </div>
    ),
    size,
  );
}
