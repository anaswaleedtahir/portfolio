import { ImageResponse } from "next/og";
import { identity, identityColors, identityTitle } from "./identity/identity";
import { Logo } from "./identity/logo";
import { loadOxanium } from "./og/load-oxanium";

export const alt = `${identityTitle}. ${identity.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function OpenGraphImage() {
  const oxanium = await loadOxanium();

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 80px",
          background: identityColors.ground,
          color: identityColors.ink,
          fontFamily: oxanium.name,
          fontWeight: oxanium.weight,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <Logo color={identityColors.ink} size={96} />
          <div style={{ display: "flex", flexDirection: "column", fontSize: 36, lineHeight: 1.25 }}>
            <div style={{ display: "flex" }}>{identity.name}</div>
            <div style={{ display: "flex", color: identityColors.muted }}>{identity.role}</div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 800,
            fontSize: 92,
            lineHeight: 1.08,
            letterSpacing: "-0.012em",
          }}
        >
          {identity.headline}
        </div>
      </div>
    ),
    { ...size, fonts: [oxanium] },
  );
}
