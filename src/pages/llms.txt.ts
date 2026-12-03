// /llms.txt: a plain-text summary of the site for AI tools, and every page with its address and a line about it.
import type { APIRoute } from "astro";
import { llmsTxt } from "site_kit/content/llms.mjs";
import { pages } from "../data/pages";
import { getUseCases, getPosts, pathOf } from "../data/content";
import { site, repo, requires } from "../data/site";

export const GET: APIRoute = async () => {
  const useCases = await getUseCases();
  const posts = await getPosts();

  const summary =
    `cl_audit is a free, source-available app for macOS (${requires}) that shows how much of each Claude profile's 5-hour and weekly usage limits is used, in the Dock, on a dashboard and in Mac notifications, with a Credits bar while usage credits are on and, if you turn it on, a list of the Claude Code sessions waiting on you. Each profile can have its own Claude Code folder, Claude window and Dock icon, so several Claude accounts run side by side on one Mac. It also shows Claude Code usage history read from local session files. It is made by n-uf (https://n-uf.com) under the PolyForm Perimeter 1.0.1 licence, and it is not affiliated with, endorsed by or sponsored by Anthropic. Source: ${repo}`;

  // the use cases are always listed; the blog only once it has a page in this build (the default)
  const text = llmsTxt({
    site, name: "cl_audit", summary, pages,
    sections: [
      {
        heading: "Use cases",
        index: { path: "/use-cases/", title: "All use cases", description: "What cl_audit is good for, one job at a time." },
        pages: useCases.map((e) => ({ path: pathOf("usecases", e.id), title: e.data.h1, description: e.data.description })),
        always: true,
      },
      {
        heading: "Blog",
        index: { path: "/blog/", title: "All articles", description: "Guides on Claude's usage limits and how to track them on a Mac." },
        pages: posts.map((e) => ({ path: pathOf("blog", e.id), title: e.data.h1, description: e.data.description })),
      },
    ],
  });
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
