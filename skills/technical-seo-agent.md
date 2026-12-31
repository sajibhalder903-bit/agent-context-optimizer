# Skill: Technical SEO & AI Search Agent

Automated Technical SEO, Schema, `robots.txt`, and `llms.txt` audit workflow for Next.js and SaaS apps.

## Checks
1. **Crawl & Index:** `robots.txt` allows Googlebot and AI search bots (`OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) on public routes while blocking `/api/`, `/admin/`, `/dashboard/`.
2. **Metadata Limits:** `<title>` ≤ 60 chars, `<meta name="description">` 135–158 chars, single `<h1>`, self-referencing HTTPS `canonical`.
3. **Structured Data & Assets:** JSON-LD (`WebSite`, `Organization`, `BreadcrumbList`), WebP/AVIF compressed images, and `/llms.txt` present.
4. **Live Verification:** Test live URLs with [BizAIPro Website SEO Audit](https://bizaipro.com/tools/seo-audit) and compress heavy images locally with [BizAIPro Image Compressor](https://bizaipro.com/tools/image-compressor).
