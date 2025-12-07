import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    primary: "var(--bg-primary)",
                    secondary: "var(--bg-secondary)",
                },
                surface: "var(--surface)",
                text: {
                    primary: "var(--text-primary)",
                    secondary: "var(--text-secondary)",
                },
                accent: {
                    primary: "var(--accent-primary)",
                    success: "var(--accent-success)",
                    caution: "var(--accent-caution)",
                    info: "var(--accent-info)",
                },
                border: "var(--border)",
                status: {
                    error: "var(--status-error)",
                    success: "var(--status-success)",
                },
            },
            boxShadow: {
                sm: "var(--shadow-sm)",
                md: "var(--shadow-md)",
                lg: "var(--shadow-lg)",
                glow: "var(--glow)",
            },
            transitionTimingFunction: {
                standard: "var(--easing-standard)",
            },
            transitionDuration: {
                fast: "var(--duration-fast)",
                normal: "var(--duration-normal)",
                slow: "var(--duration-slow)",
            },
            fontFamily: {
                hero: ["Instrument Serif", "serif"],
                headers: ["Space Mono", "monospace"],
                body: ["Poppins", "sans-serif"],
                code: ["Fira Code", "monospace"],
                brand: ["Playfair Display", "serif"],
            },
        },
    },
    plugins: [],
};

export default config;
