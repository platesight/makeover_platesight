import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_APP = path.resolve("app");
const OUT_PUBLIC = path.resolve("public");

// Exact PlateSight Spatial Visor emblem path data derived from app/favicon.ico & 512x512 logo source
function buildEmblemSvg({
    primary = "#1C241E",
    accent = "#8A612B",
    facetHi = "#A87939",
    facetLo = "#5C401B",
    legFold = "#2E3E33",
    size = 180,
    withDarkModeStyle = false,
} = {}) {
    const styleBlock = withDarkModeStyle
        ? `<style>
    .ps-primary { fill: ${primary}; }
    .ps-accent { fill: ${accent}; }
    .ps-facet-hi { fill: ${facetHi}; }
    .ps-facet-lo { fill: ${facetLo}; }
    .ps-leg-fold { fill: ${legFold}; }
    @media (prefers-color-scheme: dark) {
      .ps-primary { fill: #DFC295; }
      .ps-accent { fill: #DFC295; }
      .ps-facet-hi { fill: #EFE0C4; }
      .ps-facet-lo { fill: #8A612B; }
      .ps-leg-fold { fill: #EFE0C4; fill-opacity: 0.35; }
    }
  </style>`
        : "";

    const pCls = withDarkModeStyle ? `class="ps-primary"` : `fill="${primary}"`;
    const aCls = withDarkModeStyle ? `class="ps-accent"` : `fill="${accent}"`;
    const hiCls = withDarkModeStyle ? `class="ps-facet-hi"` : `fill="${facetHi}"`;
    const loCls = withDarkModeStyle ? `class="ps-facet-lo"` : `fill="${facetLo}"`;
    const foldCls = withDarkModeStyle ? `class="ps-leg-fold"` : `fill="${legFold}"`;

    // Centered vertically in 180x180 square canvas (emblem is 180x136 -> offset y=22)
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="${size}" height="${size}" fill="none">
  ${styleBlock}
  <g transform="translate(0 22)">
    <!-- Brow triangles & center bar -->
    <polygon points="25.5,20.5 56.5,3 56.5,20.5" ${aCls}/>
    <rect x="63" y="14.5" width="54" height="6" rx="1" ${pCls}/>
    <polygon points="123.5,3 154.5,20.5 123.5,20.5" ${aCls}/>

    <!-- Side spatial tabs -->
    <polygon points="10.5,34.5 6.5,34.5 2.5,42 2.5,62.5 6.5,67.5 10.5,67.5" ${pCls}/>
    <polygon points="169.5,34.5 173.5,34.5 177.5,42 177.5,62.5 173.5,67.5 169.5,67.5" ${pCls}/>

    <!-- Spatial Visor Frame (outer + inner bridge cutout via evenodd) -->
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      ${pCls}
      d="M 32.5 25.5 H 147.5 A 17 17 0 0 1 164.5 42.5 V 70.5 A 17 17 0 0 1 147.5 87.5 H 115.5 C 108.5 87.5 106 84 102.5 78.5 C 99 73 95.5 71.5 90 71.5 C 84.5 71.5 81 73 77.5 78.5 C 74 84 71.5 87.5 64.5 87.5 H 32.5 A 17 17 0 0 1 15.5 70.5 V 42.5 A 17 17 0 0 1 32.5 25.5 Z M 32.5 32.5 A 10 10 0 0 0 22.5 42.5 V 70.5 A 10 10 0 0 0 32.5 80.5 H 64.5 C 68.5 80.5 70 78.5 72.5 74.5 C 76.5 68 81.5 64.5 90 64.5 C 98.5 64.5 103.5 68 107.5 74.5 C 110 78.5 111.5 80.5 115.5 80.5 H 147.5 A 10 10 0 0 0 157.5 70.5 V 42.5 A 10 10 0 0 0 147.5 32.5 Z"
    />

    <!-- Right inner lens reflection bar -->
    <rect x="138.5" y="32.5" width="6" height="48" ${aCls}/>

    <!-- Left folded ribbon leg -->
    <polygon points="31.5,92.5 49.5,105.5 49.5,115.5 64.5,127.5 64.5,98.5 69.5,94.5 69.5,132.5 31.5,132.5" ${pCls}/>
    <polygon points="31.5,132.5 49.5,115.5 69.5,132.5" ${foldCls}/>

    <!-- Right faceted diamond anchor -->
    <polygon points="130,91.5 151,112.5 130,133.5 109,112.5" ${aCls}/>
    <polygon points="130,91.5 151,112.5 130,112.5" ${hiCls}/>
    <polygon points="109,112.5 130,112.5 130,133.5" ${loCls}/>
  </g>
</svg>`;
}

function buildSquircleBadgeSvg(size = 512, insetScale = 0.7) {
    const cx = size / 2;
    const emblemTarget = size * insetScale;
    const s = emblemTarget / 180;
    const tx = cx - 90 * s;
    const ty = cx - 68 * s;
    const rx = Math.round(size * 0.22);

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" fill="none">
  <rect width="${size}" height="${size}" rx="${rx}" fill="#18201B"/>
  <rect x="1.5" y="1.5" width="${size - 3}" height="${size - 3}" rx="${rx - 1.5}" stroke="#DFC295" stroke-opacity="0.22" stroke-width="2"/>
  <g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s.toFixed(4)})">
    <polygon points="25.5,20.5 56.5,3 56.5,20.5" fill="#EFE0C4"/>
    <rect x="63" y="14.5" width="54" height="6" rx="1" fill="#DFC295"/>
    <polygon points="123.5,3 154.5,20.5 123.5,20.5" fill="#EFE0C4"/>
    <polygon points="10.5,34.5 6.5,34.5 2.5,42 2.5,62.5 6.5,67.5 10.5,67.5" fill="#DFC295"/>
    <polygon points="169.5,34.5 173.5,34.5 177.5,42 177.5,62.5 173.5,67.5 169.5,67.5" fill="#DFC295"/>
    <path fill-rule="evenodd" clip-rule="evenodd" fill="#DFC295"
      d="M 32.5 25.5 H 147.5 A 17 17 0 0 1 164.5 42.5 V 70.5 A 17 17 0 0 1 147.5 87.5 H 115.5 C 108.5 87.5 106 84 102.5 78.5 C 99 73 95.5 71.5 90 71.5 C 84.5 71.5 81 73 77.5 78.5 C 74 84 71.5 87.5 64.5 87.5 H 32.5 A 17 17 0 0 1 15.5 70.5 V 42.5 A 17 17 0 0 1 32.5 25.5 Z M 32.5 32.5 A 10 10 0 0 0 22.5 42.5 V 70.5 A 10 10 0 0 0 32.5 80.5 H 64.5 C 68.5 80.5 70 78.5 72.5 74.5 C 76.5 68 81.5 64.5 90 64.5 C 98.5 64.5 103.5 68 107.5 74.5 C 110 78.5 111.5 80.5 115.5 80.5 H 147.5 A 10 10 0 0 0 157.5 70.5 V 42.5 A 10 10 0 0 0 147.5 32.5 Z"
    />
    <rect x="138.5" y="32.5" width="6" height="48" fill="#EFE0C4"/>
    <polygon points="31.5,92.5 49.5,105.5 49.5,115.5 64.5,127.5 64.5,98.5 69.5,94.5 69.5,132.5 31.5,132.5" fill="#DFC295"/>
    <polygon points="31.5,132.5 49.5,115.5 69.5,132.5" fill="#EFE0C4" fill-opacity="0.35"/>
    <polygon points="130,91.5 151,112.5 130,133.5 109,112.5" fill="#DFC295"/>
    <polygon points="130,91.5 151,112.5 130,112.5" fill="#EFE0C4"/>
    <polygon points="109,112.5 130,112.5 130,133.5" fill="#8A612B"/>
  </g>
</svg>`;
}

// Wrap PNG chunks cleanly into a valid multi-resolution Windows .ico container
function packIco(pngBuffersWithSizes) {
    const count = pngBuffersWithSizes.length;
    const header = Buffer.alloc(6);
    header.writeUInt16LE(0, 0);
    header.writeUInt16LE(1, 2);
    header.writeUInt16LE(count, 4);

    let offset = 6 + count * 16;
    const entries = [];
    const chunks = [];

    for (const { size, buf } of pngBuffersWithSizes) {
        const entry = Buffer.alloc(16);
        entry.writeUInt8(size >= 256 ? 0 : size, 0);
        entry.writeUInt8(size >= 256 ? 0 : size, 1);
        entry.writeUInt8(0, 2);
        entry.writeUInt8(0, 3);
        entry.writeUInt16LE(1, 4);
        entry.writeUInt16LE(32, 6);
        entry.writeUInt32LE(buf.length, 8);
        entry.writeUInt32LE(offset, 12);
        offset += buf.length;
        entries.push(entry);
        chunks.push(buf);
    }

    return Buffer.concat([header, ...entries, ...chunks]);
}

async function main() {
    // 1. app/icon.svg (transparent adaptive modern favicon)
    const iconSvg = buildEmblemSvg({ withDarkModeStyle: true, size: 180 });
    fs.writeFileSync(path.join(OUT_APP, "icon.svg"), iconSvg, "utf8");

    // 2. public/logo.png (100% transparent 512x512 light-theme spatial visor emblem)
    const transparentEmblemSvg = buildEmblemSvg({ withDarkModeStyle: false, size: 512 });
    await sharp(Buffer.from(transparentEmblemSvg))
        .resize(512, 512)
        .png({ compressionLevel: 9 })
        .toFile(path.join(OUT_PUBLIC, "logo.png"));

    // 3. app/apple-icon.png (180x180 opaque #18201B iOS home icon)
    const appleSvg = buildSquircleBadgeSvg(180, 0.64).replace(/rx="[^"]+"/, 'rx="0"');
    await sharp(Buffer.from(appleSvg))
        .resize(180, 180)
        .png({ compressionLevel: 9 })
        .toFile(path.join(OUT_APP, "apple-icon.png"));

    // 4. public/icon-192.png & public/icon-512.png (manifest maskable icons)
    await sharp(Buffer.from(buildSquircleBadgeSvg(192, 0.62)))
        .resize(192, 192)
        .png({ compressionLevel: 9 })
        .toFile(path.join(OUT_PUBLIC, "icon-192.png"));
    await sharp(Buffer.from(buildSquircleBadgeSvg(512, 0.58)))
        .resize(512, 512)
        .png({ compressionLevel: 9 })
        .toFile(path.join(OUT_PUBLIC, "icon-512.png"));

    // 5. app/favicon.ico (crisp 16, 32, 48 PNG-packed ICO on transparent-corner cinema squircle)
    const icoFrames = [];
    for (const sz of [16, 32, 48]) {
        const frameBuf = await sharp(Buffer.from(buildSquircleBadgeSvg(sz * 4, 0.72)))
            .resize(sz, sz)
            .png({ compressionLevel: 9 })
            .toBuffer();
        icoFrames.push({ size: sz, buf: frameBuf });
    }
    fs.writeFileSync(path.join(OUT_APP, "favicon.ico"), packIco(icoFrames));

    // 6. public/og-image.png (1200x630 Warm Mineral Atelier card with official logo + sunlit garden dining card)
    const ogPhotoBuf = await sharp(path.join(OUT_PUBLIC, "images/hero-restaurant-garden.webp"))
        .resize(420, 510, { fit: "cover", position: "center" })
        .png()
        .toBuffer();

    const ogBaseSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="#F6F2EB"/>
  <rect x="708" y="48" width="444" height="534" rx="34" fill="#18201B"/>
  <g transform="translate(88 76)">
    <g transform="scale(0.32)">
      <polygon points="25.5,20.5 56.5,3 56.5,20.5" fill="#8A612B"/>
      <rect x="63" y="14.5" width="54" height="6" rx="1" fill="#1C241E"/>
      <polygon points="123.5,3 154.5,20.5 123.5,20.5" fill="#8A612B"/>
      <polygon points="10.5,34.5 6.5,34.5 2.5,42 2.5,62.5 6.5,67.5 10.5,67.5" fill="#1C241E"/>
      <polygon points="169.5,34.5 173.5,34.5 177.5,42 177.5,62.5 173.5,67.5 169.5,67.5" fill="#1C241E"/>
      <path fill-rule="evenodd" clip-rule="evenodd" fill="#1C241E"
        d="M 32.5 25.5 H 147.5 A 17 17 0 0 1 164.5 42.5 V 70.5 A 17 17 0 0 1 147.5 87.5 H 115.5 C 108.5 87.5 106 84 102.5 78.5 C 99 73 95.5 71.5 90 71.5 C 84.5 71.5 81 73 77.5 78.5 C 74 84 71.5 87.5 64.5 87.5 H 32.5 A 17 17 0 0 1 15.5 70.5 V 42.5 A 17 17 0 0 1 32.5 25.5 Z M 32.5 32.5 A 10 10 0 0 0 22.5 42.5 V 70.5 A 10 10 0 0 0 32.5 80.5 H 64.5 C 68.5 80.5 70 78.5 72.5 74.5 C 76.5 68 81.5 64.5 90 64.5 C 98.5 64.5 103.5 68 107.5 74.5 C 110 78.5 111.5 80.5 115.5 80.5 H 147.5 A 10 10 0 0 0 157.5 70.5 V 42.5 A 10 10 0 0 0 147.5 32.5 Z"
      />
      <rect x="138.5" y="32.5" width="6" height="48" fill="#8A612B"/>
      <polygon points="31.5,92.5 49.5,105.5 49.5,115.5 64.5,127.5 64.5,98.5 69.5,94.5 69.5,132.5 31.5,132.5" fill="#1C241E"/>
      <polygon points="130,91.5 151,112.5 130,133.5 109,112.5" fill="#8A612B"/>
    </g>
    <text x="74" y="34" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="30" font-weight="600" fill="#1C241E" letter-spacing="-0.6">PlateSight</text>
  </g>
  <text x="88" y="210" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="20" font-weight="500" fill="#8A612B">3D &amp; AR Menus for Restaurants · Pune</text>
  <text x="88" y="294" font-family="Georgia, 'Times New Roman', serif" font-size="68" font-weight="500" fill="#1C241E">See the dish</text>
  <text x="88" y="372" font-family="Georgia, 'Times New Roman', serif" font-size="68" font-weight="500" fill="#1C241E">before it arrives.</text>
  <text x="88" y="446" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="25" fill="#4E564E">Interactive 3D food previews &amp; native mobile AR</text>
  <text x="88" y="482" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="25" fill="#4E564E">straight from your browser, zero app download.</text>
  <rect x="88" y="528" width="430" height="44" rx="22" fill="#ECE5D8"/>
  <text x="112" y="556" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="18" font-weight="600" fill="#1F3026">platesight.in  ·  WebAR · 3D Menus · Waste AI</text>
</svg>`;

    const roundedMask = Buffer.from(
        `<svg width="420" height="510"><rect x="0" y="0" width="420" height="510" rx="24" fill="#fff"/></svg>`
    );
    const maskedOgPhoto = await sharp(ogPhotoBuf)
        .composite([{ input: roundedMask, blend: "dest-in" }])
        .png()
        .toBuffer();

    await sharp(Buffer.from(ogBaseSvg))
        .composite([{ input: maskedOgPhoto, left: 720, top: 60 }])
        .png({ compressionLevel: 9 })
        .toFile(path.join(OUT_PUBLIC, "og-image.png"));

    // 7. Convert 233 KB pinkmonster.jpg -> lightweight 640x640 pinkmonster.webp
    const monsterJpg = path.join(OUT_PUBLIC, "images/dishes/pinkmonster.jpg");
    if (fs.existsSync(monsterJpg)) {
        await sharp(monsterJpg)
            .resize(640, 640, { fit: "cover" })
            .webp({ quality: 82 })
            .toFile(path.join(OUT_PUBLIC, "images/dishes/pinkmonster.webp"));
        fs.unlinkSync(monsterJpg);
    }

    // 8. Remove unused duplicates (pasta.webp & raw 29.9 MB unoptimized pinkmonstermodel.glb already backed up on checkpoint branch)
    for (const rel of ["public/images/dishes/pasta.webp", "public/models/pinkmonstermodel.glb"]) {
        const p = path.resolve(rel);
        if (fs.existsSync(p)) {
            fs.unlinkSync(p);
            console.log("Removed unused asset:", rel);
        }
    }

    console.log("Brand icons, manifest PNGs, OG card, and WebP dish asset optimization complete.");
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
