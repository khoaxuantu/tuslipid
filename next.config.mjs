import createMdx from "@next/mdx";
import path from "path";

const noteDomain = "https://notes.xuankhoatu.com";

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentUpgrade: false,
  },
  sassOptions: {
    loadPaths: [path.join(import.meta.dirname, "./scss")],
  },
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx", "md"],
  agentRules: false,
  redirects: () => {
    return [
      {
        source: "/blogs/data-adapter-template",
        destination: `${noteDomain}/oop/samples/data-adapter-template`,
        permanent: true,
      },
      {
        source: "/blogs/learn-from-react-bun-boilerplate",
        destination: `${noteDomain}/js/samples/react-bun-boilerplate`,
        permanent: true,
      },
      {
        source: "/blogs/mysql-notes",
        destination: `${noteDomain}/database/mysql`,
        permanent: true,
      },
    ];
  },
};

const withMdx = createMdx({
  extension: /\.(md|mdx)$/,
  options: {
    remarkPlugins: ["remark-gfm", "remark-math"],
    rehypePlugins: ["rehype-highlight", "rehype-slug", "rehype-katex"],
  },
});

export default withMdx(nextConfig);
