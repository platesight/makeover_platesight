# Generative Engine Optimization (GEO) Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Boost PlateSight's visibility and citation probability in AI search engines (ChatGPT, Perplexity, Claude, Gemini) by implementing structured "Quick Answer" definition-leads and updating author schema credentials.

**Architecture:** We will create a reusable React component (`QuickAnswer`) styled in alignment with the minimalist true-black/gold design language to house 40-80 word definition-lead answers and citable highlights. We will then insert this component on the Homepage, 3D Menu Page, AR Menu Page, and Services Page, and update the JSON-LD schemas to represent typed co-founder `Person` credentials.

**Tech Stack:** Next.js 16, TypeScript, Tailwind CSS, JSON-LD Schema.

---

### Task 1: Create QuickAnswer Component

**Files:**
- Create: `components/seo/quick-answer.tsx`

**Step 1: Write minimal component code**

Create a clean, responsive, and minimalist Component with proper styling:
```tsx
import { ReactNode } from "react";

interface QuickAnswerProps {
    title?: string;
    answer: string;
    highlights?: string[];
}

export function QuickAnswer({ title = "Quick Answer", answer, highlights }: QuickAnswerProps) {
    return (
        <div className="rounded-2xl border border-white/10 bg-zinc-950/40 p-6 md:p-8 mb-12 max-w-4xl mx-auto backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-saffron" />
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-mono tracking-widest text-saffron uppercase font-semibold">
                        {title}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-saffron/40" />
                    <span className="text-xs font-mono text-muted-foreground">AI-Optimized Overview</span>
                </div>
                <p className="text-sm md:text-base text-bone font-medium leading-relaxed">
                    {answer}
                </p>
                {highlights && highlights.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 pt-4 border-t border-white/5">
                        {highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-saffron shrink-0" />
                                <span>{highlight}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
```

**Step 2: Commit**
```bash
git add components/seo/quick-answer.tsx
git commit -m "feat: add QuickAnswer GEO component"
```

---

### Task 2: Integrate QuickAnswer on Homepage

**Files:**
- Modify: `app/page.tsx`

**Step 1: Update code to import and render QuickAnswer**
Add the `QuickAnswer` block right below `<Hero />` and before `<HowItWorks />`:
```tsx
import { QuickAnswer } from "@/components/seo/quick-answer";
import { Container } from "@/components/ui/container";

// Inside Home component, between <Hero /> and <HowItWorks />
<Container className="pt-12 md:pt-20">
    <QuickAnswer
        title="Quick Answer: What is PlateSight?"
        answer="PlateSight is an augmented reality (AR) and 3D web development studio that helps restaurants increase average order values by 15% to 25% and reduce order return rates by 25% to 35%. We design custom, app-free WebAR menus and 3D interactive food visualization tools accessible via QR code scans in Pune, Mumbai, and Sambhaji Nagar, India."
        highlights={[
            "App-free: works in mobile Chrome/Safari in under 3 seconds.",
            "Visual ordering: elevates average ticket size by up to 25%.",
            "Local targeting: serves restaurants in Pune, Mumbai, and Sambhaji Nagar.",
            "Tech stack: built on Next.js, WebGL, and optimized 3D models (< 4 MB)."
        ]}
    />
</Container>
```

**Step 2: Commit**
```bash
git add app/page.tsx
git commit -m "feat: integrate QuickAnswer on home page"
```

---

### Task 3: Integrate QuickAnswer on 3D Restaurant Menu Page

**Files:**
- Modify: `app/3d-restaurant-menu/page.tsx`

**Step 1: Update code to import and render QuickAnswer**
Add the `QuickAnswer` block right below the heading block in the container:
```tsx
import { QuickAnswer } from "@/components/seo/quick-answer";

// Inside ThreeDMenuPage, after the first heading container
<QuickAnswer
    title="Quick Answer: What is a 3D restaurant menu?"
    answer="A 3D restaurant menu is an interactive digital showcase that lets customers rotate, zoom, and inspect photorealistic dish models on a restaurant's website. Compared to flat text or PDF menus, 3D menus increase consumer purchase intent by 40% and overall order confidence, resulting in higher transaction values."
    highlights={[
        "Interactive: rotate and inspect food dishes from all angles.",
        "Increase value: boosts average order values by up to 25%.",
        "Optimized: 3D models load fast on mobile devices (< 4 MB).",
        "Integration: embeds into existing POS and digital menu systems."
    ]}
/>
```

**Step 2: Commit**
```bash
git add app/3d-restaurant-menu/page.tsx
git commit -m "feat: integrate QuickAnswer on 3D menu page"
```

---

### Task 4: Integrate QuickAnswer on AR Menu Page

**Files:**
- Modify: `app/ar-menu-for-restaurants/page.tsx`

**Step 1: Update code to import and render QuickAnswer**
Add the `QuickAnswer` block right below the heading block in the container:
```tsx
import { QuickAnswer } from "@/components/seo/quick-answer";

// Inside ARMenuPage, after the first heading container
<QuickAnswer
    title="Quick Answer: How do AR menus benefit restaurants?"
    answer="Augmented Reality (AR) menus let customers project life-sized, 1:1 scale 3D models of restaurant dishes directly onto their physical dining tables. Accessible via a simple QR code scan without app downloads, WebAR menus drive 20% to 35% higher selection rates for premium and unfamiliar menu items."
    highlights={[
        "No app download: scans QR code to view live in browser.",
        "Saves waitstaff time: answers portion size and appearance questions.",
        "High performance: optimized to load under 3 seconds over 4G.",
        "Social sharing: increases user-generated content and brand buzz."
    ]}
/>
```

**Step 2: Commit**
```bash
git add app/ar-menu-for-restaurants/page.tsx
git commit -m "feat: integrate QuickAnswer on AR menu page"
```

---

### Task 5: Integrate QuickAnswer on Services Page

**Files:**
- Modify: `app/services/page.tsx`

**Step 1: Update code to import and render QuickAnswer**
Add a `<Container>` wrapping the `<QuickAnswer />` block, placed before `<Services />`:
```tsx
import { QuickAnswer } from "@/components/seo/quick-answer";
import { Container } from "@/components/ui/container";

// Inside ServicesPage, above <Services />
<Container className="pt-24 -mb-12 md:pt-44 md:-mb-24 relative z-10">
    <QuickAnswer
        title="Quick Answer: What services does PlateSight provide?"
        answer="PlateSight provides interactive 3D restaurant menu development, QR-code-based WebAR (augmented reality) menu design, local restaurant SEO optimization, and custom Next.js website development. Our solutions help dining establishments in Pune, Mumbai, and Sambhaji Nagar boost visual engagement and drive higher table order conversions."
        highlights={[
            "WebAR & 3D menus: Interactive, app-free dining experiences.",
            "Custom web design: Fast-loading (95+ Lighthouse), responsive Next.js apps.",
            "Local SEO targeting: Ranks restaurants on Google across Maharashtra.",
            "Affordable plans: Starter setups with transparent pricing starting at ₹999."
        ]}
    />
</Container>
```

**Step 2: Commit**
```bash
git add app/services/page.tsx
git commit -m "feat: integrate QuickAnswer on services page"
```

---

### Task 6: Integrate Typed Person Schema in GuideJsonLd

**Files:**
- Modify: `components/seo/guide-json-ld.tsx:22-26`

**Step 1: Replace generic Organization author with typed Person credentials**
```tsx
        author: [
            {
                "@type": "Person",
                name: "Gandhaar Joshi",
                jobTitle: "Co-Founder & Technical Lead",
                worksFor: {
                    "@type": "Organization",
                    name: SITE_NAME,
                    url: SITE_URL
                },
                sameAs: [
                    "https://www.linkedin.com/in/gandhaar-joshi"
                ]
            },
            {
                "@type": "Person",
                name: "Aditya Raj",
                jobTitle: "Co-Founder & Product Lead",
                worksFor: {
                    "@type": "Organization",
                    name: SITE_NAME,
                    url: SITE_URL
                },
                sameAs: [
                    "https://www.linkedin.com/in/aditya-raj"
                ]
            }
        ],
```

**Step 2: Commit**
```bash
git add components/seo/guide-json-ld.tsx
git commit -m "feat: update GuideJsonLd author schema to Person"
```

---

### Task 7: Build and Verify Project Compilation

**Step 1: Run Next.js production build check**
Run: `npm run build`
Expected: Successful compile and static pages generation (no TS, lint, or React rendering errors).
