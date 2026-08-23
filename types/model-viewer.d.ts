/* eslint-disable @typescript-eslint/no-namespace */

import React from "react";

type ModelViewerAttributes = React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement> & {
        src?: string;
        "ios-src"?: string;
        alt?: string;
        ar?: boolean | string;
        "ar-modes"?: string;
        "ar-scale"?: string;
        "camera-controls"?: boolean | string;
        "auto-rotate"?: boolean | string;
        "rotation-per-second"?: string;
        exposure?: string | number;
        "field-of-view"?: string;
        "shadow-intensity"?: string | number;
        "shadow-softness"?: string | number;
        poster?: string;
        loading?: string;
        reveal?: string;
        "touch-action"?: string;
        style?: React.CSSProperties;
    },
    HTMLElement
>;

declare global {
    namespace JSX {
        interface IntrinsicElements {
            "model-viewer": ModelViewerAttributes;
        }
    }
    namespace React.JSX {
        interface IntrinsicElements {
            "model-viewer": ModelViewerAttributes;
        }
    }
}

declare module "react" {
    namespace JSX {
        interface IntrinsicElements {
            "model-viewer": ModelViewerAttributes;
        }
    }
}
