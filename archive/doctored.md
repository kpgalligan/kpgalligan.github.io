---
title: "Doctored: A Photo Editor for the Mac"
pubDate: 2026-11-16
author: "Kevin Galligan"
category: "Projects"
excerpt: "Doctored is a free, open-source photo editor for the Mac: layers, masks, Camera RAW and serious retouching, in a native app built for Apple silicon. An agent can drive all of it, from inside the app or over MCP."
---

[Doctored](https://boppallewyn.com/doctored/) is a native Mac app for editing photographs. It is built around the work photographers actually do: building a picture from layers, making precise selections, adjusting tone and colour without destroying the original, developing camera RAW files, and cleaning up what shouldn't be there.

It is written in Swift and AppKit, with the image processing done by a Rust core, and it runs on Apple silicon Macs with macOS 15 Sequoia or later. It opens PSD and PSB files with their layers, along with the usual image formats and camera RAW.

Like [Frame Job](/blog/frame-job), the whole editor can be driven by an agent. The built-in Assistant is a chat in the side panel that edits the open document, using your own Anthropic API key, and an MCP server lets Claude Code or any other MCP client do the same. Every agent edit shows live in the window and is a normal undo step.

Doctored is free and open source under the Apache License 2.0. There is no account and no subscription.

<!-- Detailed content goes here. -->
