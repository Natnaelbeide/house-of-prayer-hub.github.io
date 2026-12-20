const SITE_URL = "https://houseofprayerdmv.org";

export interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  schema?: Record<string, unknown>;
}

/** Per-page head tags; a route returns this from head(). Site-wide defaults live in __root.tsx. */
export function seoHead({ title, description, path, image, type = "website", schema }: SeoProps) {
  const url = `${SITE_URL}${path}`;
  const imageUrl = image ? (image.startsWith("http") ? image : `${SITE_URL}${image}`) : undefined;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(imageUrl
        ? [
            { name: "twitter:card", content: "summary_large_image" },
            { property: "og:image", content: imageUrl },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:image", content: imageUrl },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: schema ? [{ type: "application/ld+json", children: JSON.stringify(schema) }] : [],
  };
}
