import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0C0D10",
          borderRadius: "36px",
          color: "#F4F4F5",
          fontFamily: "Georgia, serif",
          fontSize: "108px",
          fontWeight: 700,
        }}
      >
        <span>M</span>
        <span style={{ color: "#F97316", marginLeft: "4px" }}>.</span>
      </div>
    ),
    { ...size }
  );
}

