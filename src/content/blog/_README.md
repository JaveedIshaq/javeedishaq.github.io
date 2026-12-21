# Blog posts

Each `.md` file here becomes a page at `/blogs/<file-name>`. Files starting with `_` are ignored.
dev.to articles (user `javeedishaq`) are added to the list automatically at build time.

## New post

1. Copy `_template.md` to `my-post-slug.md` (the file name is the URL).
2. Fill in the frontmatter, write in Markdown.
3. Preview: `npm run dev` → http://localhost:4321/blogs/my-post-slug (drafts show in dev).
4. Set `draft: false`, commit, run `./deploy.sh`.

## Frontmatter

| Field         | Required | Notes |
|---------------|----------|-------|
| `title`       | yes      | |
| `description` | yes      | One sentence. Shown under the title, on cards and for SEO. |
| `date`        | yes      | `YYYY-MM-DD` |
| `tags`        | no       | e.g. `["flutter", "dart"]` |
| `topic`       | no       | `AI`, `Flutter`, `Mobile`, `Backend`, `Web` or `Career`. Worked out from tags if missing. |
| `featured`    | no       | `true` makes it the big card at the top of /blogs. |
| `cover`       | no       | e.g. `/blog/my-post/cover.png` (put the file in `public/blog/...`). |
| `draft`       | no       | `true` hides it from production builds. |

`##` and `###` headings build the table of contents. Code fences get syntax highlighting
(```dart, ```ts, ```sql …). `>` blockquotes render as callouts. Tables and task lists work.
