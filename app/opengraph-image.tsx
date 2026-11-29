
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";

export const alt =
  "Fatima Anani | Full-Stack Developer Portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const colors = {
  canvas: "#F7F1E8",
  surface: "#FFF9F2",
  charcoal: "#292326",
  mulberry: "#8D315D",
  rose: "#C85F7C",
  softRose: "#D99A9E",
  violet: "#6F5091",
  muted: "#74686D",
  border: "#D8CAC3",
};

const nodes = [
  { x: 273, y: 140.4, color: colors.mulberry },
  { x: 441, y: 244.4, color: colors.rose },
  { x: 567, y: 275.6, color: colors.softRose },
  { x: 399, y: 83.2, color: "#D8C5B4" },
];

export default async function Image() {
  /* =========================
     LOAD LOCAL FONTS
  ========================= */

  const [
    spaceGroteskBold,
    manropeRegular,
    manropeSemiBold,
    ibmPlexMonoRegular,
    ibmPlexMonoSemiBold,
  ] = await Promise.all([
    readFile(
      join(process.cwd(), "public/fonts/SpaceGrotesk-Bold.ttf"),
    ),
    readFile(
      join(process.cwd(), "public/fonts/Manrope-Regular.ttf"),
    ),
    readFile(
      join(process.cwd(), "public/fonts/Manrope-SemiBold.ttf"),
    ),
    readFile(
      join(process.cwd(), "public/fonts/IBMPlexMono-Regular.ttf"),
    ),
    readFile(
      join(process.cwd(), "public/fonts/IBMPlexMono-SemiBold.ttf"),
    ),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: colors.canvas,
          padding: 28,
          color: colors.charcoal,
          fontFamily: "Manrope",
          fontWeight: 400,
        }}
      >
        {/* OUTER FRAME */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            border: `1px solid ${colors.border}`,
            borderRadius: 18,
            padding: "24px 36px",
          }}
        >
          {/* HEADER */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `1px solid ${colors.border}`,
              paddingBottom: 18,
              fontFamily: "IBM Plex Mono",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: 20,
                fontWeight: 600,
                gap: 10,
              }}
            >
              fatima.anani

              <svg
                width="14"
                height="14"
                viewBox="0 0 20 20"
              >
                <path
                  d="M10 0 Q11 8 20 10 Q11 12 10 20 Q9 12 0 10 Q9 8 10 0Z"
                  fill={colors.mulberry}
                />
              </svg>
            </div>

            <span
              style={{
                color: colors.muted,
                fontSize: 13,
                letterSpacing: 1.5,
              }}
            >
              PORTFOLIO / 01
            </span>
          </div>

          {/* MAIN CONTENT */}

          <div
            style={{
              display: "flex",
              flex: 1,
              alignItems: "center",
              gap: 24,
            }}
          >
            {/* LEFT SIDE */}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: 480,
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "IBM Plex Mono",
                  fontSize: 19,
                  color: colors.mulberry,
                  marginBottom: 24,
                }}
              >
                {"> hello, i'm fatima._"}
              </span>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  fontFamily: "Space Grotesk",
                  fontSize: 88,
                  fontWeight: 700,
                  lineHeight: 0.98,
                  letterSpacing: -5,
                }}
              >
                <span>Fatima</span>

                <div style={{ display: "flex" }}>
                  Anani
                  <span
                    style={{
                      color: colors.mulberry,
                    }}
                  >
                    .
                  </span>
                </div>
              </div>

              <span
                style={{
                  fontFamily: "Manrope",
                  fontSize: 29,
                  fontWeight: 600,
                  color: colors.mulberry,
                  marginTop: 26,
                  letterSpacing: -0.7,
                }}
              >
                Full-Stack Developer
              </span>

              <span
                style={{
                  fontFamily: "Manrope",
                  fontSize: 18,
                  fontWeight: 400,
                  color: colors.muted,
                  marginTop: 10,
                }}
              >
                Web / Mobile / Applied AI
              </span>
            </div>

            {/* PLAYGROUND */}

            <div
              style={{
                display: "flex",
                position: "relative",
                width: 550,
                height: 410,
                flexShrink: 0,
                background: colors.surface,
                border: `1px solid ${colors.border}`,
                borderRadius: 22,
                overflow: "hidden",
                fontFamily: "IBM Plex Mono",
              }}
            >
              {/* ORIGINAL NETWORK ART */}

              <svg
                width="550"
                height="410"
                viewBox="0 0 700 520"
                preserveAspectRatio="none"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                }}
              >
                {/* NETWORK PATHS */}

                <g
                  fill="none"
                  stroke="#B8A7A8"
                  strokeWidth="1.3"
                  strokeDasharray="5 7"
                  opacity="0.8"
                >
                  <path d="M270 142 C335 140 360 103 410 82" />

                  <path
                    d="M270 142 C335 165 386 213 447 246"
                    stroke={colors.rose}
                  />

                  <path d="M270 142 C245 220 203 278 143 322" />

                  <path d="M143 322 C202 322 242 292 276 255" />

                  <path d="M447 246 C515 249 562 290 579 344" />

                  <path d="M579 344 C602 409 559 454 495 430" />

                  <path d="M495 430 C434 408 401 365 394 342" />

                  <path d="M447 246 C479 186 514 137 510 96" />
                </g>

                {/* LOWER LEFT POLYGON */}

                <g
                  fill="none"
                  stroke="#B76F94"
                  strokeWidth="1.3"
                  opacity="0.8"
                >
                  <polygon points="88,316 116,292 153,299 169,332 148,365 108,370 79,343" />

                  <line x1="88" y1="316" x2="148" y2="365" />

                  <line x1="116" y1="292" x2="108" y2="370" />

                  <line x1="153" y1="299" x2="79" y2="343" />

                  <line x1="88" y1="316" x2="169" y2="332" />
                </g>

                {/* LITTLE GEM */}

                <g
                  fill="none"
                  stroke="#B8A7A8"
                  strokeWidth="1.3"
                >
                  <polygon points="245,260 261,246 283,252 292,272 278,290 255,287 241,275" />

                  <line x1="245" y1="260" x2="278" y2="290" />

                  <line x1="261" y1="246" x2="255" y2="287" />

                  <line x1="283" y1="252" x2="241" y2="275" />
                </g>

                {/* DIAMOND */}

                <g
                  fill="none"
                  stroke="#B76F94"
                  strokeWidth="1.3"
                >
                  <polygon points="523,82 548,127 523,145 498,127" />

                  <line x1="523" y1="82" x2="523" y2="145" />

                  <line x1="498" y1="127" x2="548" y2="127" />

                  <line x1="523" y1="82" x2="498" y2="127" />
                </g>

                {/* STATIC NODES */}

                <circle
                  cx="410"
                  cy="82"
                  r="7"
                  fill="#D8C5B4"
                />

                <circle
                  cx="579"
                  cy="344"
                  r="10"
                  fill={colors.softRose}
                  stroke={colors.rose}
                />

                <circle
                  cx="495"
                  cy="430"
                  r="6"
                  fill={colors.violet}
                />

                {/* NAVIGATION NODES */}

                {nodes.map((node, index) => (
                  <g key={index}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="27"
                      fill={node.color}
                      opacity="0.09"
                    />

                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="20"
                      fill={colors.surface}
                      stroke={node.color}
                      strokeWidth="1.7"
                    />

                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="10"
                      fill={node.color}
                    />
                  </g>
                ))}

                {/* SPARKLES */}

                {[
                  [318, 81],
                  [231, 109],
                  [588, 93],
                  [401, 186],
                  [336, 225],
                  [527, 282],
                  [193, 402],
                ].map(([x, y], index) => (
                  <path
                    key={index}
                    d={`M${x} ${y - 5}
                        Q${x + 1} ${y - 1} ${x + 5} ${y}
                        Q${x + 1} ${y + 1} ${x} ${y + 5}
                        Q${x - 1} ${y + 1} ${x - 5} ${y}
                        Q${x - 1} ${y - 1} ${x} ${y - 5}Z`}
                    fill={
                      index % 2 === 0
                        ? colors.rose
                        : colors.softRose
                    }
                    opacity={index % 2 === 0 ? 0.7 : 0.4}
                  />
                ))}
              </svg>

              {/* MINI TERMINAL */}

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  position: "absolute",
                  top: 20,
                  left: 20,
                  width: 165,
                  padding: 13,
                  border: `1px solid ${colors.border}`,
                  borderRadius: 8,
                  background: "#FDF7F1",
                  boxShadow: "0 8px 24px #29232608",
                  fontFamily: "IBM Plex Mono",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottom: `1px solid ${colors.border}`,
                    paddingBottom: 8,
                    marginBottom: 8,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  TERMINAL

                  <div
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 7,
                      background: colors.rose,
                    }}
                  />
                </div>

                <span
                  style={{
                    color: colors.mulberry,
                    fontSize: 12,
                    marginBottom: 5,
                    lineHeight: 1.3,
                  }}
                >
                  {"> help"}
                </span>

                <span
                  style={{
                    color: colors.muted,
                    fontSize: 10,
                    marginBottom: 7,
                    lineHeight: 1.3,
                  }}
                >
                  available commands:
                </span>

                {[
                  "> projects",
                  "> about",
                  "> contact",
                  "> cv",
                ].map((command) => (
                  <span
                    key={command}
                    style={{
                      fontSize: 12,
                      marginBottom: 5,
                      lineHeight: 1.3,
                    }}
                  >
                    {command}
                  </span>
                ))}

                <span
                  style={{
                    color: colors.mulberry,
                    fontSize: 12,
                    lineHeight: 1.3,
                  }}
                >
                  {"> _"}
                </span>
              </div>

              {/* PROJECTS TOOLTIP */}

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  position: "absolute",
                  left: 245,
                  top: 82,
                  width: 132,
                  padding: 12,
                  background: "#FDF7F1",
                  border: `1px solid ${colors.border}`,
                  borderRadius: 7,
                  boxShadow: "0 8px 24px #29232608",
                  fontFamily: "IBM Plex Mono",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    projects
                  </span>

                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 6,
                      background: colors.rose,
                    }}
                  />
                </div>

                <span
                  style={{
                    fontSize: 11,
                    color: colors.muted,
                    marginTop: 7,
                    lineHeight: 1.5,
                  }}
                >
                  view selected work
                </span>
              </div>

              {/* EXPLORE HINT */}

              <div
                style={{
                  display: "flex",
                  position: "absolute",
                  bottom: 15,
                  right: 15,
                  border: `1px solid ${colors.border}`,
                  borderRadius: 6,
                  padding: "8px 12px",
                  fontFamily: "IBM Plex Mono",
                  fontSize: 11,
                  color: colors.muted,
                }}
              >
                {"> explore _"}
              </div>
            </div>
          </div>

          {/* FOOTER */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: `1px solid ${colors.border}`,
              paddingTop: 18,
              fontFamily: "IBM Plex Mono",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: colors.mulberry,
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              fatimaanani.dev

              <svg
                width="13"
                height="13"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3 13 L13 3 M4 3 H13 V12"
                  fill="none"
                  stroke={colors.mulberry}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <span
              style={{
                color: colors.muted,
                fontSize: 13,
                letterSpacing: 1.2,
              }}
            >
              BEIRUT, LEBANON
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Space Grotesk",
          data: spaceGroteskBold,
          weight: 700,
          style: "normal",
        },
        {
          name: "Manrope",
          data: manropeRegular,
          weight: 400,
          style: "normal",
        },
        {
          name: "Manrope",
          data: manropeSemiBold,
          weight: 600,
          style: "normal",
        },
        {
          name: "IBM Plex Mono",
          data: ibmPlexMonoRegular,
          weight: 400,
          style: "normal",
        },
        {
          name: "IBM Plex Mono",
          data: ibmPlexMonoSemiBold,
          weight: 600,
          style: "normal",
        },
      ],
    },
  );
}
