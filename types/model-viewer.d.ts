/* eslint-disable @typescript-eslint/no-namespace */

import type React from "react";

declare global {
    namespace JSX {
        interface IntrinsicElements {
            "model-viewer": React.DetailedHTMLProps<
                React.HTMLAttributes<HTMLElement> & {
                    src?: string;
                    alt?: string;
                    "auto-rotate"?: boolean | string;
                    "camera-controls"?: boolean | string;
                    "disable-zoom"?: boolean | string;
                    "interaction-prompt"?: string;
                    "shadow-intensity"?: string;
                    exposure?: string;
                    "camera-orbit"?: string;
                    "touch-action"?: string;
                    ar?: boolean | string;
                    "ar-modes"?: string;
                    poster?: string;
                    scale?: string;
                    "ar-scale"?: string;
                    "environment-image"?: string;
                    "environment-intensity"?: string;
                },
                HTMLElement
            >;
        }
    }
}
