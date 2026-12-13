<p align="center">
  <img src="assets/solara-icon.png" alt="Solara AI" width="120" />
</p>

<p align="center">
  <strong>Edit and post videos with agents in:</strong><br />
  <a href="https://docs.solaraai.com/agents/claude">Claude</a> ·
  <a href="https://docs.solaraai.com/agents/claude-code">Claude Code</a> ·
  <a href="https://docs.solaraai.com/agents/chatgpt">ChatGPT</a> ·
  <a href="https://docs.solaraai.com/agents/cursor">Cursor</a> ·
  <a href="https://docs.solaraai.com/agents/grok-bot">Grok Bot</a> ·
  <a href="https://docs.solaraai.com/agents/openclaw">OpenClaw</a> ·
  <a href="https://docs.solaraai.com/agents/hermes">Hermes Agent</a> ·
  <a href="https://docs.solaraai.com/agents/opencode">opencode</a> ·
  <a href="https://docs.solaraai.com/agents/connect">MCP Server</a> ·
  <a href="https://github.com/solaraai-official/solaraai-agent/tree/main/cli">CLI</a>
</p>

<p align="center">
  Your AI agent turns a talking-head recording into an edited, captioned short video with
  <a href="https://solaraai.com">Solara AI</a>: cuts, captions, zooms and b-roll in a style you choose.
  It shows you the edit, exports only after your yes, and asks before it posts: you approve every post.
</p>

<p align="center">
  ⭐ <a href="https://github.com/solaraai-official/solaraai-agent"><strong>Star this repo</strong></a> to follow new tools and agent features as they ship.
</p>

## Install as a skill

```bash
npx skills@1.10.1 add solaraai-official/solaraai-agent --skill solara-video -g
npx -y solaraai@0.6.1 login      # Node.js 20 or newer, nothing to install
npx -y solaraai@0.6.1 --help     # every command
```

The [`solara-video`][skill] skill teaches an agent to make a video with Solara AI: through the MCP
server's tools when it is connected (Claude's chat and Cowork, and any agent below), otherwise through
Solara AI's CLI, the npm package [`solaraai`](https://www.npmjs.com/package/solaraai). The CLI makes,
edits and exports videos; it never posts. It never prints a key or a token.

### Claude Code plugin

The plugin adds the MCP server and the `solara-video` skill:

```text
/plugin marketplace add solaraai-official/solaraai-agent
/plugin install solaraai@solaraai
```

Then type `/mcp`, pick **plugin:solaraai:solaraai**, sign in and choose **Allow**. Or, without the plugin:

```bash
claude mcp add --transport http --scope user solaraai https://api.solaraai.com/mcp
claude mcp login solaraai
```

[Claude Code guide](https://docs.solaraai.com/agents/claude-code)

## Connect the MCP server

```text
https://api.solaraai.com/mcp
```

A remote MCP server (Streamable HTTP). You sign in to Solara AI and choose **Allow**: no API key to copy.
Every agent below opens Solara AI in your browser: sign in, check what it asks for, and choose **Allow**.
Then ask it: *"List the video styles I can use in Solara AI."*

### Claude (claude.ai, Claude Desktop, the mobile apps)

Solara AI is in Claude's connector directory.

1. Go to **Customize → Connectors**, select the **+** next to **Connectors** and search for
   **Solara AI**, or open [its listing](https://claude.ai/directory/solara-ai).
2. Select **Add** or **Connect**, whichever the page shows, sign in to Solara AI and choose **Allow**.
3. In a chat, click **+**, then **Connectors**, and switch **Solara AI** on.

Anthropic says Claude's web connectors are available for all users. On Team and Enterprise, an Owner
adds it in **Organization settings → Connectors** first. Not in your directory? Add it as a custom
connector with `https://api.solaraai.com/mcp` (Claude Free has one).
[Claude guide](https://docs.solaraai.com/agents/claude)

### ChatGPT

Solara AI is in ChatGPT's plugin directory.

1. Select **Plugins** in ChatGPT's sidebar and search for **Solara AI**, or open
   [its listing](https://chatgpt.com/plugins/plugin_asdk_app_6afb6bbb8d188191aaa160e1ac563807).
2. Select **Connect** (or **Install plugin**, if ChatGPT shows it), sign in to Solara AI and choose
   **Allow**.
3. In a chat, type `@` and pick **Solara AI**.

OpenAI says its plugin directory is available across ChatGPT plans, and that installing or using a
plugin depends on your plan, workspace, role and region. Not in your directory? On ChatGPT Business,
Enterprise and Edu you can add it on the web as a custom MCP server with
`https://api.solaraai.com/mcp`. [ChatGPT guide](https://docs.solaraai.com/agents/chatgpt)

### Cursor

Add Solara AI to `~/.cursor/mcp.json` (every project) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "solaraai": { "url": "https://api.solaraai.com/mcp" }
  }
}
```

Open Cursor's MCP settings on its **Customize** page: Solara AI is listed and asks you to sign in.
[Cursor guide](https://docs.solaraai.com/agents/cursor)

### Other agents

- **Grok Bot:** send your Bot `Add this MCP server: https://api.solaraai.com/mcp`, confirm, then
  choose **Connect** on the card. [Guide](https://docs.solaraai.com/agents/grok-bot)
- **OpenClaw:** run
  `openclaw mcp add solaraai --url https://api.solaraai.com/mcp --transport streamable-http --auth oauth`,
  then `openclaw mcp login solaraai`. [Guide](https://docs.solaraai.com/agents/openclaw)
- **Hermes Agent:** add `solaraai` with `url: "https://api.solaraai.com/mcp"` and `auth: oauth` under
  `mcp_servers` in `~/.hermes/config.yaml`, then run `hermes mcp login solaraai`.
  [Guide](https://docs.solaraai.com/agents/hermes)
- **opencode:** add `"solaraai": { "type": "remote", "url": "https://api.solaraai.com/mcp" }` under
  `mcp` in `opencode.json`, then run `opencode mcp auth solaraai`.
  [Guide](https://docs.solaraai.com/agents/opencode)
- **Any MCP client:** add a remote MCP server with the address above. Sign-in is OAuth, and the
  agent asks for every permission at once.
  [How connecting works](https://docs.solaraai.com/agents/connect)

### Your recording

Claude Code, Cursor, opencode and Claude Desktop sessions that can open your files upload the
recording themselves. ChatGPT, claude.ai in your browser and Grok Bot can't: paste a public link
instead (a Google Drive link shared as *Anyone with the link*, a Dropbox link, or a file on a
website), and Solara AI fetches it. Clips can be up to 10 minutes long (90 seconds on the free try).

## What your agent can ask for

| Permission | What the agent can do |
| --- | --- |
| Read | See your videos, styles, calendar, whether your posts went out and how they are doing |
| Edit | Upload your recording, photos and clips, and make and change videos |
| Export | Export a video, which uses one of your plan's videos, as it does in the app |
| Ask to post | Ask to post or schedule a video, photos or a text post. You approve each one in Solara AI |

## Tools

| Step | Tools | What they do |
| --- | --- | --- |
| Find | `list_styles`, `list_videos`, `list_folders`, `list_ready_videos` | The styles and caption styles, your videos and folders, finished videos not posted yet (read-only) |
| Bring in a recording | `start_upload`, `finish_upload`, `upload_from_url` | Upload a file from the agent's computer, or have Solara AI fetch a public link |
| Your photos and clips | `add_footage`, `footage_status`, `remove_footage` | Add the person's own photos and clips before the video is made; Solara AI shows each on the line that mentions it |
| Edit | `create_video`, `get_status`, `get_preview` | Start an edit in a style, caption style, speed, pause length and format (9:16 or 16:9), follow it, read the edit and its transcript |
| Change | `apply_edit`, `undo_agent_changes`, `swap_picture` | Change settings, captions, shots and zooms (one undo step each), take back the agent's own changes, a different b-roll picture or an AI clip |
| Organize | `create_folder`, `move_videos` | Make a folder and file videos in it |
| Export | `export_video`, `get_download` | Render the MP4 after your yes, then download it |
| Post | `list_social_accounts`, `list_pinterest_boards`, `prepare_publish`, `prepare_photo_post`, `start_image_upload`, `finish_image_upload`, `prepare_text_post`, `create_post_from_upload` | Ask to post a video Solara AI edited, your own finished video as it is, photos or a text post, now or at a time you pick, with a caption the agent writes from what you said or one you give it. Nothing goes out until you approve |
| Follow up | `get_publish_status`, `list_scheduled_posts` | Where a request stands, and what's on your calendar (read-only) |
| See how posts do | `list_performance_platforms`, `get_performance`, `list_post_performance`, `get_post_performance` | Each platform's own numbers for your posts, read on a schedule (read-only; YouTube's and Threads' aren't shared with agents) |

Tools that change or spend something of yours are marked destructive, so your agent can ask you
first. On a paid plan the b-roll also has AI clips (Gemini Omni Flash, MiniMax H3 Max or MiniMax H3 Max
Turbo), and your agent can ask for one on a shot. In Claude and Claude Code, Solara AI adds no AI-generated
b-roll pictures or clips and makes no AI music: b-roll comes from stock photos and clips, and your own
music plays when you add it in the editor. Every tool, with its inputs: [docs.solaraai.com/mcp/overview](https://docs.solaraai.com/mcp/overview).

## Things to ask

```text
Turn this recording into a Reel in the Brass style: <a Google Drive or Dropbox link>
Make the captions bigger and fix how my name is spelled.
Switch to Energy Pill captions and speed it up a little.
Export it, write a caption and schedule it for Instagram and TikTok on Tuesday at 9 AM.
Post it again on Thursday on LinkedIn, with a longer caption for LinkedIn.
What's scheduled this week?
Which of my videos aren't posted yet?
How did my posts do this month?
```

## Nothing posts without your approval

- Your agent can only **ask** to post. Each post waits for you in Solara AI, where you see the video,
  the caption, the platforms and the time, and approve it or not.
- It shows you the edit link and waits for your yes before it exports.
- It sees only your workspace. It never touches billing or your account, and it can't connect or
  disconnect your social accounts.
- Disconnect it any time: in Solara AI, open **AI agents** in the sidebar.

Posting goes to the Instagram, TikTok, Facebook, LinkedIn, YouTube, X, Threads, Pinterest, Bluesky and
Google Business Profile accounts you connect in Solara AI.
Videos can be in English or Hebrew.

## What you need

- A Solara AI account. AI agents work on every plan, within its limits. On the free try your first
  download is free; posting a video Solara AI edited comes with a plan
  ([solaraai.com/pricing](https://solaraai.com/pricing)).
- An AI agent that can use a remote MCP server.

## Learn more

- [solaraai.com/agents](https://solaraai.com/agents): what an AI agent can do with Solara AI
- [docs.solaraai.com/agents/connect](https://docs.solaraai.com/agents/connect): every connect guide
- [docs.solaraai.com/mcp/overview](https://docs.solaraai.com/mcp/overview): every tool
- Help: [solaraai.com/contact](https://solaraai.com/contact), or the support chat in the app
- [Privacy policy](https://solaraai.com/privacy-policy) and [terms](https://solaraai.com/terms-of-service)
- A security problem? Report it privately, never in a public issue: see [SECURITY.md][security].

## In this repository

| Path | What it is |
| --- | --- |
| [.claude-plugin][claude-plugin], [.mcp.json][claude-mcp] | The Claude Code plugin and marketplace: the MCP server and the skill |
| [.cursor-plugin][cursor-plugin], [mcp.json][cursor-mcp] | The same plugin in Cursor's format |
| [skills/solara-video][skill] | The skill: its `SKILL.md` teaches an agent to make a video with Solara AI, through the MCP server or the CLI |
| [claude][claude-dir] | The plugin as submitted to Claude's directory: the MCP server and a skill that uses only its tools |
| [cli][cli] | The source of the `solaraai` CLI, published to npm from here with provenance |

The MCP server itself is hosted by Solara AI at `https://api.solaraai.com/mcp`; nothing runs on your
machine.

## For maintainers

The CLI, the skill, the plugin manifests, this README and its icon, SECURITY.md and MAINTAINERS.md are copies:
their source is Solara AI's private monorepo, which syncs them here. Change them there, never here, or
the next sync undoes the change. Releases and checks: [MAINTAINERS.md][maintainers].

## License

See [LICENSE][license].

[skill]: https://github.com/solaraai-official/solaraai-agent/tree/main/skills/solara-video
[claude-plugin]: https://github.com/solaraai-official/solaraai-agent/tree/main/.claude-plugin
[claude-mcp]: https://github.com/solaraai-official/solaraai-agent/blob/main/.mcp.json
[cursor-plugin]: https://github.com/solaraai-official/solaraai-agent/tree/main/.cursor-plugin
[cursor-mcp]: https://github.com/solaraai-official/solaraai-agent/blob/main/mcp.json
[claude-dir]: https://github.com/solaraai-official/solaraai-agent/tree/main/claude
[cli]: https://github.com/solaraai-official/solaraai-agent/tree/main/cli
[security]: https://github.com/solaraai-official/solaraai-agent/blob/main/SECURITY.md
[maintainers]: https://github.com/solaraai-official/solaraai-agent/blob/main/MAINTAINERS.md
[license]: https://github.com/solaraai-official/solaraai-agent/blob/main/LICENSE
