import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/data/site";

export const alt =
  "Potret Azzam dan pratinjau website portofolio Nice Dream";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const portraitData = await readFile(
  join(process.cwd(), "public/gallery/azzam-crossed-arms.jpg"),
);
const previewData = await readFile(
  join(process.cwd(), "public/og/portfolio-preview.png"),
);

const portraitSrc = `data:image/jpeg;base64,${portraitData.toString("base64")}`;
const previewSrc = `data:image/png;base64,${previewData.toString("base64")}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#062c30",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            width: 430,
            height: "100%",
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitSrc}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              background:
                "linear-gradient(180deg, rgba(6,44,48,0.05) 32%, rgba(6,44,48,0.94) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 40,
              right: 40,
              bottom: 40,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 18,
                letterSpacing: 6,
                color: "#82ece4",
              }}
            >
              PORTOFOLIO
            </div>
            <div style={{ display: "flex", marginTop: 8, fontSize: 42 }}>
              {site.name}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 4,
                fontSize: 21,
                color: "#a3c9c5",
              }}
            >
              {site.role}
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 22,
            padding: "44px 56px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.35,
              color: "#ffffff",
            }}
          >
            {site.tagline}
          </div>

          <div
            style={{
              display: "flex",
              width: "100%",
              height: 300,
              overflow: "hidden",
              borderRadius: 16,
              border: "1px solid rgba(130,236,228,0.35)",
              background: "#082f33",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewSrc}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 17,
              color: "#a3c9c5",
            }}
          >
            <div style={{ display: "flex" }}>nicedream.my.id</div>
            <div style={{ display: "flex", color: "#82ece4" }}>
              Web · Desktop · AI
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
