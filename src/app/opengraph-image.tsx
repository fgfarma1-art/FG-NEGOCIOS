import { ImageResponse } from "next/og";

export const alt = "Saúde Farma Popular · Farmácia no Arthur Alvim";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#073D27,#0A5C3A)", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ width: 120, height: 120, borderRadius: 30, background: "#fff", color: "#0A5C3A", fontSize: 100, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>+</div>
          <div style={{ fontSize: 76, fontWeight: 800 }}>Saúde Farma Popular</div>
        </div>
        <div style={{ fontSize: 48, marginTop: 50, color: "#FFC845", fontWeight: 700 }}>Farmácia no Arthur Alvim</div>
        <div style={{ fontSize: 36, marginTop: 20, opacity: 0.9 }}>Entrega em 30–60 min · Retire na loja · WhatsApp (11) 98827-0482</div>
      </div>
    ),
    size
  );
}
