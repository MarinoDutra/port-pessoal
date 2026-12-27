import { ImageResponse } from "next/og";

export const alt = "Portfólio de Marino Martins Dutra";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const block = { position: "absolute" as const, display: "flex" };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0b1120",
          color: "#e2e8f0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ ...block, left: 760, top: -40, width: 230, height: 590, borderRadius: 40, background: "#4f46e5" }} />
        <div style={{ ...block, left: 1014, top: 60, width: 250, height: 250, borderRadius: 40, background: "#38bdf8" }} />
        <div style={{ ...block, left: 1014, top: 334, width: 110, height: 56, borderRadius: 16, background: "#f472b6" }} />
        <div style={{ ...block, left: 1014, top: 522, width: 100, height: 28, borderRadius: 14, background: "#34d399" }} />

        <div style={{ ...block, left: 72, bottom: 72, width: 660, flexDirection: "column" }}>
          <div style={{ fontSize: 120, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>Marino</div>
          <div style={{ fontSize: 120, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>Dutra</div>
          <div style={{ marginTop: 32, fontSize: 32, lineHeight: 1.35, color: "#94a3b8" }}>
            Desenvolvedor full stack e estudante de Engenharia de Computação
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
