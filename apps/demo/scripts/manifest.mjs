import fs from "node:fs";

const baseUrl = (process.env.BASE_PATH || "") + "/";

fs.writeFileSync(
    new URL("../public/manifest.json",
        import.meta.url),
    JSON.stringify({
            name: "Android Forensic Suite",
            short_name: "Android Forensic Suite",
            categories: ["utilities", "developer"],
            description: "ADB in your browser",
            scope: baseUrl,
            start_url: baseUrl,
            background_color: "#ffffff",
            display: "standalone",
            icons: [{
                src: "favicon-256.png",
                type: "image/png",
                sizes: "256x256",
            }, ],
        },
        undefined,
        4
    ),
    "utf8"
);