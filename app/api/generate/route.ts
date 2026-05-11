import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const VISUAL_HEAVY = [
  'poster',
  'infographic',
  'carousel',
  'banner',
  'thumbnail',
  'quote',
  'news',
  'advertisement',
  'ad',
];

const PHOTO_ONLY = [
  'reel',
  'story',
  'short',
  'video',
  'food',
  'foods',
];

type FormatClass =
  | 'visual_heavy'
  | 'photo_background'
  | 'standard';

// =========================
// FORMAT CLASSIFIER
// =========================

function classifyFormat(format: string): FormatClass {

  const f = format.toLowerCase();

  if (VISUAL_HEAVY.some(v => f.includes(v))) {
    return 'visual_heavy';
  }

  if (PHOTO_ONLY.some(v => f.includes(v))) {
    return 'photo_background';
  }

  return 'standard';
}

// =========================
// CATEGORY ENGINE
// =========================

function getCategoryDirection(category: string): string {

  const c = category.toLowerCase();

  if (
    c.includes('news') ||
    c.includes('war') ||
    c.includes('breaking')
  ) {

    return `
Reuters editorial realism,
BBC documentary atmosphere,
CNN breaking-news urgency,
cinematic war-report aesthetic,
dramatic environmental storytelling,
dark navy tones,
burnt orange lighting,
HUD overlays,
emergency typography,
broadcast-grade composition.
`;
  }

  if (
    c.includes('food') ||
    c.includes('foods') ||
    c.includes('drink')
  ) {

    return `
Premium commercial food photography,
mouth-watering realism,
studio food lighting,
macro textures,
condensation droplets,
luxury restaurant advertising aesthetic.
`;
  }

  if (
    c.includes('advertisement') ||
    c.includes('branding') ||
    c.includes('ad')
  ) {

    return `
Luxury commercial campaign visuals,
Nike campaign energy,
Apple keynote aesthetic,
Netflix promotional composition,
premium brand storytelling,
high-end advertising realism.
`;
  }

  return `
Cinematic premium social media visuals,
high emotional storytelling,
modern composition.
`;
}

// =========================
// STYLE PRESET ENGINE
// =========================

function getStylePreset(style: string): string {

  const s = style.toLowerCase();

  if (s.includes('luxury')) {
    return `
Luxury commercial aesthetic,
premium gold accents,
expensive visual hierarchy,
high-end fashion campaign atmosphere.
`;
  }

  if (s.includes('cyberpunk')) {
    return `
Cyberpunk neon atmosphere,
futuristic holograms,
dark sci-fi environments,
electric lighting effects.
`;
  }

  if (s.includes('minimal')) {
    return `
Apple-style clean minimalism,
large negative space,
clean premium composition,
soft shadows.
`;
  }

  if (s.includes('warzone')) {
    return `
Reuters battlefield realism,
dust,
smoke,
war-documentary atmosphere,
high tension visuals.
`;
  }

  if (s.includes('sports')) {
    return `
Nike sports campaign energy,
dynamic movement,
high-adrenaline visuals,
powerful athlete framing.
`;
  }

  if (s.includes('dark')) {
    return `
Dark moody atmosphere,
deep blacks,
cinematic shadows,
dramatic contrast.
`;
  }

  return `
Hollywood blockbuster cinematic composition,
epic visual storytelling,
high-end cinematic atmosphere.
`;
}

// =========================
// QUALITY ENGINE
// =========================

function getQualityLevel(level: string): string {

  const q = level.toLowerCase();

  if (q.includes('insane')) {

    return `
16K ultra-detailed realism,
Oscar-level cinematic composition,
extreme micro-details,
hyper-real textures,
Hollywood blockbuster quality,
museum-grade visual quality,
ultra complex lighting,
masterpiece visual engineering.
`;
  }

  if (q.includes('ultra')) {

    return `
8K ultra-HD,
high-end cinematic realism,
premium lighting,
sharp details,
award-winning composition.
`;
  }

  if (q.includes('premium')) {

    return `
premium commercial quality,
cinematic composition,
professional-grade lighting,
clean visual hierarchy.
`;
  }

  return `
standard high-quality social media visual.
`;
}

// =========================
// PLATFORM ENGINE
// =========================

function getPlatformPreset(platform: string): string {

  const p = platform.toLowerCase();

  if (p.includes('instagram')) {

    return `
Instagram-optimized visual,
bold focal point,
high contrast,
scroll-stopping composition,
viral visual energy.
`;
  }

  if (p.includes('facebook')) {

    return `
Facebook engagement-focused visuals,
easy-to-read typography,
emotionally engaging storytelling.
`;
  }

  if (p.includes('tiktok')) {

    return `
TikTok-style aggressive hooks,
fast attention visuals,
youth-focused viral composition.
`;
  }

  if (p.includes('linkedin')) {

    return `
Professional LinkedIn aesthetic,
clean premium corporate visuals,
trustworthy composition.
`;
  }

  if (p.includes('pinterest')) {

    return `
Pinterest-optimized design,
beautiful aesthetic composition,
highly saveable layout.
`;
  }

  return `
Modern premium social media visuals.
`;
}

// =========================
// CAMERA ENGINE
// =========================

function getCameraDirection(category: string): string {

  const c = category.toLowerCase();

  if (c.includes('food')) {

    return `
Macro food photography,
85mm macro lens,
cinematic food lighting,
close-up texture detail.
`;
  }

  if (c.includes('news')) {

    return `
Documentary-style camera work,
cinematic drone shots,
journalistic realism,
battlefield perspective.
`;
  }

  if (c.includes('fitness')) {

    return `
Low-angle hero framing,
dynamic sports photography,
high-energy movement shots.
`;
  }

  if (c.includes('advertisement')) {

    return `
Luxury commercial camera work,
anamorphic lens,
premium product framing,
cinematic ad composition.
`;
  }

  return `
Cinematic professional photography.
`;
}

// =========================
// TYPOGRAPHY ENGINE
// =========================

function getTypographyDirection(category: string): string {

  const c = category.toLowerCase();

  if (c.includes('news')) {

    return `
Aggressive breaking-news typography,
broadcast-news hierarchy,
bold emergency headlines.
`;
  }

  if (c.includes('food')) {

    return `
Rounded premium food typography,
friendly commercial hierarchy,
clean menu-style font system.
`;
  }

  if (c.includes('advertisement')) {

    return `
Luxury brand typography,
Apple/Nike-style hierarchy,
premium minimal fonts.
`;
  }

  return `
Modern cinematic typography hierarchy.
`;
}

// =========================
// MAIN PROMPT ENGINE
// =========================

function buildImagePromptInstruction(
  format: string,
  aspectRatio: string,
  topic: string,
  brandName: string,
  formatClass: FormatClass
): string {

  const isVertical =
    aspectRatio.includes('9:16') ||
    aspectRatio.includes('4:5');

  const brandRule = brandName
    ? `
The brand name "${brandName}" must appear ONLY as a small premium typography-based logo.
Keep branding subtle and cinematic.
Best placement:
top-left,
bottom-left,
bottom-center,
or clean negative-space zones.
Never overpower the composition.
`
    : `
Reserve clean space for future logo placement.
`;

  if (formatClass === 'visual_heavy') {

    return `
Create an ultra-premium ${format} design about "${topic}" in ${aspectRatio} format.

Create one dominant cinematic hero scene.

Use:
hyper-realistic cinematic composition,
Hollywood blockbuster atmosphere,
editorial advertising realism,
Octane Render,
Unreal Engine 5,
Cinema4D,
8K ultra-HD,
volumetric lighting,
HDR color grading.

COMPOSITION:
${isVertical
  ? `
Vertical cinematic layout,
strong focal point,
foreground/midground/background separation.
`
  : `
Balanced widescreen cinematic composition,
rule-of-thirds layout.
`
}

DEPTH:
particles,
fog,
smoke,
light streaks,
ambient dust,
micro-detail overlays.

LIGHTING:
god rays,
rim lighting,
deep shadows,
reflective highlights,
soft cinematic bloom.

TEXTURE:
brushed metal,
glass reflections,
film grain,
grunge overlays,
heat distortion.

TYPOGRAPHY:
Typography deeply integrated into artwork.
Text must feel physically embedded into scene.

HEADLINE:
Massive cinematic title.
Premium typography hierarchy.

${brandRule}

NEGATIVE PROMPT:
cheap poster look,
flat lighting,
low contrast,
blurry details,
pixelated text,
watermark,
messy composition.

QUALITY TAGS:
masterpiece,
trending on Behance,
ArtStation featured,
Netflix documentary aesthetic,
Apple keynote presentation quality.
`;
  }

  if (formatClass === 'photo_background') {

    return `
Create a cinematic background scene for "${topic}" in ${aspectRatio} format.

Luxury cinematic photography,
Sony A7R IV,
24mm lens,
f/2.8,
shallow DOF,
8K realism.

No text.
No watermark.

Use:
cinematic fog,
golden-hour lighting,
neon reflections,
premium atmosphere,
soft bloom.
`;
  }

  return `
Create a premium cinematic social media visual for "${topic}" in ${aspectRatio} format.

Use:
commercial advertising realism,
cinematic lighting,
8K quality,
luxury composition,
editorial photography.

${brandRule}
`;
}

// =========================
// SAFE JSON PARSER
// =========================

function safeJsonParse(content: string) {

  try {

    return JSON.parse(content);

  } catch {

    const cleaned =
      content
        .replace(/^```json/i, '')
        .replace(/^```/, '')
        .replace(/```$/, '')
        .trim();

    const match =
      cleaned.match(/\{[\s\S]*\}/);

    if (!match) {
      throw new Error(
        'Invalid JSON response'
      );
    }

    return JSON.parse(match[0]);
  }
}

// =========================
// API ROUTE
// =========================

export async function POST(
  req: NextRequest
) {

  try {

    const body =
      await req.json();

    const {
      category,
      topic,
      format,
      aspectRatio,
      brandName = '',
      language,
      stylePreset = 'Cinematic',
      qualityLevel = 'Ultra',
      platformPreset = 'Instagram',
    } = body;

    if (!topic || !format) {

      return NextResponse.json(
        {
          error:
            'Missing required fields'
        },
        {
          status: 400
        }
      );
    }

    const formatClass =
      classifyFormat(format);

    const categoryDirection =
      getCategoryDirection(category);

    const styleDirection =
      getStylePreset(stylePreset);

    const qualityDirection =
      getQualityLevel(qualityLevel);

    const platformDirection =
      getPlatformPreset(platformPreset);

    const cameraDirection =
      getCameraDirection(category);

    const typographyDirection =
      getTypographyDirection(category);

    const languageInstruction =
      language === 'Sinhala'
        ? `
Caption and hashtags must be written in Sinhala Unicode.
Image prompt must ALWAYS remain in English.
`
        : `
All output must be in English.
`;

    const imagePromptInstruction =
      buildImagePromptInstruction(
        format,
        aspectRatio,
        topic,
        brandName,
        formatClass
      );

    const systemPrompt = `
You are an elite AI art director
and viral content strategist.

Topic="${topic}"
Category="${category}"
Format="${format}"
AspectRatio="${aspectRatio}"

${categoryDirection}

${styleDirection}

${qualityDirection}

${platformDirection}

${cameraDirection}

${typographyDirection}

${languageInstruction}

Avoid generic AI wording.

Every output must feel:
cinematic,
premium,
visually expensive,
emotionally powerful,
and professionally art directed.

The image prompt should feel like
a $50,000 creative agency campaign brief.

JSON RULES:
Return ONLY raw JSON.

Required keys:
imagePrompt
caption
hashtags

No markdown.
No explanations.
`;

    const completion =
      await groq.chat.completions.create({

        model:
          'llama-3.3-70b-versatile',

        temperature: 0.95,

        max_tokens: 3500,

        response_format: {
          type: 'json_object',
        },

        messages: [

          {
            role: 'system',
            content: systemPrompt,
          },

          {
            role: 'user',
            content:
`
Create a complete viral content package.

IMAGE PROMPT:
${imagePromptInstruction}

CAPTION:
Create a viral social media caption.

HASHTAGS:
Generate exactly 7 hashtags.
`,
          },
        ],
      });

    const raw =
      completion
        .choices?.[0]
        ?.message
        ?.content;

    if (!raw) {

      throw new Error(
        'Empty AI response'
      );
    }

    const parsed =
      safeJsonParse(raw);

    return NextResponse.json(parsed);

  } catch (error) {

    console.error(
      '[Content Generator Error]',
      error
    );

    return NextResponse.json(
      {
        error:
          'Failed to generate content',
        detail:
          error instanceof Error
            ? error.message
            : 'Unknown error',
      },
      {
        status: 500,
      }
    );
  }
}