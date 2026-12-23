import type { ImageMetadata } from "astro";
import doctoredIcon from "@/assets/projects/doctored/icon.png";
import frameJobIcon from "@/assets/projects/frame-job/icon.png";
import subwatchIcon from "@/assets/projects/subwatch/icon.png";

// Hand-maintained: every project is a regular page at
// src/pages/projects/<slug>.astro. Add a row here when you add a page.
//
// A row with `href` has no page here: the index links straight to that
// URL instead (the Boppallewyn apps live on boppallewyn.com).
//
// `hidden` takes a project off the site without deleting it: the index
// skips the row, and the page returns an empty response, so the static
// build writes no file for it. Flip it back to publish again.
export interface Project {
    slug: string;
    title: string;
    eyebrow: string;
    summary: string;
    icon: ImageMetadata;
    href?: string;
    hidden?: boolean;
}

export const PROJECTS: Project[] = [
    {
        slug: "frame-job",
        title: "Frame Job",
        eyebrow: "macOS video editor",
        summary:
            "A native macOS video editor. Cut it yourself, ask the Assistant, or let any MCP agent drive.",
        icon: frameJobIcon,
        href: "https://boppallewyn.com/frame-job/",
    },
    {
        slug: "doctored",
        title: "Doctored",
        eyebrow: "macOS photo editor",
        summary:
            "Layers, masks, Camera RAW and serious retouching, in a native app built for Apple silicon.",
        icon: doctoredIcon,
        href: "https://boppallewyn.com/doctored/",
    },
    {
        slug: "subwatch",
        title: "SubWatch",
        eyebrow: "macOS menu bar app",
        summary:
            "Shows how much of each AI subscription's rate limit you have used, in the menu bar. Claude Code and Codex.",
        icon: subwatchIcon,
        hidden: true,
    },
];

export const visibleProjects = () => PROJECTS.filter((project) => !project.hidden);

export const isHidden = (slug: string) =>
    PROJECTS.find((project) => project.slug === slug)?.hidden ?? false;
