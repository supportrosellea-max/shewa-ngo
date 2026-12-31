import type { Config } from "tailwindcss";
export default { content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { forest: "#087F5B", navy: "#102A43", amber: "#FFB547", mist: "#F5F8F7" }, fontFamily: { sans: ["Inter", "sans-serif"] } } }, plugins: [] } satisfies Config;
