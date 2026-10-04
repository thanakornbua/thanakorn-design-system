import * as React from "react";

type FieldVariant = "dawn" | "lagoon" | "canopy" | "dusk";

/** Typographic wordmark: "thanakorn" + an ember dot as the full stop. */
export interface WordmarkProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** sm 18px · md 28px · lg 56px. Default md. */
  size?: "sm" | "md" | "lg";
  /** Short form "tan." for favicons, avatars, tight headers. */
  short?: boolean;
}
export declare function Wordmark(props: WordmarkProps): JSX.Element;

/** Pill button. Primary is the clinical-blue action; never ember. */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary (action fill) · secondary (outlined) · ghost (text link). Default primary. */
  variant?: "primary" | "secondary" | "ghost";
  /** md 40px · sm 32px. Default md. */
  size?: "md" | "sm";
  /** Renders an <a> instead of a <button>. */
  href?: string;
  children: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;

/** Mono status label with a coloured dot. Always carries a word. */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "action" | "success" | "warning" | "urgent";
  children: React.ReactNode;
}
export declare function Badge(props: BadgeProps): JSX.Element;

/** Content container. `glass` is only for use inside a GradientField. */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** surface (default) · data (ink, mono) · glass (frosted, on a field). */
  variant?: "surface" | "data" | "glass";
  /** Mono uppercase eyebrow, e.g. "RESEARCH · 2025". */
  eyebrow?: string;
  title?: string;
  /** A string becomes the body paragraph; nodes render as given. */
  children?: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
}
export declare function Card(props: CardProps): JSX.Element;

/** The hero surface: a four-stop nature gradient mixed in OKLCH, with film grain. */
export interface GradientFieldProps extends React.HTMLAttributes<HTMLElement> {
  /** Overlay texture. Default "grain". */
  texture?: "paper" | "grain" | "halftone" | "linen" | "none";
  /** Pixelate the field at this cell size (renders as PixelField). */
  pixelate?: number;
  seed?: number;
  /** dawn (default) · lagoon · canopy · dusk. */
  variant?: FieldVariant;
  /** Grain dither against banding. Default true. */
  grain?: boolean;
  /** Square corners for full-bleed slides and share cards. */
  flat?: boolean;
  minHeight?: number | string;
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
}
export declare function GradientField(props: GradientFieldProps): JSX.Element;

/** One measured number, large and exact. Missing values read "unknown". */
export interface KeyFigureProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The figure. null/"" renders "unknown", never 0. */
  value: string | number | null;
  /** Attached unit, e.g. "min", "วัน", "%". */
  unit?: string;
  /** What the number is. */
  label?: string;
  /** Source or method line, in mono. */
  note?: string;
  /** Prefixes "≈" for an estimate. */
  estimate?: boolean;
  /** sm 48px · md 96px · lg 128px. */
  size?: "sm" | "md" | "lg";
}
export declare function KeyFigure(props: KeyFigureProps): JSX.Element;

/** Countable units as dots: past, today (ember), future. */
export interface DotGridProps extends React.HTMLAttributes<HTMLDivElement> {
  total: number;
  elapsed: number;
  /** Default 12. */
  columns?: number;
  /** Mark the next unit as today in ember. Default true. */
  today?: boolean;
  size?: "md" | "lg";
  /** Accessible summary; default "<elapsed> of <total> elapsed". */
  label?: string;
}
export declare function DotGrid(props: DotGridProps): JSX.Element;

/** Continuous progress with a gradient accent fill and a numeric readout. */
export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  /** Default 100. */
  max?: number;
  label?: string;
  /** Overrides the "NN%" readout, e.g. "23 / 40 min". */
  valueText?: string;
  /** Gradient of the fill. Default lagoon. */
  variant?: FieldVariant;
  /** Plain `action` fill instead of a gradient (dense UI). */
  solid?: boolean;
}
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;

/** A thin gradient divider: the smallest accent. */
export interface GradientRuleProps extends React.HTMLAttributes<HTMLHRElement> {
  /** "line" (default) or "dots" (a DotGradient rule, for communication). */
  look?: "line" | "dots";
  /** Dots only: fade toward the end (default) or both ends. */
  fade?: "end" | "both";
  variant?: FieldVariant;
  /** hair 2px · regular 3px · bold 6px. */
  weight?: "hair" | "regular" | "bold";
}
export declare function GradientRule(props: GradientRuleProps): JSX.Element;

/** Decides a surface's treatment. Follow the result; rules in the "When to use a gradient" section. */
export interface SurfaceQuery {
  /** quote · statement (typographic moments) | hero · title · section · closing · figure · share · og · cover · announcement (moments) | dashboard · tool · table · form · chart · paper · abstract · evidence · results · error · empty · settings (workspaces) | page */
  role?: string;
  /** Words that would sit on the field. Over 25 fails the field test. */
  words?: number;
  /** True when the surface carries a table, chart, form, code or several figures. */
  hasData?: boolean;
  /** "print-bw" · "email" · "form" · "official" · "scan" force flat. */
  medium?: string;
  /** "sombre" forces flat (deaths, harm, incidents, safety notices). */
  tone?: "neutral" | "sombre";
  /** personal · talk · portfolio · research · health · clinical · medicine · robotics · biology · making · competition · launch · release · announcement */
  subject?: string;
  /** Force a variant. */
  variant?: "dawn" | "lagoon" | "canopy" | "dusk";
  /** The page belongs to a deck, site or campaign that has a field elsewhere. */
  partOfSet?: boolean;
  /** Another field is already visible. */
  fieldAlreadyInView?: boolean;
  /** One headline progress value is shown. */
  headlineProgress?: boolean;
  /** Ask for a finish; clinical subjects are forced to mesh. */
  finish?: "mesh" | "watercolor" | "pixel";
  /** Ask for pixelation (cell size); ignored for clinical subjects. */
  pixelate?: number;
  /** Ask for a texture on the field. */
  texture?: "paper" | "grain" | "halftone" | "linen" | "none";
  /** Treat as communication (announcement, email, newsletter, invite…) so the accent is dots. */
  communication?: boolean;
}
export declare function surfaceFor(query: SurfaceQuery): { surface: "field" | "accent" | "flat"; variant: "dawn" | "lagoon" | "canopy" | "dusk" | null; finish: "mesh" | "watercolor" | "pixel" | null; pixelate: number | null; texture: "paper" | "grain" | "halftone" | "linen" | "none" | null; accent: "line" | "dots" | null; reason: string };

/** A 1920×1080 talk slide. Title, section, closing and figure slides get a field; evidence, quote and statement stay flat with an accent rule. */
export interface SlideProps {
  dotTone?: "ember" | "action" | "ink" | "field";
  dotPitch?: number;
  /** Pixelate the field (any finish). */
  pixelate?: number;
  /** Overlay texture on the field. */
  texture?: "paper" | "grain" | "halftone" | "linen" | "none";
  /** Corner dot gradient: true = top-right, or a corner. Communication only. */
  dots?: boolean | "both" | "top-right" | "top-left" | "bottom-right" | "bottom-left";
  /** Field finish. Default mesh. */
  finish?: "mesh" | "watercolor" | "pixel";
  /** Seed for watercolor and pixel noise; keep one per piece. */
  seed?: number;
  /** Pixel cell size in canvas px (pixel finish). */
  cell?: number;
  kind?: "title" | "section" | "figure" | "evidence" | "quote" | "statement" | "closing";
  /** One variant for the whole deck. */
  variant?: "dawn" | "lagoon" | "canopy" | "dusk";
  /** Override the automatic decision. */
  surface?: "field" | "accent" | "flat";
  /** "sombre" forces every slide flat. */
  tone?: "neutral" | "sombre";
  theme?: "light" | "graphite";
  /** Render scale, e.g. 0.25 for a thumbnail. Default 1. */
  scale?: number;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  /** Section number, e.g. "02". */
  index?: string;
  /** figure slides */
  figure?: string | number | null; unit?: string; label?: string; estimate?: boolean;
  /** Source line (figure, evidence). */
  note?: string;
  /** evidence slides: first row is the header. */
  rows?: string[][];
  /** Footer text (talk, venue, date) and page number. */
  footer?: string; page?: number;
}
export declare function Slide(props: SlideProps): JSX.Element;

/** A 1080×1350 portrait share card: one title, at most one figure, wordmark. Always a field. */
export interface ShareCardProps {
  /** Free layout: wordmark and page index at the top, children below (title/figure props are ignored). */
  children?: React.ReactNode;
  /** Page index for a carousel, e.g. "1 / 2". */
  page?: string;
  /** Canvas height. Default 1350 (4:5); 1920 for a 9:16 story. */
  height?: number;
  /** "flat" for the page ground (with dots, the AI Passport look); default is a field. */
  surface?: "field" | "flat";
  /** Dot field colour and pitch. */
  dotTone?: "ember" | "action" | "ink" | "field";
  dotPitch?: number;
  /** Pixelate the field (any finish). */
  pixelate?: number;
  /** Overlay texture on the field. */
  texture?: "paper" | "grain" | "halftone" | "linen" | "none";
  /** Corner dot gradient: true = top-right, or a corner. Communication only. */
  dots?: boolean | "both" | "top-right" | "top-left" | "bottom-right" | "bottom-left";
  /** Field finish. Default mesh. */
  finish?: "mesh" | "watercolor" | "pixel";
  /** Seed for watercolor and pixel noise; keep one per piece. */
  seed?: number;
  /** Pixel cell size in canvas px (pixel finish). */
  cell?: number;
  variant?: "dawn" | "lagoon" | "canopy" | "dusk";
  theme?: "light" | "graphite";
  scale?: number;
  eyebrow?: string;
  /** ≤ 12 words. Required unless children are given. */
  title?: string;
  figure?: string | number | null; unit?: string; label?: string; note?: string; estimate?: boolean;
  url?: string;
}
export declare function ShareCard(props: ShareCardProps): JSX.Element;

/** A 1200×630 link preview: eyebrow, one line of title, wordmark. Always a field. */
export interface OgImageProps {
  /** "flat" for the page ground (with dots, the AI Passport look); default is a field. */
  surface?: "field" | "flat";
  /** Dot field colour and pitch. */
  dotTone?: "ember" | "action" | "ink" | "field";
  dotPitch?: number;
  /** Pixelate the field (any finish). */
  pixelate?: number;
  /** Overlay texture on the field. */
  texture?: "paper" | "grain" | "halftone" | "linen" | "none";
  /** Corner dot gradient: true = top-right, or a corner. Communication only. */
  dots?: boolean | "both" | "top-right" | "top-left" | "bottom-right" | "bottom-left";
  /** Field finish. Default mesh. */
  finish?: "mesh" | "watercolor" | "pixel";
  /** Seed for watercolor and pixel noise; keep one per piece. */
  seed?: number;
  /** Pixel cell size in canvas px (pixel finish). */
  cell?: number;
  variant?: "dawn" | "lagoon" | "canopy" | "dusk";
  theme?: "light" | "graphite";
  scale?: number;
  eyebrow?: string;
  /** ≤ 10 words. */
  title: string;
  url?: string;
}
export declare function OgImage(props: OgImageProps): JSX.Element;

/** Header for documents and pages: flat with an accent rule by default; `band` gives a short field for a landing page. */
export interface MastheadProps extends React.HTMLAttributes<HTMLElement> {
  /** Flat masthead accent: line (default) or dots. */
  accent?: "line" | "dots";
  /** Band finish, pixelation, texture and seed. */
  finish?: "mesh" | "watercolor" | "pixel";
  pixelate?: number;
  texture?: "paper" | "grain" | "halftone" | "linen" | "none";
  seed?: number;
  eyebrow?: string;
  title: string;
  /** One-sentence standfirst. */
  dek?: string;
  /** Mono meta line: date, reading time, version. */
  meta?: string;
  variant?: "dawn" | "lagoon" | "canopy" | "dusk";
  /** Field band instead of a flat header (landing pages only). */
  band?: boolean;
}
export declare function Masthead(props: MastheadProps): JSX.Element;

type Variant = "dawn" | "lagoon" | "canopy" | "dusk";

/** Watercolor field: seeded pigment blobs with pooled edges, granulation and paper. */
export interface WashProps extends React.HTMLAttributes<HTMLElement> {
  /** Overlay texture. Default "paper" (none when pixelated). */
  texture?: "paper" | "grain" | "halftone" | "linen" | "none";
  /** Pixelate the painting at this cell size, quantised to the field palette. */
  pixelate?: number;
  variant?: Variant;
  /** Same seed, same painting. Default 7. */
  seed?: number;
  /** Built-in paper texture. Default true. */
  paper?: boolean;
  flat?: boolean;
  minHeight?: number | string;
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
}
export declare function Wash(props: WashProps): JSX.Element;

/** Pixel field: the gradient quantised to cells and Bayer-dithered between the four stops. */
export interface PixelFieldProps extends React.HTMLAttributes<HTMLElement> {
  /** Overlay texture. Default none. */
  texture?: "paper" | "grain" | "halftone" | "linen" | "none";
  /** Alias of cell. */
  pixelate?: number;
  variant?: Variant;
  /** Cell size in px. Default 16. */
  cell?: number;
  seed?: number;
  flat?: boolean;
  minHeight?: number | string;
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
}
export declare function PixelField(props: PixelFieldProps): JSX.Element;

/** Texture overlay. Put it as the first child of a container with class `th-textured`. */
export interface TextureProps { kind?: "paper" | "grain" | "halftone" | "linen"; strength?: "low" | "medium"; className?: string }
export declare function Texture(props: TextureProps): JSX.Element;

/** Topographic contour lines, absolutely filling a positioned container. */
export interface ContoursProps { rings?: number; seed?: number; tone?: "line" | "field"; className?: string }
export declare function Contours(props: ContoursProps): JSX.Element;

/** 12×12 pixel mark drawn from tokens. */
export interface PixelSpriteProps { name: "pulse" | "heart" | "robot" | "leaf" | "sun" | "drop" | "dots" | "box" | "slides"; size?: number; label?: string; className?: string }
export declare function PixelSprite(props: PixelSpriteProps): JSX.Element;

/** A halftone dot field fading from a corner (or along a line). One colour; brightness and size fall off together; dots under text are knocked back. */
export interface DotGradientProps {
  /** corner (default), rule, band, fill. */
  shape?: "corner" | "rule" | "band" | "fill";
  /** ember (default), action, ink, or field (variant's strong stops dithered). */
  tone?: "ember" | "action" | "ink" | "field";
  variant?: Variant;
  /** One corner or several, e.g. ["top-right", "bottom-left"]. */
  corner?: string | string[];
  /** Fade radius as a fraction of the box width, per corner. Default 0.75. */
  reach?: number | number[];
  /** Grid pitch in px. Default 36 (corner) or 10 (rule). */
  pitch?: number;
  /** Max dot radius in px. Default 16% of pitch. */
  size?: number;
  /** Falloff exponent. Default 1.6. */
  gamma?: number;
  /** Overall strength multiplier. Default 1. */
  strength?: number;
  /** rule: "end" | "both"; band: "down" | "up". */
  fade?: "end" | "both" | "down" | "up";
  /** Knock dots under sibling text down to 16%. Default true. */
  protectText?: boolean;
  seed?: number;
  className?: string;
  /** Size and place the box (corner fields usually fill the container: position absolute, inset 0). */
  style?: React.CSSProperties;
}
export declare function DotGradient(props: DotGradientProps): JSX.Element;

/** A level as dots: filled up to value, dim after (e.g. tier 3 of 5). */
export interface DotScaleProps { value: number; max?: number; size?: "md" | "lg"; label?: string; className?: string }
export declare function DotScale(props: DotScaleProps): JSX.Element;
