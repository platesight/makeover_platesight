import { Hero } from "@/components/sections/hero";
import { HomeChapters } from "@/components/sections/home-chapters";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { ModelJsonLd } from "@/components/seo/model-json-ld";
import { DISH_CATALOG } from "@/lib/dishes";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "PlateSight | 3D & AR Menus for Restaurants",
    absoluteTitle: "PlateSight | 3D & AR Menus for Restaurants",
    description:
        "Turn your signature dishes into interactive 3D previews and table-side AR experiences directly in the mobile browser, alongside AI kitchen waste tracking.",
    path: "/",
});

export default function Home() {
    return (
        <>
            <WebPageJsonLd
                name="PlateSight | 3D & AR Menus for Restaurants"
                description="Interactive 3D food previews and browser-based table AR menus for restaurants, cafes, and hospitality brands."
                path="/"
                breadcrumbs={[{ name: "Home", path: "/" }]}
            />
            <ModelJsonLd dishes={DISH_CATALOG} path="/" />

            <Hero />
            <HomeChapters />
        </>
    );
}
