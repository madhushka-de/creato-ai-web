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
// CATEGORY STYLE ENGINE
// =========================

function getCategoryDirection(category: string): string {

  const c = category.toLowerCase();

  // NEWS
  if (
    c.includes('news') ||
    c.includes('war') ||
    c.includes('breaking')
  ) {

    return `
CATEGORY DIRECTION — NEWS / BREAKING NEWS:

Create visuals with:
Reuters editorial realism,
BBC documentary atmosphere,
CNN breaking-news urgency,
cinematic war-report aesthetic,
dramatic environmental storytelling.

Use:
dark navy,
burnt orange,
smoke,
dust,
cinematic destruction,
map overlays,
HUD elements,
emergency typography,
broadcast-grade layouts.

The scene must feel realistic,
urgent,
and emotionally powerful.
`;
  }

  // FOODS
  if (
    c.includes('food') ||
    c.includes('foods') ||
    c.includes('drink') ||
    c.includes('beverage')
  ) {

    return `
CATEGORY DIRECTION — FOOD / DRINK:

Create premium commercial food photography.

Use:
mouth-watering realism,
studio lighting,
fresh ingredient splashes,
macro textures,
condensation droplets,
premium packaging presentation,
high-end advertising aesthetic.

Visuals should feel:
fresh,
luxurious,
clean,
appetizing,
and commercial-agency quality.

Use strong color contrast
and realistic food texture detail.
`;
  }

  // ADVERTISEMENTS
  if (
    c.includes('advertisement') ||
    c.includes('advertisements') ||
    c.includes('ad') ||
    c.includes('branding')
  ) {

    return `
CATEGORY DIRECTION — ADVERTISEMENT:

Create luxury commercial campaign visuals.

Visual style should feel like:
Nike campaign,
Apple keynote visuals,
Netflix promo art,
Red Bull commercial poster,
luxury product launch campaign.

Focus on:
brand storytelling,
clean hierarchy,
premium composition,
high-end advertising realism,
and emotional visual impact.

The result must feel expensive,
modern,
viral,
and globally marketable.
`;
  }

  // DEFAULT
  return `
CATEGORY DIRECTION:

Create cinematic premium visuals
with strong emotional storytelling,
high-end composition,
and modern social media appeal.
`;
}

// =========================
// PROMPT ENGINE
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

  const cinematicEngine = `
ultra-realistic cinematic composition,
hyper-detailed visual storytelling,
Hollywood blockbuster atmosphere,
AAA game cinematic quality,
editorial advertising aesthetic,
Octane Render,
Unreal Engine 5,
Cinema4D,
ray-traced global illumination,
volumetric lighting,
8K ultra-HD,
extreme micro-details,
HDR color grading,
award-winning Behance presentation`;

  const typographyRule = `
Typography must be deeply integrated INTO the artwork itself.
Text is NOT floating.
Text interacts with lighting, smoke, particles, reflections, depth, perspective, and environment.
Use premium cinematic typography hierarchy with giant headline + smaller supporting text.
`;

  const brandRule = brandName
    ? `
BRAND INTEGRATION:

The brand name "${brandName}" MUST appear ONLY as a small clean text-based logo.

CRITICAL RULES:
- Brand text must NEVER dominate the composition.
- Keep the brand name subtle, premium, and minimal.
- Use ONLY typography-based branding.
- No giant logos.
- No oversized watermark feel.
- No distracting placement.

BEST PLACEMENT LOGIC:
- Automatically place the brand name in the visually safest area.
- Prefer:
  top-left corner,
  bottom-center,
  bottom-left,
  or clean negative-space zones.
- Placement must adapt intelligently to the composition.

STYLE:
minimal luxury typography,
small modern sans-serif logo,
subtle glow,
clean emboss,
matte white,
soft metallic,
or elegant monochrome finish.

The brand text should feel like:
Netflix documentary branding,
Nike campaign footer,
Apple keynote corner branding,
or premium movie-poster studio mark.

Maintain strong visual hierarchy:
MAIN SUBJECT > HEADLINE > SUPPORTING ELEMENTS > BRAND NAME.

Brand presence should feel expensive and professional,
NOT loud or intrusive.
`
    : `
Reserve safe clean negative space for future logo placement.
`;

  // =========================
  // POSTERS / INFOGRAPHICS
  // =========================

  if (formatClass === 'visual_heavy') {

    return `
"imagePrompt":
Create an ultra-premium ${format} design about "${topic}" in ${aspectRatio} format.

MAIN VISUAL CONCEPT:
Create ONE dominant hero scene with cinematic storytelling.
The visual must instantly communicate emotion, scale, intensity, and meaning.
Avoid generic stock-photo look completely.

VISUAL STYLE:
${cinematicEngine}

COMPOSITION:
${isVertical
  ? `
Vertical blockbuster layout.
Strong focal point in center-upper frame.
Foreground / midground / background depth separation.
Large cinematic empty zones for typography.
`
  : `
Balanced cinematic widescreen composition.
Rule-of-thirds layout.
Strong directional eye flow.
`
}

DEPTH & LAYERS:
Include:
foreground particles,
midground subject,
background atmosphere,
depth haze,
volumetric fog,
light streaks,
cinematic smoke,
ambient dust,
subtle debris,
micro-texture overlays.

LIGHTING:
Use cinematic contrast lighting:
orange fire glow,
cold blue shadows,
rim lighting,
god rays,
reflective highlights,
soft bloom,
realistic shadow falloff.

TEXTURE DETAILS:
brushed metal,
wet reflections,
scratched surfaces,
grunge overlays,
film grain,
paper texture,
glass reflections,
carbon fiber,
neon diffusion,
heat distortion.

COLOR SYSTEM:
Use intentional cinematic palette:
deep charcoal black,
burnt orange,
electric red,
neon teal,
warm gold accents.
High contrast but premium.

CAMERA:
Sony A7R IV,
cinematic anamorphic lens,
f/1.8 aperture,
shallow depth of field,
hyper-real reflections,
realistic perspective distortion.

TYPOGRAPHY:
${typographyRule}

HEADLINE STYLE:
Massive bold cinematic title.
Looks physically embedded into scene.
Premium font aesthetic similar to:
Bebas Neue,
Anton,
Oswald,
or modern luxury editorial typography.

INFOGRAPHIC QUALITY:
If information cards exist:
use futuristic HUD panels,
glassmorphism UI,
clean spacing,
thin glowing borders,
premium data visualization,
high-end infographic hierarchy.

EMOTIONAL IMPACT:
The image must trigger:
instant awe,
urgency,
power,
curiosity,
or inspiration within 1 second.

BRAND:
${brandRule}

NEGATIVE PROMPT:
low quality,
cheap poster look,
bad anatomy,
flat lighting,
low contrast,
pixelated text,
messy composition,
watermark,
stock image appearance,
weak typography,
blurry details.

FINAL QUALITY TAGS:
masterpiece,
viral social media design,
luxury cinematic poster,
Netflix documentary aesthetic,
Reuters editorial quality,
Apple keynote presentation quality,
ultra-sharp details,
print-ready,
trending on Behance,
ArtStation featured,
Visual by AI PROMPT GALLERY.
`;
  }

  // =========================
  // REELS / STORIES
  // =========================

  if (formatClass === 'photo_background') {

    return `
"imagePrompt":
Create a cinematic background scene for "${topic}" in ${aspectRatio} format.

STYLE:
minimal cinematic photography,
premium atmosphere,
luxury social media aesthetic,
Sony A7R IV,
24mm lens,
f/2.8,
shallow depth of field,
8K ultra realistic.

ENVIRONMENT:
Highly atmospheric scene with realistic lighting and strong depth.
No text.
No UI.
No watermark.

LIGHTING:
golden hour glow,
neon reflections,
cinematic moody shadows,
soft bloom,
fog atmosphere.

QUALITY:
hyper realistic,
film still quality,
Netflix cinematic look,
premium advertisement photography,
masterpiece.
`;
  }

  // =========================
  // STANDARD
  // =========================

  return `
"imagePrompt":
Create a premium cinematic social media visual for "${topic}" in ${aspectRatio} format.

STYLE:
ultra realistic,
premium commercial advertising,
editorial photography,
Octane render,
cinematic lighting,
8K quality,
luxury composition.

SUBJECT:
Highly detailed hero subject with emotional storytelling and premium composition.

LIGHTING:
dramatic soft lighting,
rim light,
volumetric atmosphere,
cinematic shadows.

COLOR:
deep cinematic color grading with premium contrast.

CAMERA:
Sony A7R IV,
85mm portrait lens,
f/1.4,
shallow DOF.

${brandRule}

QUALITY TAGS:
masterpiece,
hyper detailed,
premium advertising,
viral social media aesthetic,
Behance quality.
`;
}

// =========================
// API ROUTE
// =========================

export async function POST(req: NextRequest) {

  try {

    const body = await req.json();

    const {
      category,
      topic,
      format,
      aspectRatio,
      brandName = '',
      language,
    } = body;

    if (!topic || !format) {

      return NextResponse.json(
        {
          error: 'Missing required fields: topic, format',
        },
        {
          status: 400,
        }
      );
    }

    const formatClass =
      classifyFormat(format);

    const isVisual =
      formatClass === 'visual_heavy';

    const categoryDirection =
      getCategoryDirection(category);

    const languageInstruction =
      language === 'Sinhala'
        ? `
"caption" සහ "hashtags" Sinhala script (සිංහල) වලින් ලිවිය යුතුයි.
"imagePrompt" සෑම විටම English පමණි.
THIS IS AN ABSOLUTE RULE.
`
        : `
All three fields MUST be in English.
`;

    const brandCaptionNote =
      brandName
        ? `
Brand name "${brandName}" MUST appear naturally in the caption.
Weave it into the storytelling naturally.
`
        : '';

    const imagePromptInstruction =
      buildImagePromptInstruction(
        format,
        aspectRatio,
        topic,
        brandName,
        formatClass
      );

    const systemPrompt = `
You are an elite viral social media strategist
and world-class AI art director.

Task Context:
Topic="${topic}"
Category="${category}"
Format="${format}"
Aspect Ratio="${aspectRatio}"
${brandName ? `Brand="${brandName}"` : ''}

${categoryDirection}

${languageInstruction}

Avoid generic AI art wording.
Every scene must feel uniquely directed and visually intentional.

IMAGE PROMPT MUST FEEL LIKE
A $50,000 CREATIVE AGENCY CAMPAIGN BRIEF.

The image prompt must feel:
cinematic,
premium,
emotionally powerful,
composition-aware,
deeply art directed,
and visually expensive.

Never generate lazy prompts.
Never generate generic AI wording.
Every output must feel handcrafted by a senior creative director.

⚠️ OUTPUT RULES — VIOLATING ANY RULE = FAILURE

- Respond ONLY with raw JSON.
- No markdown.
- No backticks.
- No explanations.
- No intro text.
- No extra commentary.

JSON MUST contain EXACTLY 3 keys:

1. "imagePrompt"
2. "caption"
3. "hashtags"

No extra keys allowed.

${imagePromptInstruction}

"caption":
- Line 1:
Scroll-stopping hook.
Maximum 10 words.

- Lines 2–4:
Emotion,
storytelling,
controversy,
value,
or curiosity.

- Use emojis naturally.
- Do NOT overuse emojis.

${isVisual
  ? `
- Add a powerful CTA at the end.
`
  : ''}

${brandCaptionNote}

${language === 'Sinhala'
  ? `
Entire caption MUST be in Sinhala Unicode.
`
  : `
Caption must be English only.
`
}

"hashtags":
- EXACTLY 7 hashtags.
- One single space-separated string.
- Mix:
2 mega hashtags,
3 niche hashtags,
2 topic/brand hashtags.

${language === 'Sinhala'
  ? `
Use 3-4 Sinhala hashtags
and 3-4 English hashtags.
`
  : `
English hashtags only.
`
}

Example:
#design #poster #cinematic #branding #viral #aiart #socialmedia
`;

    const chatCompletion =
      await groq.chat.completions.create({

        messages: [

          {
            role: 'system',
            content: systemPrompt,
          },

          {
            role: 'user',
            content:
`Create a world-class viral social media content package.

Topic: "${topic}"
Format: "${format}"
Aspect Ratio: "${aspectRatio}"

${brandName
  ? `Brand: "${brandName}"`
  : 'No brand provided.'
}

The image prompt must feel
cinematic,
premium,
high-budget,
and visually unforgettable.`,
          },
        ],

        model: 'llama-3.3-70b-versatile',

        temperature: 0.95,

        max_tokens: 3500,

        response_format: {
          type: 'json_object',
        },
      });

    const rawContent =
      chatCompletion.choices[0]?.message?.content;

    if (!rawContent) {
      throw new Error(
        'Empty response from model'
      );
    }

    // =========================
    // CLEAN RESPONSE
    // =========================

    const cleaned = rawContent
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    let parsed: Record<string, string>;

    try {

      parsed = JSON.parse(cleaned);

    } catch {

      const match =
        cleaned.match(/\{[\s\S]*\}/);

      if (!match) {

        throw new Error(
          'Model returned invalid JSON'
        );
      }

      parsed = JSON.parse(match[0]);
    }

    // =========================
    // VALIDATION
    // =========================

    const required = [
      'imagePrompt',
      'caption',
      'hashtags',
    ];

    const missing =
      required.filter(
        key => !parsed[key]
      );

    if (missing.length > 0) {

      throw new Error(
        `Missing required fields: ${missing.join(', ')}`
      );
    }

    return NextResponse.json(parsed);

  } catch (error) {

    console.error(
      '[Content Generator Error]',
      error
    );

    return NextResponse.json(
      {
        error: 'Failed to generate content',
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