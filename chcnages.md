# Project Goal

The primary goal is to optimize the SEO and metadata for the PlateSight Next.js web application, an AR and digital menu platform targeting mid-to-premium restaurants in Pune and Mumbai. By merging AI-generated keyword gaps and market research, we aim to capture high-value search traffic related to WebAR, 3D menus, contactless dining, and location-specific dining trends (e.g., luxury dining in Mumbai, Instagrammable spots in Pune).

# Overall Implementation Plan

This plan merges raw keyword data from the SQLite database (`seo_changes.db`) with the strategic copy recommendations from the SEO Strategy Report (`seo_strategy_report.md`). 

The implementation agent will:
1. Update the exported `metadata` or `generateMetadata()` objects in the core Next.js routing files (`app/page.tsx`, `app/pune/page.tsx`, `app/mumbai/page.tsx`).
2. Synthesize the strategic brand messaging (WebAR, 3D, Luxury) with the high-volume search terms (QR menu, contactless menu, digital menu).
3. Validate changes locally.
4. Execute a dry-run using the backend pipeline to ensure the changes are logged correctly in the database.

# Required Changes

## File-by-File Instructions

### 1. `app/page.tsx` (Homepage)
* **Goal:** Capture generic national/regional searches for AR and contactless restaurant technology while emphasizing the "no-app" WebAR capability.
* **Target Keywords to Include:** WebAR, 3D menus, contactless digital menus, QR menu, restaurant tech.
* **Required Updates:**
  * **Title:** `PlateSight | Next-Gen WebAR & Contactless Digital Menus`
  * **Description:** `Elevate dining with photorealistic 3D AR menus and QR code ordering. Boost revenue and engagement with PlateSight's interactive WebAR restaurant tech. No app download required.`

### 2. `app/pune/page.tsx` (Pune Hub)
* **Goal:** Target Pune's specific dining culture ("Instagrammable", "Bali vibes") and key locations, while incorporating core tech keywords.
* **Target Keywords to Include:** AR menus, digital menus, Instagrammable, Baner, Koregaon Park (KP), contactless options.
* **Required Updates:**
  * **Title:** `Best AR & Digital Menu Restaurants in Pune | PlateSight`
  * **Description:** `Discover Pune's most Instagrammable restaurants using PlateSight's interactive AR and contactless QR menus. Experience 3D food visualization at top dining spots in Baner & Koregaon Park.`

### 3. `app/mumbai/page.tsx` (Mumbai Hub)
* **Goal:** Target Mumbai's premium, luxury, and experimental dining scenes (rooftop bars, skyline views).
* **Target Keywords to Include:** Luxury dining, fine dining, 3D menus, interactive AR, digital menu solutions, Mumbai.
* **Required Updates:**
  * **Title:** `Luxury AR Dining Mumbai | Digital & 3D Menus for Fine Dining`
  * **Description:** `Experience the future of Mumbai fine dining with PlateSight. Immersive 3D, AR, and contactless digital menus for premium rooftop bars and experimental restaurants.`

## SEO and Metadata Rules

* Ensure all Next.js metadata is implemented using the proper App Router conventions (e.g., exporting a `Metadata` object or `generateMetadata` function).
* Keep title tags under 60-65 characters where possible to prevent truncation in search engine result pages (SERPs).
* Keep meta descriptions around 150-160 characters to ensure the full value proposition is visible in search snippets.
* Ensure there are no duplicate title/description tags in the `<head>`.

## Content and Copy Rules

* **Brand Voice:** Maintain a premium, B2B-focused tone that appeals to restaurant owners and managers. 
* **Value Proposition:** Always highlight the dual benefit: immersive customer experience (3D/AR) and operational efficiency (contactless/QR).
* **Conflict Resolution:** The database suggested heavily generic tech terms (e.g., "PlateSight: AR & Digital Menus - Pune"), whereas the strategy report suggested highly descriptive terms (e.g., "Best AR Menu Restaurants in Pune"). The file-by-file instructions above represent the merged, optimized compromise. Do not deviate from the synthesized copy provided above.

## Database and Logging Rules

* All metadata modifications must be tracked.
* Before committing the manual `.tsx` file changes, ensure the bot's logging infrastructure is aware of the final state.
* **Action:** Run the Python orchestrator script in dry-run mode (`python main.py --dry-run`) to verify that the target files, previous values, and new values are correctly logged into `seo_changes.db`.

## Validation and Testing

1. **Syntax Check:** Ensure there are no syntax errors in the `.tsx` files after updating the metadata objects.
2. **Build Check:** Run `npm run build` (or the project's equivalent) to verify that the Next.js static generation does not fail due to metadata export issues.
3. **Database Check:** Verify that the `seo_changes` table in SQLite correctly reflects the new metadata changes after the dry-run.

## Edge Cases / Safety Checks

* **Pre-existing Metadata:** If a file already contains dynamic metadata generation (e.g., fetching a restaurant name dynamically), preserve the dynamic variables and only update the static string wrappers.
* **Missing Files:** If `app/pune/page.tsx` or `app/mumbai/page.tsx` do not exist, create them with a basic structural boilerplate and the required metadata exports.
* **Database Locks:** If `seo_changes.db` throws a locking error during `main.py` execution, ensure no other SQLite viewer processes (like a DB Browser) are keeping the file open.

## Final Acceptance Criteria

* [ ] `app/page.tsx`, `app/pune/page.tsx`, and `app/mumbai/page.tsx` are updated with the exact merged Title and Description copy.
* [ ] The Next.js project builds successfully without linting or type errors related to the metadata.
* [ ] `python main.py --dry-run` executes successfully and logs the planned state to `seo_changes.db`.
* [ ] The project is ready for deployment with the new localized, keyword-optimized SEO strategy.
