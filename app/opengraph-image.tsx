import { ImageResponse } from "next/og";

export const alt = "Maniraj Sharma | Full-Stack Developer & Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0C0D10",
          padding: "70px 80px",
          fontFamily: "sans-serif",
          color: "#F4F4F5",
          border: "12px solid #15171B",
        }}
      >
        {/* Top Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontFamily: "monospace",
              fontSize: "18px",
              letterSpacing: "0.18em",
              color: "#F97316",
              textTransform: "uppercase",
            }}
          >
            <span>MANIRAJ SHARMA</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "6px",
              backgroundColor: "#15171B",
              border: "1px solid #27272A",
              fontFamily: "monospace",
              fontSize: "14px",
              color: "#10B981",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "2px",
                backgroundColor: "#10B981",
              }}
            />
            <span>AVAILABLE FOR OPPORTUNITIES</span>
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "82px",
              fontWeight: 400,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              display: "flex",
              alignItems: "baseline",
            }}
          >
            <span>Maniraj Sharma</span>
            <span style={{ color: "#F97316", marginLeft: "4px" }}>.</span>
          </div>

          <div
            style={{
              fontSize: "20px",
              fontFamily: "monospace",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#A1A1AA",
              marginTop: "20px",
            }}
          >
            FULL-STACK DEVELOPER · BACKEND &amp; SOFTWARE ENGINEERING
          </div>

          <div
            style={{
              fontSize: "24px",
              color: "#A1A1AA",
              marginTop: "16px",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Building practical web applications, business systems, and backend services with clean architecture.
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            {["React", "Next.js", "TypeScript", "Node.js", "Java", "PostgreSQL"].map((tech) => (
              <span
                key={tech}
                style={{
                  padding: "6px 14px",
                  backgroundColor: "#15171B",
                  border: "1px solid #27272A",
                  borderRadius: "6px",
                  fontFamily: "monospace",
                  fontSize: "14px",
                  color: "#F4F4F5",
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div
            style={{
              fontFamily: "monospace",
              fontSize: "16px",
              color: "#A1A1AA",
            }}
          >
            manirajsharma.com.np
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
