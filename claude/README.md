# Solara AI

Turn a talking-head recording into an edited, captioned short video with
[Solara AI](https://solaraai.com): cuts, captions, zooms and b-roll in a style you choose. Claude shows
you the edit, exports it only after your yes, and asks before it posts: you approve every post in
Solara AI.

## What it adds

- **The Solara AI connector** (`https://api.solaraai.com/mcp`), a remote MCP server hosted by Solara
  AI. Nothing runs on your computer.
- **The `solara-video` skill**, which teaches Claude the path: bring in your recording, start an edit,
  show you the edit link, export after your yes, and ask to post only when you say so.

## Use it

1. Add the plugin, then connect **Solara AI** under **Connectors** on the plugin's page. Sign in to
   Solara AI and choose **Allow**. You need a Solara AI account; agents work on every plan, within its
   limits ([pricing](https://solaraai.com/pricing)).
2. Ask Claude, for example:

   - *Turn this recording into a short video in the Brass style:* and a link to your recording
     (shared as "Anyone with the link").
   - *Make the captions bigger and fix how my name is spelled.*
   - *Export it, write a caption and schedule it for Tuesday at 9 AM.*
   - *What's scheduled this week?*

In Claude, Solara AI makes no AI-generated pictures, clips or music: b-roll comes from stock photos and
clips, and your own music plays when you add it in the editor.

## Data

The connector sends Solara AI what you ask Claude to work with: your recording (or its link), the
video's title, the style and settings, edits, captions, and the posts you ask for. Solara AI stores
them in your workspace, where you see and change everything. The plugin sends nothing anywhere else
and stores nothing itself. See the [privacy policy](https://solaraai.com/privacy-policy) and the
[terms](https://solaraai.com/terms-of-service).

Help: [solaraai.com/contact](https://solaraai.com/contact). Every tool, with its inputs:
[docs.solaraai.com/mcp/overview](https://docs.solaraai.com/mcp/overview).

## License

MIT: see [LICENSE](https://github.com/solaraai-official/solaraai-agent/blob/main/claude/LICENSE).
