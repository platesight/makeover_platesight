import { ForRestaurantsSection } from "@/components/sections/for-restaurants";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "3D & AR Menus for Restaurants, Cafes & Hotels",
    description:
        "Learn how restaurants, cafes, and hotel dining rooms deploy PlateSight's browser 3D menus and QR/NFC table-side AR previews.",
    path: "/for-restaurants",
    keywords: [
        "3D menu for restaurants",
        "restaurant AR menu India",
        "NFC table stand restaurant menu",
        "hospitality digital menu studio",
    ],
});

export default function ForRestaurantsPage() {
    return (
        <>
            <WebPageJsonLd
                name="PlateSight for Restaurants, Cafes & Hotels"
                description="Hospitality formats, QR and NFC deployment options, and regional dish capture across Pune and Mumbai."
                path="/for-restaurants"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "For restaurants", path: "/for-restaurants" },
                ]}
            />
            <ForRestaurantsSection />
        </>
    );
}
