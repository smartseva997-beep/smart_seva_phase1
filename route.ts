export function GET() {
  return Response.json({
    name: "SMART SEVA", short_name: "Smart Seva", start_url: "/", display: "standalone",
    background_color: "#fbf6e9", theme_color: "#0f4c4d",
    icons: [{ src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  });
}
