import type { DishSpec } from "@/lib/dishes";
import { SITE_URL, toAbsoluteUrl, toAnchorBaseUrl } from "@/lib/seo/site";

export function ModelJsonLd({ dishes, path }: { dishes: DishSpec[]; path: string }) {
    const anchorBase = toAnchorBaseUrl(path);
    const graph = {
        "@context": "https://schema.org",
        "@graph": dishes.map((dish) => ({
            "@type": "3DModel",
            "@id": `${anchorBase}#model-${dish.slug}`,
            name: `${dish.name}: 3D Dish Preview`,
            description: dish.description,
            creator: { "@id": `${SITE_URL}/#organization` },
            encoding: [
                {
                    "@type": "MediaObject",
                    contentUrl: toAbsoluteUrl(dish.modelUrl),
                    encodingFormat: "model/gltf-binary",
                },
            ],
        })),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
    );
}
