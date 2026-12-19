import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const GLYPHS: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['01110', '10001', '00001', '00110', '00001', '10001', '01110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  '.': ['00', '00', '00', '00', '00', '11', '11'],
};

function dotMatrixDataUri(
  text: string,
  opts: { pitch: number; onR: number; offR: number; color: string; offOpacity: number }
) {
  const { pitch, onR, offR, color, offOpacity } = opts;
  const circles: string[] = [];
  const chars = [...text];
  let ox = pitch / 2;
  let rows = 7;

  chars.forEach((ch, idx) => {
    const g = GLYPHS[ch];
    if (!g) return;
    rows = g.length;
    for (let r = 0; r < g.length; r++) {
      for (let c = 0; c < g[r].length; c++) {
        const on = g[r][c] === '1';
        const cx = (ox + c * pitch).toFixed(2);
        const cy = (pitch / 2 + r * pitch).toFixed(2);
        circles.push(
          `<circle cx="${cx}" cy="${cy}" r="${on ? onR : offR}" fill="${color}"${on ? '' : ` opacity="${offOpacity}"`}/>`
        );
      }
    }
    ox += g[0].length * pitch + (idx < chars.length - 1 ? pitch : 0);
  });

  const width = Math.ceil(ox - pitch / 2);
  const height = Math.ceil(rows * pitch);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${circles.join('')}</svg>`;
  return {
    src: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`,
    width,
    height,
  };
}

function dotPatternDataUri(bg: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <rect width="24" height="24" fill="${bg}"/>
    <circle cx="1" cy="1" r="1.05" fill="#111110" opacity="0.09"/>
    <circle cx="9" cy="1" r="0.8" fill="#111110" opacity="0.045"/>
    <circle cx="17" cy="1" r="0.8" fill="#111110" opacity="0.045"/>
    <circle cx="1" cy="9" r="0.8" fill="#111110" opacity="0.045"/>
    <circle cx="9" cy="9" r="0.8" fill="#111110" opacity="0.045"/>
    <circle cx="17" cy="9" r="0.8" fill="#111110" opacity="0.045"/>
    <circle cx="1" cy="17" r="0.8" fill="#111110" opacity="0.045"/>
    <circle cx="9" cy="17" r="0.8" fill="#111110" opacity="0.045"/>
    <circle cx="17" cy="17" r="0.8" fill="#111110" opacity="0.045"/>
  </svg>`;
  return `url("data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}")`;
}

const fontCache = new Map<string, ArrayBuffer>();

async function loadGoogleFontSubset(family: string, weight: number, text: string): Promise<ArrayBuffer> {
  const uniqueChars = [...new Set([...text])].sort().join('');
  const key = `${family}:${weight}:${uniqueChars}`;
  const cached = fontCache.get(key);
  if (cached) return cached;

  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(uniqueChars)}`;
  const cssRes = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/4.0' },
  });
  if (!cssRes.ok) {
    throw new Error(`Failed to fetch Google Fonts CSS for ${family}: ${cssRes.status}`);
  }
  const css = await cssRes.text();
  const match = css.match(/src:\s*url\(([^)]+)\)\s*format\('truetype'\)/);
  if (!match) {
    throw new Error(`No truetype font URL found in CSS for ${family}`);
  }
  const fontRes = await fetch(match[1]);
  if (!fontRes.ok) {
    throw new Error(`Failed to fetch font binary for ${family}: ${fontRes.status}`);
  }
  const buf = await fontRes.arrayBuffer();
  fontCache.set(key, buf);
  return buf;
}

export interface PostOgInput {
  index: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  host: string;
  path: string;
}

export async function renderPostOgPng(input: PostOgInput): Promise<Uint8Array> {
  const monoText = `NinePointEight m/s² ${input.date} ${input.tags.map((t) => `#${t}`).join(' ')} ${input.host}${input.path} →`;
  const serifText = `${input.title} ${input.description} 阅读全文`;

  const [serifReg, serifBold, monoReg, monoBold] = await Promise.all([
    loadGoogleFontSubset('Noto Serif SC', 400, serifText),
    loadGoogleFontSubset('Noto Serif SC', 700, serifText),
    loadGoogleFontSubset('JetBrains Mono', 400, monoText),
    loadGoogleFontSubset('JetBrains Mono', 700, monoText),
  ]);

  const brandDots = dotMatrixDataUri('9.8', {
    pitch: 6.2,
    onR: 2.35,
    offR: 1.7,
    color: '#111110',
    offOpacity: 0.14,
  });

  const idxDots = dotMatrixDataUri(input.index, {
    pitch: 4.4,
    onR: 1.7,
    offR: 1.2,
    color: '#111110',
    offOpacity: 0.14,
  });

  const titleSize = input.title.length > 22 ? 48 : input.title.length > 14 ? 54 : 64;
  const paperBg = dotPatternDataUri('#f3f3ee');
  const bandBg = dotPatternDataUri('#eaeae3');

  const element = {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#f3f3ee',
        backgroundImage: paperBg,
        color: '#111110',
        fontFamily: 'Noto Serif SC',
      },
      children: [
        // Top stepped paper band (matches site top-nav D8)
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '28px 72px',
              backgroundColor: '#eaeae3',
              backgroundImage: bandBg,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex', alignItems: 'flex-end', gap: '16px' },
                  children: [
                    {
                      type: 'img',
                      props: {
                        src: brandDots.src,
                        width: brandDots.width,
                        height: brandDots.height,
                      },
                    },
                    {
                      type: 'span',
                      props: {
                        style: {
                          fontFamily: 'JetBrains Mono',
                          fontSize: '20px',
                          fontWeight: 700,
                          color: '#64645d',
                          lineHeight: 1,
                          paddingBottom: '2px',
                        },
                        children: 'm/s²',
                      },
                    },
                  ],
                },
              },
              {
                type: 'span',
                props: {
                  style: {
                    fontFamily: 'JetBrains Mono',
                    fontSize: '20px',
                    fontWeight: 700,
                    color: '#2c2c29',
                    letterSpacing: '0.02em',
                  },
                  children: 'NinePointEight',
                },
              },
            ],
          },
        },

        // Center content area
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              flex: 1,
              padding: '40px 72px 44px',
              gap: '22px',
            },
            children: [
              // Meta row: dot-matrix index + date + tags
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px',
                  },
                  children: [
                    {
                      type: 'img',
                      props: {
                        src: idxDots.src,
                        width: idxDots.width,
                        height: idxDots.height,
                      },
                    },
                    {
                      type: 'span',
                      props: {
                        style: {
                          fontFamily: 'JetBrains Mono',
                          fontSize: '20px',
                          fontWeight: 400,
                          color: '#64645d',
                        },
                        children: input.date,
                      },
                    },
                    ...input.tags.slice(0, 4).map((tag) => ({
                      type: 'span',
                      props: {
                        style: {
                          fontFamily: 'JetBrains Mono',
                          fontSize: '19px',
                          fontWeight: 400,
                          color: '#64645d',
                        },
                        children: `#${tag}`,
                      },
                    })),
                  ],
                },
              },

              // Post Title
              {
                type: 'div',
                props: {
                  style: {
                    fontFamily: 'Noto Serif SC',
                    fontSize: `${titleSize}px`,
                    fontWeight: 700,
                    lineHeight: 1.24,
                    letterSpacing: '-0.015em',
                    color: '#111110',
                  },
                  children: input.title,
                },
              },

              // Dotted rule
              {
                type: 'div',
                props: {
                  style: {
                    width: '100%',
                    height: '2px',
                    borderBottom: '2px dotted rgba(17, 17, 16, 0.28)',
                  },
                },
              },

              // Post Description
              {
                type: 'div',
                props: {
                  style: {
                    fontFamily: 'Noto Serif SC',
                    fontSize: '27px',
                    fontWeight: 400,
                    lineHeight: 1.65,
                    color: '#2c2c29',
                    maxWidth: '980px',
                  },
                  children: input.description,
                },
              },
            ],
          },
        },

        // Bottom stepped paper band (matches site footer D8)
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '22px 72px',
              backgroundColor: '#eaeae3',
              backgroundImage: bandBg,
            },
            children: [
              {
                type: 'span',
                props: {
                  style: {
                    fontFamily: 'JetBrains Mono',
                    fontSize: '18px',
                    fontWeight: 400,
                    color: '#64645d',
                  },
                  children: `${input.host}${input.path}`,
                },
              },
              {
                type: 'span',
                props: {
                  style: {
                    fontFamily: 'Noto Serif SC',
                    fontSize: '18px',
                    fontWeight: 400,
                    color: '#2c2c29',
                  },
                  children: '阅读全文 →',
                },
              },
            ],
          },
        },
      ],
    },
  };

  const svg = await satori(element as any, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Noto Serif SC', data: serifReg, weight: 400, style: 'normal' },
      { name: 'Noto Serif SC', data: serifBold, weight: 700, style: 'normal' },
      { name: 'JetBrains Mono', data: monoReg, weight: 400, style: 'normal' },
      { name: 'JetBrains Mono', data: monoBold, weight: 700, style: 'normal' },
    ],
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
  });
  return resvg.render().asPng();
}

export async function renderSiteOgPng(host: string): Promise<Uint8Array> {
  const monoText = `${host} m/s² © 2026 NinePointEight llms.txt · RSS`;
  const serifText = 'NinePointEight';

  const [serifBold, monoReg, monoBold] = await Promise.all([
    loadGoogleFontSubset('Noto Serif SC', 700, serifText),
    loadGoogleFontSubset('JetBrains Mono', 400, monoText),
    loadGoogleFontSubset('JetBrains Mono', 700, monoText),
  ]);

  const brandDots = dotMatrixDataUri('9.8', {
    pitch: 22,
    onR: 8.4,
    offR: 6.1,
    color: '#111110',
    offOpacity: 0.14,
  });

  const moonGrid = [
    '0011000',
    '0110000',
    '1110000',
    '1110000',
    '1111001',
    '0111110',
    '0011100',
  ];
  const mPitch = 6.2;
  const moonCircles: string[] = [];
  for (let r = 0; r < moonGrid.length; r++) {
    for (let c = 0; c < moonGrid[r].length; c++) {
      const on = moonGrid[r][c] === '1';
      moonCircles.push(
        `<circle cx="${(mPitch / 2 + c * mPitch).toFixed(2)}" cy="${(mPitch / 2 + r * mPitch).toFixed(2)}" r="${on ? 2.35 : 1.7}" fill="#111110"${on ? '' : ' opacity="0.14"'}/>`
      );
    }
  }
  const moonSize = Math.ceil(moonGrid.length * mPitch);
  const moonSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${moonSize}" height="${moonSize}" viewBox="0 0 ${moonSize} ${moonSize}">${moonCircles.join('')}</svg>`;
  const moonSrc = `data:image/svg+xml;base64,${Buffer.from(moonSvg).toString('base64')}`;

  const paperBg = dotPatternDataUri('#f3f3ee');
  const bandBg = dotPatternDataUri('#eaeae3');

  const element = {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#f3f3ee',
        backgroundImage: paperBg,
        color: '#111110',
        fontFamily: 'Noto Serif SC',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '28px 72px',
              backgroundColor: '#eaeae3',
              backgroundImage: bandBg,
            },
            children: [
              {
                type: 'span',
                props: {
                  style: {
                    fontFamily: 'JetBrains Mono',
                    fontSize: '22px',
                    fontWeight: 400,
                    color: '#2c2c29',
                  },
                  children: host,
                },
              },
              {
                type: 'img',
                props: { src: moonSrc, width: moonSize, height: moonSize },
              },
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              flex: 1,
              padding: '36px 72px',
              gap: '32px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex', alignItems: 'flex-end', gap: '28px' },
                  children: [
                    {
                      type: 'img',
                      props: { src: brandDots.src, width: brandDots.width, height: brandDots.height },
                    },
                    {
                      type: 'span',
                      props: {
                        style: {
                          fontFamily: 'JetBrains Mono',
                          fontSize: '42px',
                          fontWeight: 700,
                          color: '#64645d',
                          lineHeight: 1,
                          paddingBottom: '6px',
                        },
                        children: 'm/s²',
                      },
                    },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    width: '100%',
                    height: '2px',
                    borderBottom: '2px dotted rgba(17, 17, 16, 0.28)',
                  },
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    fontFamily: 'Noto Serif SC',
                    fontSize: '38px',
                    fontWeight: 700,
                    color: '#111110',
                    letterSpacing: '-0.01em',
                  },
                  children: 'NinePointEight',
                },
              },
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '22px 72px',
              backgroundColor: '#eaeae3',
              backgroundImage: bandBg,
            },
            children: [
              {
                type: 'span',
                props: {
                  style: {
                    fontFamily: 'JetBrains Mono',
                    fontSize: '18px',
                    fontWeight: 400,
                    color: '#64645d',
                  },
                  children: '© 2026 NinePointEight',
                },
              },
              {
                type: 'span',
                props: {
                  style: {
                    fontFamily: 'JetBrains Mono',
                    fontSize: '18px',
                    fontWeight: 400,
                    color: '#2c2c29',
                  },
                  children: 'llms.txt · RSS',
                },
              },
            ],
          },
        },
      ],
    },
  };

  const svg = await satori(element as any, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Noto Serif SC', data: serifBold, weight: 700, style: 'normal' },
      { name: 'JetBrains Mono', data: monoReg, weight: 400, style: 'normal' },
      { name: 'JetBrains Mono', data: monoBold, weight: 700, style: 'normal' },
    ],
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
  });
  return resvg.render().asPng();
}
