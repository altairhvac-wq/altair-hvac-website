import { ImageResponse } from "next/og";
import { COMPANY_NAME, PHONE } from "@/lib/constants";

export const alt = `${COMPANY_NAME}: heating and cooling for Davis County and Roy, Utah`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default share image for every page that does not set its own. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0c0a09 0%, #292524 100%)",
          color: "#fafaf9",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#a8a29e",
          }}
        >
          Veteran-owned heating &amp; air
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
            {COMPANY_NAME}
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 40, color: "#e7e5e4" }}>
            Furnace, AC &amp; heat pump service
          </div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 40, color: "#e7e5e4" }}>
            Layton · Roy · Clearfield · Kaysville · Syracuse
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #44403c",
            paddingTop: 32,
            fontSize: 32,
            color: "#d6d3d1",
          }}
        >
          <div style={{ display: "flex" }}>Davis County &amp; Roy, Utah</div>
          <div style={{ display: "flex", fontWeight: 700, color: "#fafaf9" }}>{PHONE}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
