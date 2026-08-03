import { ImageResponse } from "next/og";

export const runtime = "edge";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") ?? "The Legal Economy, Mapped").slice(0, 120);
  const label = (searchParams.get("label") ?? "Money in the Law").slice(0, 60);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F3EFE5", color: "#171714", padding: "66px 74px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: "monospace", fontSize: 22, letterSpacing: "0.12em", textTransform: "uppercase", color: "#8A6934" }}><span style={{ width: 48, height: 2, background: "#8A6934" }} />{label}</div>
      <div style={{ display: "flex", maxWidth: 1030, fontFamily: "Georgia, serif", fontSize: title.length > 70 ? 62 : 76, lineHeight: 1.01, letterSpacing: "-0.035em" }}>{title}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "2px solid #8A6934", paddingTop: 22, fontFamily: "monospace", fontSize: 20, letterSpacing: "0.08em", textTransform: "uppercase" }}><span>Money in the Law</span><span>moneyinthelaw.com</span></div>
    </div>,
    { width: 1200, height: 630 },
  );
}
