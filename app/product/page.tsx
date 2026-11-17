import { ProductShowcase } from "@/components/sections/product-showcase";
import { ModelJsonLd } from "@/components/seo/model-json-ld";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { EXTENDED_DEMO_DISHES } from "@/lib/dishes";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "3D & AR Menu Product Studio",
    description:
        "Inspect PlateSight's interactive 3D food models in the browser and launch native iOS and Android AR previews at calibrated table dimensions.",
    path: "/product",
    keywords: [
        "3D restaurant menu product",
        "interactive 3D food preview",
        "WebAR menu demo",
        "PlateSight product studio",
    ],
});

export default function ProductPage() {
    return (
        <>
            <WebPageJsonLd
                name="PlateSight 3D & AR Menu Product Studio"
                description="Interactive browser 3D menu catalog and real-scale AR preview studio for restaurants and hospitality venues."
                path="/product"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Product", path: "/product" },
                ]}
            />
            <ModelJsonLd dishes={EXTENDED_DEMO_DISHES} path="/product" />
            <ProductShowcase />
        </>
    );
}
