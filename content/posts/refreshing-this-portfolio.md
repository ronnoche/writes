---
title: "Updating This Site Without a Database"
slug: "refreshing-this-portfolio"
date: "2026-03-01"
tags: ["Technology"]
excerpt: "How I moved this portfolio to a cleaner multi-page setup with static content."
---

This portfolio started as a single-page site. It worked, yet it mixed multiple goals in one long scroll.

I wanted cleaner navigation:

- Home for personal intro and contact.
- Mini Blog for short technical notes.
- Projects for detailed work samples.

The key constraint was no database. The fix was simple. Blog posts now live as local Markdown files with frontmatter metadata. Vite loads them at build time, so deployment stays fast and static.

This keeps content easy to version, review, and maintain.
