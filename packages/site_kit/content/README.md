# content

Content helpers of the kit: collections, drafts and links logic. `look/` never imports from here. A file here imports only kit files and npm packages, never a site file; what it needs from a site comes in as a prop or argument.

- `ScheduledBadge.astro`: the "Scheduled for <date>" mark on a draft page; props `date` and `text` (the site's own formatted date).
