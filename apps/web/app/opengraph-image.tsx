import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const OpengraphImage = () =>
    new ImageResponse(
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: 96,
                gap: 20,
                background: "#171313",
                color: "#dcd8d8",
            }}
        >
            <div style={{ fontSize: 96, letterSpacing: -3 }}>{site.name}</div>
            <div style={{ fontSize: 44, color: "#a39f9f" }}>{site.headline}</div>
            <div style={{ fontSize: 32, color: "#a39f9f", marginTop: 40 }}>uzairzahari.com</div>
        </div>,
        size
    );

export default OpengraphImage;
