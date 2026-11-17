# PlateSight Founder Content Verification

Verified directly against both official founder websites (`https://adityaraj.platesight.in/` and `https://gandhaar.platesight.in/`) and stored in `lib/seo/site.ts`, `components/sections/founders.tsx`, `app/about/page.tsx`, and `components/seo/json-ld.tsx`.

## Corrections Applied vs. Legacy Codebase
- Fixed role title from `"Founder"` to **`Co-founder of PlateSight`** for both founders (`about/page.tsx`, `json-ld.tsx`).
- Corrected `"Gandhaar"` (missing surname in `HEAD:json-ld.tsx`) to **`Gandhaar Joshi`**.
- Removed fabricated Wikidata placeholders (`Q_Aditya_Raj_Placeholder`, `Q_Gandhaar_Placeholder`).
- Fixed Aditya Raj's broken LinkedIn URL (`/in/aditya-raj` -> **`https://www.linkedin.com/in/aditya-rajjj/`**).
- Removed fabricated `origin/master` claims attributing `"8K PBR"` / `"sub-1.5MB compression algorithm"` / `"under 200ms"` or mismatched CEO/CTO titles.
- Added genuine portraits (`/images/founders/aditya-raj.webp` and `/images/founders/gandhaar-joshi.webp`) and clickable profile links.

## Verified Profiles

### Aditya Raj — Co-founder of PlateSight
- **Official Profile:** [adityaraj.platesight.in](https://adityaraj.platesight.in/)
- **Verified Socials:** LinkedIn (`https://www.linkedin.com/in/aditya-rajjj/`), Instagram (`https://instagram.com/_a6r3_`)
- **Published Bio:**
  > Aditya works on PlateSight's 3D web experiences and browser-based AR menus, alongside practical AI tools for kitchen operations. He enjoys turning technical ideas into things people can actually use.

### Gandhaar Joshi — Co-founder of PlateSight
- **Official Profile:** [gandhaar.platesight.in](https://gandhaar.platesight.in/)
- **Verified Socials:** LinkedIn (`https://www.linkedin.com/in/gandhaar-joshi/`), GitHub (`https://github.com/gandhaarjoshi412`), Instagram (`https://www.instagram.com/gandhaar.j/`)
- **Published Bio:**
  > Gandhaar works across AR, 3D, AI and automation while studying computer science at MIT-WPU in Pune. At PlateSight, he contributes to the interactive food experiences and 3D model capture behind the product.

## Organization Attribution
- Footer, `/about`, `llms.txt`, and Schema.org `@graph` consistently identify the company as **PlateSight — Co-founded by Aditya Raj and Gandhaar Joshi**.
