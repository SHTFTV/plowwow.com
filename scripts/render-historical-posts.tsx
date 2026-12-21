// Keep the original root redirects to current service pages. Serve the saved
// text separately so old terms cannot be mistaken for today's service offers.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { blogPosts } from "../src/generated/blog-posts";
import { REDIRECTED_LEGACY_BLOG_SLUGS as archived } from "../src/lib/blog-redirects";

const out = "dist/journal-archive";
const posts = blogPosts.filter(p => archived.has(p.slug));
const rules = JSON.parse(await readFile("vercel.json", "utf8")).redirects;
if (posts.length !== archived.size) throw Error("Missing archive entry");
await mkdir(out, {recursive:true});
const style = `
*{box-sizing:border-box}body{margin:0;color:#102745;background:#f7fafc;font:18px/1.65 system-ui,sans-serif}header{background:#071b35;color:white;border-bottom:5px solid #f88727}nav,main,footer{max-width:820px;margin:auto;padding:24px}nav{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}a{color:#005d95;text-underline-offset:4px}nav a{color:white;font-weight:700}nav a:first-child{font-size:1.45rem;text-decoration:none}main{padding-top:44px;overflow-wrap:anywhere}h1,h2,h3,h4{line-height:1.18;letter-spacing:-.025em}h1{font-size:clamp(2rem,5vw,3rem);margin:14px 0 24px}h2{margin-top:36px}small{font-weight:800;letter-spacing:.1em;color:#974006}aside{padding:18px 22px;background:#fff2df;border-left:5px solid #dc6906;border-radius:5px}img{max-width:100%;height:auto;border-radius:12px}table{display:block;overflow:auto}td,th{border:1px solid #ced7e0;padding:6px}ul.editions{padding:0;list-style:none}ul.editions a{background:white;border:1px solid #d9e4eb;display:block;padding:16px 20px;margin:10px 0;border-radius:10px;font-weight:700}footer{border-top:1px solid #cbd7df;font-size:16px;padding-bottom:56px}
`;
function render(title:string, content:React.ReactNode) {
  return "<!doctype html>" + renderToStaticMarkup(<html lang="en-CA"><head>
    <meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
    <meta name="robots" content="noindex,follow"/><title>{title} | PlowWow archive</title><style>{style}</style>
  </head><body><header><nav><a href="/">PlowWow™</a><a href="/blog">Latest posts</a></nav></header>
  <main><small>PLOWWOW JOURNAL &nbsp; / &nbsp; ARCHIVE</small><h1>{title}</h1>{content}</main>
  <footer><a href="/journal-archive">Browse archived articles</a> · <a href="/blog">Back to the blog</a></footer></body></html>);
}
const label = (title:string) => title.replace(/,$/,"");
await writeFile(out + "/index.html", render("Historical snow removal articles", <>
  <p>Read the earlier guides to Arbutus, Metrotown and the North Shore. Each article links to the current service page for its area.</p>
  <ul className="editions">{posts.map(p => <li key={p.slug}><a href={"/journal-archive/" + p.slug}>{label(p.title)}</a></li>)}</ul>
</>));
for (const p of posts) {
  const source = await readFile("src/content/legacy/blog/" + p.slug + ".md","utf8");
  const body = source.split("Markdown Content:").slice(1).join("Markdown Content:").trim().replace(/[\uE000-\uF8FF]/g,"");
  const current = rules.find((r:{source:string}) => r.source === "/" + p.slug)?.destination;
  if (!current || body.length < 500) throw Error("Incomplete historical post " + p.slug);
  const html = render(label(p.title), <>
    <aside>This historical article may describe past prices, services or coverage. <a href={current}>Check current local service details</a> before booking.</aside>
    <article><Markdown remarkPlugins={[gfm]} components={{
      h1:({children})=><h2>{children}</h2>,
      img:({src,alt})=>src?.startsWith("/blog-images/") ? <img src={src} alt={alt || ""}/> : null,
      a:({href,children})=>href?.includes("/wp-content/") ? <>{children}</> : <a href={href}>{children}</a>
    }}>{body}</Markdown></article>
  </>);
  await writeFile(out + "/" + p.slug + ".html",html);
}
console.log("Archived original articles:",posts.length);
