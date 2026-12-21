import fs from "fs";
import path from "path";

export default function Page() {
  const htmlPath = path.join(process.cwd(), "public", "assets", "pages", "offering.html");
  const bodyHtml = fs.readFileSync(htmlPath, "utf8");
  return (
    <>
      <link rel="stylesheet" href="/assets/css/offering.css?v=31" />
      <link rel="stylesheet" href="/assets/css/responsive.css?v=31" />
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
}
