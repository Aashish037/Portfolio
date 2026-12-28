// What the admin forms show. To add a field, add it here and in schema.ts.
import type { Kind, SettingsSection } from "./schema";

export type Field = {
  name: string;
  label: string;
  type: "text" | "long" | "tags" | "rows" | "select" | "image" | "resume";
  help?: string;
  options?: { value: string; label: string }[];
  /** Columns of a "rows" field. */
  columns?: { name: string; label: string; long?: boolean }[];
};

const NO_BREAK = "Words in [square brackets] always stay on one line.";
const COMMAS = "Separate them with commas.";

const tags: Field = { name: "tags", label: "Tags", type: "tags", help: COMMAS };

const stopFields = (role: string): Field[] => [
  { name: "title", label: "Name", type: "text" },
  {
    name: "when",
    label: "Dates",
    type: "text",
    help: "For example: April 2026 to present",
  },
  { name: "role", label: role, type: "text" },
  {
    name: "facts",
    label: "Details",
    type: "rows",
    help: NO_BREAK,
    columns: [
      { name: "label", label: "Label" },
      { name: "text", label: "Text", long: true },
    ],
  },
  tags,
];

export const kindInfo: Record<
  Kind,
  { title: string; one: string; fields: Field[] }
> = {
  projects: {
    title: "Projects",
    one: "project",
    fields: [
      { name: "title", label: "Name", type: "text" },
      { name: "summary", label: "Description", type: "long", help: NO_BREAK },
      {
        name: "imageUrl",
        label: "Thumbnail",
        type: "image",
        help: "Best at 4:3, such as 1600 by 1200. It is resized for you. Without one, the drawing below is shown.",
      },
      {
        name: "imageAlt",
        label: "Thumbnail description",
        type: "text",
        help: "Read aloud to people who can't see the image.",
      },
      {
        name: "imageStyle",
        label: "Show the thumbnail",
        type: "select",
        help: "The browser and phone styles move slowly. Use a wide screenshot for the browser and a tall one for the phone.",
        options: [
          { value: "full", label: "As a full picture" },
          { value: "browser", label: "In a moving browser window" },
          { value: "phone", label: "In a moving phone" },
        ],
      },
      {
        name: "drawing",
        label: "Drawing",
        type: "select",
        options: [
          { value: "video-call", label: "Video call" },
          { value: "delivery-route", label: "Delivery route" },
          { value: "gesture-scan", label: "Gesture scan" },
          { value: "deploy-log", label: "Deployment terminal" },
        ],
      },
      {
        name: "resultStrong",
        label: "Result, in green",
        type: "text",
        help: "For example: 40% lower call latency",
      },
      { name: "resultText", label: "Rest of the result", type: "text" },
      tags,
      {
        name: "linkLabel",
        label: "Link text",
        type: "text",
        help: "For example: View the code",
      },
      { name: "linkHref", label: "Link address", type: "text" },
    ],
  },
  experience: {
    title: "Experience",
    one: "job",
    fields: stopFields("Job title"),
  },
  skills: {
    title: "Skills",
    one: "skill group",
    fields: [
      { name: "title", label: "Name", type: "text" },
      { ...tags, label: "Skills" },
      { name: "note", label: "Where you used them", type: "text" },
    ],
  },
  education: {
    title: "Education",
    one: "school",
    fields: stopFields("Degree"),
  },
  certificates: {
    title: "Certificates",
    one: "certificate",
    fields: [
      { name: "title", label: "Name", type: "text", help: NO_BREAK },
      { name: "issuer", label: "Given by", type: "text" },
      { name: "year", label: "Year", type: "text" },
      { name: "href", label: "Link to the certificate", type: "text" },
    ],
  },
};

const heading = (name: string, label: string): Field[] => [
  { name: `${name}Title`, label: `${label} title`, type: "text" },
  { name: `${name}Intro`, label: `${label} text`, type: "text" },
];

export const settingsInfo: Record<
  SettingsSection,
  { title: string; about: string; fields: Field[] }
> = {
  hero: {
    title: "Summary",
    about: "The text at the top of the page",
    fields: [
      { name: "lead", label: "First line", type: "text" },
      {
        name: "rolling",
        label: "Changing words",
        type: "tags",
        help: `Shown one after another under the first line. ${COMMAS}`,
      },
      { name: "intro", label: "Summary", type: "long", help: NO_BREAK },
      {
        name: "diagram",
        label: "Diagram",
        type: "select",
        options: [
          { value: "tenants", label: "Clients and permission check" },
          { value: "pipeline", label: "Deployment pipeline" },
        ],
      },
      { name: "caption", label: "Text under the diagram", type: "text" },
    ],
  },
  site: {
    title: "Name, resume and links",
    about: "Your name, email, resume file and profiles",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "fullName", label: "Full name, in the footer", type: "text" },
      { name: "email", label: "Email", type: "text" },
      { name: "resume", label: "Resume", type: "resume" },
      { name: "linkedin", label: "LinkedIn", type: "text" },
      { name: "github", label: "GitHub", type: "text" },
      { name: "title", label: "Page title in Google", type: "text" },
      { name: "description", label: "Description in Google", type: "long" },
    ],
  },
  strip: {
    title: "Quick facts",
    about: "The row of facts under the summary",
    fields: [
      {
        name: "facts",
        label: "Facts",
        type: "rows",
        help: `Up to three. ${NO_BREAK}`,
        columns: [
          { name: "label", label: "Label" },
          { name: "title", label: "Bold line" },
          { name: "text", label: "Second line" },
        ],
      },
      { name: "placeLabel", label: "Place label", type: "text" },
      {
        name: "place",
        label: "Place",
        type: "text",
        help: "The clock under it always shows Kolkata time.",
      },
    ],
  },
  headings: {
    title: "Section headings",
    about: "Titles and short texts beside each section",
    fields: [
      ...heading("experience", "Experience"),
      ...heading("work", "Projects"),
      ...heading("skills", "Skills"),
      ...heading("education", "Education"),
      { name: "certificatesTitle", label: "Certificates title", type: "text" },
      { name: "certificatesWhen", label: "Certificates dates", type: "text" },
    ],
  },
  contact: {
    title: "Contact",
    about: "The green section at the bottom",
    fields: [
      { name: "heading", label: "Heading", type: "text" },
      { name: "text", label: "Text", type: "long" },
    ],
  },
};
