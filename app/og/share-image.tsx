import { ImageResponse } from "next/og";
import { identity, identityColors, shareImageSize } from "../identity/identity";
import { Logo } from "../identity/logo";
import { loadOxanium } from "./load-oxanium";

export async function renderShareImage(headline: string) {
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
          {headline}
        </div>
      </div>
    ),
    { ...shareImageSize, fonts: [oxanium] },
  );
}
