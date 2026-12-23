---
title: "Frame Job: A Video Editor With Cool AF Motion Graphics"
pubDate: 2026-11-16
author: "Kevin Galligan"
category: "Projects"
excerpt: "Frame Job is a native macOS app for screen recording and video editing, with motion graphics written in JavaScript, rendered by SVG. An agent can drive all of it, from inside the app or over MCP."
youtubeUrl: "https://www.youtube.com/watch?v=Uftht-HkKy8"
---

[Frame Job](https://github.com/kpgalligan/framejob) is a video recording and editing app for macOS. It can record your screen, from cameras, microphones, and obviously other media sources. It's a video editor.

I do a few things with video. I do screen recordings for tutorials. That has traditionally been an odd space, with relatively expensive tools, presumably because the space isn't really that big. I also started making YouTube content a couple of years ago. That led me down the rabbit hole of Final Cut, then Apple Motion. Very capable tools, that require a whole lot of time to learn, and I used them so rarely that every time I wanted to edit a video, I'd have to head back to the tutorials.

Frame Job started as a simpler video editor that could be driven over MCP or the integrated agent. It had modest goals. But, I had plenty of AI subscription headroom, so the goals expanded.

It now can record screen tutorials. There's an integrated motion graphics capability, that uses JS and SVG to enable pretty wild things. The motion graphics tool can build full tutorials from simple prompts (see the video). 

It started because of the difference between tools like Final Cut, which is incredibly powerful but complex, tools like ScreenFlow, which provide decent, if limited, video editing, and the extended but fragmented plugin ecosystem for these various tools. I wanted to build something that did "just enough". But of course, I got carried away.

The whole app can be controlled over MCP or from the integrated agent window (bring your own key). Motion graphics are implemented by way of JS files driving SVG. This was clearly inspired by tools like Remotion. Parameters allow for reusable motion graphics, or just completely custom visuals for whatever you're building. You can code them directly, but the general idea is that you're using an agent that will write the code for you. 

This also started as a bit of an experiment. I wanted to see how robust of a tool I could build without actually writing, or mostly even reviewing, the code. Not that I haven't been involved. Far from it. There's a much bigger photo editing app called "Doctored" that has yet to be released, but we've had a series of devs blatantly copying Photoshop since I started that project, so I'm rethinking that plan. It wasn't that exactly, but obviously Photoshop as the functional north star is difficult to avoid. It also has an MCP, but like 300 tools, which is wild. It might just be a "me" tool, but I digress. Let's talk about Frame Job.

## What it does

The short version, from the [README](https://github.com/kpgalligan/framejob#features):

- **Recording.** Record a display or a window, with system audio, the microphone and click rings. Add a camera as a talking head in the corner, record the camera on its own, or record a voice-over with only the microphone. The cursor is recorded separately, so you can resize, smooth or hide it afterwards. Auto Zoom zooms in on your clicks and typing, Add Shortcut Overlays shows the shortcuts you pressed as keycaps, and Speed Up Typing plays the typing faster where nobody speaks.
- **Editing.** There is one kind of track, and it holds any clip. You get the usual cuts: trim, slip, roll, split, ripple delete, insert and overwrite, Paste Attributes, and nests. Detach Audio keeps the sound linked to its picture, so J- and L-cuts stay in sync.
- **The Transcript.** Everything said on the timeline appears as text, and the spoken word lights up as the video plays. Select words and press Delete to cut them out of every track at once.
- **Clean-up.** Remove Silences and Remove Filler Words find the dead air and the "um"s, show you the cuts first, and make them in one undo step.
- **Canvas and layers.** Move, scale, rotate and crop on the preview, with blend modes, shadows, chroma key and matte tracks. Remove Background keeps the person and drops the rest with no green screen, and Text Behind Subject puts a title behind them.
- **Motion.** Instead of keyframes, Frame Job uses *actions*: an action eases a clip's properties to a new state over a span of time. Zoom to Region, for screencasts, is one of them. There are also speed ramps made in one step, reverse and freeze frames, thirteen transition styles, and preset motion for entrances and exits.
- **Vertical.** Follow Subject frames a landscape recording for a vertical or square canvas. Make Vertical Version turns a whole landscape edit into 9:16, 4:5 or 1:1, following whoever is talking in a wide shot of two to four people with a microphone each.
- **Several cameras.** Put each camera on its own track, and Switch by Speaker cuts the program from the microphones, showing whoever is talking and the wide shot while both talk.
- **Look.** Colour wheels, curves, built-in looks and your own LUTs, adjustment clips and scopes, plus HDR in and out.
- **Sound.** Volume lines and fades, ducking, voice isolation, EQ, hum and noise removal, a leveler, a de-esser, and sixteen voice effects. Enhance Voice sets a voice recording up in one step, Match Audio gives clips another clip's loudness and tone, and Synchronize Audio lines a separate recorder up with the camera by their sound.
- **Captions.** Transcribe on the Mac or with AssemblyAI, then show the result as two-line subtitles or as word-by-word captions in five styles. Import and export SubRip and WebVTT. Every caption is an ordinary text clip.
- **Export.** H.264, HEVC, AV1 and VP9 (including transparent video for the web), ProRes, GIF, animated PNG and audio-only formats, with a file per track if you want stems. Every export can aim at a loudness target, and exports run in a queue while you keep editing.

## Motion graphics in code

The feature I find most interesting is graphic clips. A graphic is a JavaScript module that exports `render(frame, props, ctx)` and returns an SVG string. Frame Job runs it in a sandboxed QuickJS engine, rasterizes the SVG with resvg, and composites the result like any other clip. The `schema` export declares the module's props, and Frame Job shows them as controls in the inspector.

```js
export function render(frame, props, ctx) {
  const x = interpolate(frame, [0, 20], [-600, 96], { easing: Easing.outCubic, clamp: true });
  return svg(ctx, `<text x="${x}" y="${ctx.height - 200}" font-size="64"
                         fill="${props.accent}">${escapeXml(props.title)}</text>`);
}
```

There are 23 built in, including charts, a gauge and timers, keyboard keys and window frames for screencasts, title, quote and logo cards, lower thirds and social pop-ups. You can save your own as a single `.fjgraphic` file to share. Graphics are deterministic, so the same frame with the same props always draws the same pixels. That makes them easy for an agent to write too. It writes the module, renders a frame to check it, and adjusts. The [graphics API](https://github.com/kpgalligan/framejob/blob/main/docs/graphics-api.md) is one page.

## Agent-driven

Every edit you can make in the window is also an MCP tool, more than a hundred in all: one per edit, plus open, save, render a frame, transcribe, record and export. An agent's edit goes through the same path as your clicks. It shows up in the window immediately, and you can undo it with ⌘Z.

There are two ways in:

- **The Assistant** is a conversation with Claude inside the inspector. It uses your own Anthropic key, asks before it writes a file, and shows what each turn cost.
- **MCP** works with Claude Code or any other MCP client. Settings ▸ MCP ▸ Copy MCP Command puts the registration line on your clipboard:

```sh
claude mcp add --scope user framejob -- '/Applications/Frame Job.app/Contents/Helpers/framejob-mcp'
```

This is the "without a lot of manual work" part. "Cut the silences, add word captions, zoom in on the terminal whenever I'm typing, and put a lower third on the intro" is a reasonable thing to ask for.

## How it was built

I didn't write or review the code. Agents did all of it, and I worked at the level of what the app should do and whether it did it. The first commit was September 4th, and as of today there are 591 commits, roughly 190,000 lines of Swift and 120,000 lines of Rust. The architecture is an AppKit UI over a Rust core, with a Metal compositor.

What made that workable was the structure around the code, not the code itself:

- **A normative spec**, split into one file per section, so an agent reads only the part it needs. It includes a list of decisions already made, so they don't get re-argued every session.
- **Road maps for each feature.** When one closes, it gets condensed into a short decision record. There are a few dozen of those now.
- **GitHub issues as the single list of what's left.** Defects, deferred work, and the questions that need me.
- **Proof scripts that drive the real app.** Because the whole editor is exposed over MCP, the agents building Frame Job can also operate it: open projects, make edits, render frames, capture the app's screens in light and dark mode, and check the results. The MCP feature that makes the app useful is also what made it testable without me.

## Getting it

Frame Job is open source (Apache 2.0) and needs an Apple Silicon Mac on macOS 26 or later. The newest signed and notarized build is always [here](https://github.com/kpgalligan/framejob/releases/latest/download/FrameJob.dmg), and once installed it updates itself. There's no account. The AI features use your own API keys, and everything else works without one.
