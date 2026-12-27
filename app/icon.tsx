import { ImageResponse } from "next/og";

// App icons (the round blue "a" logo from the header), drawn at build time. Used by the
// manifest (app/manifest.ts) so the site can be added to a phone's home screen.

export function generateImageMetadata() {
  return [
    { id: "192", contentType: "image/png", size: { width: 192, height: 192 } },
    { id: "512", contentType: "image/png", size: { width: 512, height: 512 } },
  ];
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  const px = Number(await id);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1769d6",
          color: "#ffffff",
          fontSize: px * 0.62,
          fontWeight: 900,
          borderRadius: "22%",
          paddingBottom: px * 0.06,
        }}
      >
        a
      </div>
    ),
    { width: px, height: px },
  );
}
