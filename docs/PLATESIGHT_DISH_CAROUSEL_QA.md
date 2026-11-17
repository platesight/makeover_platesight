# PlateSight 5-Dish Carousel & AR Selection QA

## 1. Removal of Chicken Raisukaree (`lib/dishes.ts`, `components/sections/product-showcase.tsx`)

Removed `id: "raisukaree"` (`Chicken Raisukaree`) completely from `DISH_CATALOG` and `EXTENDED_DEMO_DISHES`, consolidating the public catalog to **five** verified dishes (`01 / 05`):

| Index | Slug | Name | Model Asset & Scale | Tabletop Orbit (`polar / distance`) |
| :--- | :--- | :--- | :--- | :--- |
| `01` | `penne-pomodoro` | Penne Pomodoro | `/models/pasta-hero.glb` (`18 × 18 × 9 cm`) | `18deg 68deg 134%` |
| `02` | `omakase-nigiri-boat` | Omakase Nigiri Boat | `/models/sushi_boat_nigiri.glb` (`46 × 16 × 4 cm`) | `28deg 66deg 118%` |
| `03` | `samosa-platter` | Samosa & Kachori Platter | `https://bucket.demo.platesight.in/samosa.glb` (`17 × 17 × 10 cm`) | `22deg 68deg 132%` |
| `04` | `coolberg-peach-brew` | Coolberg Peach Brew | `https://bucket.demo.platesight.in/Coolburgbeer.glb` (`12 × 13 × 45 cm`) | `20deg 71deg 152%` |
| `05` | `pink-berry-drink` | Wild Berry Beverage Can | `/models/pinkmonstermodel_opt.glb` (`13 × 13 × 15 cm`) | `22deg 68deg 146%` |

Source asset `public/models/wagamama_chicken_raisukaree_ar.glb` and thumbnail `public/images/dishes/wagamama_chicken_raisukaree.webp` were left untouched on disk without deletion.

## 2. Verified Menu, SEO & Interactive Flows

- **Hero (`/`)**: Displays `01 / 05` tasting table counter, 5 desktop radio buttons, and 5 mobile pill buttons; switching dishes loads each 3D model on demand into the Candlelit Walnut table stage.
- **Product Showcase (`/product`)**: Updated intro copy from `"Six"` to `"Five real restaurant dishes"`, displays `01/05` counter, 5 listbox entries, Previous/Next (`stepDish(-1 | 1)`) controls, **Walnut Table / Garden Table** scene switcher, `3D Zoom`, and `View in AR`.
- **Schema / JSON-LD (`components/seo/model-json-ld.tsx`)**: Reads dynamically from `DISH_CATALOG` and `EXTENDED_DEMO_DISHES`, omitting Chicken Raisukaree cleanly across both `/` and `/product`.
- **Native AR Preservation (`lib/ar-launch.ts`)**: `prepareDishGroups` maintains unscaled `metricRoot` (`1:1` meters) for iOS Quick Look USDZ export and Android Scene Viewer `https://` GLB intents, while desktop opens `ArQrModal` for mobile QR handoff.
