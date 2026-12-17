import React from "react";
import { ImageResponse } from "next/og";
import { readFileSync, writeFileSync } from "node:fs";
import { origin, profile, socialRoles } from "../content/site";

export async function generateImages() {
  const font = readFileSync("scripts/lora-medium.ttf");
  const avatar = readFileSync("scripts/dukedotsol.jpg").toString("base64");
  const domain = new URL(origin).hostname;
  for (const variant of ["site", "cv"] as const) {
    const image = new ImageResponse(
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: 96,
          width: "100%",
          height: "100%",
          background: "#fafaf7",
          color: "#5e5e5a",
          fontFamily: "Lora",
          fontWeight: 500,
        }}
      >
        <div
          style={{
            fontSize: 64,
            letterSpacing: "-0.01em",
            lineHeight: 1.1,
            color: "#111",
          }}
        >
          {profile.name}
        </div>
        <div style={{ fontSize: 36, marginTop: 24 }}>{socialRoles}</div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: "auto",
            fontSize: 28,
          }}
        >
          {/* next/og renders this local photo directly into the preview. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/jpeg;base64,${avatar}`}
            alt=""
            width={64}
            height={64}
            style={{ borderRadius: "50%", marginRight: 16 }}
          />
          {variant === "cv" ? domain + "/cv" : domain}
        </div>
      </div>,
      {
        width: 1200,
        height: 630,
        fonts: [{ name: "Lora", data: font, weight: 500 }],
      },
    );
    writeFileSync(
      variant === "cv" ? "public/cv-og.png" : "public/og.png",
      Buffer.from(await image.arrayBuffer()),
    );
  }
}
