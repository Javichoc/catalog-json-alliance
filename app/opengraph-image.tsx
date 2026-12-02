import { ImageResponse } from "next/og";

export const alt = "Centro de Comunicaciones";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: 80,
          background: "linear-gradient(135deg, #034430 0%, #021F17 100%)",
          color: "#fff",
        }}
      >
        <svg width="280" height="280" viewBox="0 0 64 64">
          <rect width="64" height="64" rx="14" fill="#fff" fillOpacity="0.08" />
          <path d="M32 13c-8 0-13 6-13 14v8l-4 6h34l-4-6v-8c0-8-5-14-13-14zM27 45a5 5 0 0 0 10 0z" fill="#fff" />
          <path d="M12 19c-4 0-5 2-5 5v3c0 3-2 4-3 5 1 1 3 2 3 5v3c0 3 1 5 5 5" fill="none" stroke="#6DA400" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M52 19c4 0 5 2 5 5v3c0 3 2 4 3 5-1 1-3 2-3 5v3c0 3-1 5-5 5" fill="none" stroke="#6DA400" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy="17" r="6" fill="#6DA400" stroke="#034430" strokeWidth="2" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Centro de Comunicaciones</div>
          <div style={{ fontSize: 40, marginTop: 28, color: "#6DA400" }}>
            Notificaciones push y banners para la app.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
