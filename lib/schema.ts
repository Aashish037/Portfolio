// The shape of all editable content. Everything is checked against this before it is saved and after it is read.
import { z } from "zod";

const text = z
  .string()
  .trim()
  .min(1, "Please fill this in.")
  .max(2000, "This is too long.");
const optional = z.string().trim().max(2000, "This is too long.");
const list = z.array(text).max(30, "That is too many.");

const link = z
  .string()
  .trim()
  .regex(/^https:\/\/\S+$/, "Use a full link that starts with https://");

/** A file in public/ or an uploaded one. */
const file = z
  .string()
  .trim()
  .regex(/^(\/(?!\/)\S+|https:\/\/\S+)$/, "Upload a file first.");

const uploadedImage = z
  .string()
  .regex(
    /^(|\/thumbnails\/[\w-]+\.webp|https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/\S+)$/i,
    "Upload the image here instead of pasting a link.",
  );

const fact = z.object({ label: text, text });

export const drawingNames = [
  "video-call",
  "delivery-route",
  "gesture-scan",
  "deploy-log",
] as const;

/** The diagram beside the summary. */
export const heroDiagrams = ["tenants", "pipeline"] as const;

/** How a project picture is shown. */
export const imageStyles = ["full", "browser", "phone"] as const;

export const settingsSchemas = {
  site: z.object({
    name: text,
    fullName: text,
    title: text,
    description: text,
    email: z.string().trim().pipe(z.email("Enter a valid email address.")),
    resume: file,
    linkedin: link,
    github: link,
  }),
  hero: z.object({
    lead: text,
    rolling: list.min(1, "Add at least one."),
    intro: text,
    diagram: z.enum(heroDiagrams).default("tenants"),
    caption: text,
  }),
  strip: z.object({
    facts: z.array(fact.extend({ title: text })).max(3, "Use up to three."),
    placeLabel: text,
    place: text,
  }),
  headings: z.object({
    experienceTitle: text,
    experienceIntro: text,
    workTitle: text,
    workIntro: text,
    skillsTitle: text,
    skillsIntro: text,
    educationTitle: text,
    educationIntro: text,
    certificatesTitle: text,
    certificatesWhen: optional,
  }),
  contact: z.object({ heading: text, text }),
};

const stop = z.object({
  title: text,
  when: text,
  role: optional,
  facts: z.array(fact).max(12, "That is too many."),
  tags: list,
});

export const itemSchemas = {
  projects: z
    .object({
      title: text,
      summary: text,
      resultStrong: optional,
      resultText: optional,
      tags: list,
      linkLabel: optional,
      linkHref: z.union([z.literal(""), link]),
      drawing: z.enum(drawingNames),
      imageUrl: uploadedImage,
      imageAlt: optional,
      imageStyle: z.enum(imageStyles).default("full"),
    })
    .refine((p) => !p.linkHref || p.linkLabel, {
      path: ["linkLabel"],
      message: "Add the words to show for the link.",
    })
    .refine((p) => !p.imageUrl || p.imageAlt, {
      path: ["imageAlt"],
      message: "Describe the image for people who can't see it.",
    }),
  experience: stop,
  skills: z.object({ title: text, tags: list, note: optional }),
  education: stop,
  certificates: z.object({
    title: text,
    issuer: text,
    year: text,
    href: link,
  }),
};

export type SettingsSection = keyof typeof settingsSchemas;
export type Kind = keyof typeof itemSchemas;

export type Settings = {
  [S in SettingsSection]: z.infer<(typeof settingsSchemas)[S]>;
};
export type Items = { [K in Kind]: z.infer<(typeof itemSchemas)[K]>[] };
export type Content = { settings: Settings; items: Items };

export type Fact = z.infer<typeof fact>;
export type Stop = z.infer<typeof stop>;
export type Project = Items["projects"][number];
export type Skill = Items["skills"][number];
export type Certificate = Items["certificates"][number];
export type DrawingName = (typeof drawingNames)[number];

export const kinds = Object.keys(itemSchemas) as Kind[];
export const settingsSections = Object.keys(
  settingsSchemas,
) as SettingsSection[];

export const isKind = (value: string): value is Kind =>
  Object.hasOwn(itemSchemas, value);
export const isSettingsSection = (value: string): value is SettingsSection =>
  Object.hasOwn(settingsSchemas, value);
