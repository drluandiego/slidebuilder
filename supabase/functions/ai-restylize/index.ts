import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { handleCors, corsHeaders } from '../_shared/cors.ts'
import { getOpenAIClient } from '../_shared/openai.ts'
import { getServiceClient } from '../_shared/db.ts'
import type { SlideData, BrandKit, DeckBrief, DesignStyle } from '../_shared/types.ts'

interface RequestBody {
  presentationId: string
  slides: SlideData[]
  brandKit: BrandKit
  designStyle: DesignStyle
  deckBrief: DeckBrief
}

const DESIGN_SYSTEM = `
## DESIGN PRINCIPLES (Professional Presentation Standards)

### Color Dominance
- One color must dominate (60-70% visual weight)
- 1-2 supporting tones + one sharp accent
- NEVER give all colors equal weight
- Dark backgrounds for title + conclusion slides, light for content ("sandwich" structure)
- OR commit to dark throughout for a premium feel

### Visual Motif
- Pick ONE distinctive element and repeat it across every slide:
  - Rounded image frames
  - Icons in colored circles
  - Thick single-side borders
  - Frosted glass cards
  - Hard drop shadows
- Carry it consistently — don't mix motifs randomly

### Color Palettes (Choose one that matches the topic)
- Midnight Executive: #1E2761 (navy) / #CADCFC (ice blue) / #FFFFFF
- Forest & Moss: #2C5F2D (forest) / #97BC62 (moss) / #F5F5F5
- Coral Energy: #F96167 (coral) / #F9E795 (gold) / #2F3C7E
- Warm Terracotta: #B85042 (terracotta) / #E7E8D1 (sand) / #A7BEAE
- Ocean Gradient: #065A82 (deep blue) / #1C7293 (teal) / #21295C
- Charcoal Minimal: #36454F (charcoal) / #F2F2F2 (off-white) / #212121
- Teal Trust: #028090 (teal) / #00A896 (seafoam) / #02C39A
- Berry & Cream: #6D2E46 (berry) / #A26769 (dusty rose) / #ECE2D0
- Sage Calm: #84B59F (sage) / #69A297 (eucalyptus) / #50808E
- Cherry Bold: #990011 (cherry) / #FCF6F5 (off-white) / #2F3C7E

### Typography Rules
- Slide title: 36-44pt bold
- Section header: 20-24pt bold
- Body text: 14-16pt
- Captions: 10-12pt muted
- Choose an interesting font pairing — don't default to Arial
- Header fonts with personality + clean body font
- NEVER center body text — left-align paragraphs and lists; center ONLY titles

### Spacing Rules
- 0.5" minimum margins from slide edges
- 0.3-0.5" between content blocks
- Leave breathing room — don't fill every inch
- NEVER use accent lines under titles (hallmark of AI-generated slides)

### Slide Layout Variety
- Vary layouts across slides: columns, cards, callouts, grids
- Every slide needs a visual element — image, chart, icon, or shape
- Text-only slides are forgettable
- Layout options:
  - Two-column (text left, illustration right)
  - Icon + text rows (icon in colored circle, bold header, description below)
  - 2x2 or 2x3 grid (image on one side, grid of content blocks on other)
  - Half-bleed image (full left or right side) with content overlay
  - Large stat callouts (big numbers 60-72pt with small labels)
  - Comparison columns (before/after, pros/cons)
  - Timeline or process flow (numbered steps, arrows)

### Visual Polish
- Icons in small colored circles next to section headers
- Italic accent text for key stats or taglines
- Thick borders on elements (for bold styles) or frosted glass (for premium)

### AVOID (Common AI Slide Mistakes)
- Don't repeat the same layout across slides
- Don't center body text
- Don't skimp on size contrast (titles need 36pt+ vs 14-16pt body)
- Don't default to generic blue
- Don't mix spacing randomly
- Don't style one slide and leave the rest plain
- Don't create text-only slides
- Don't forget text box padding (set margin: 0 or offset shapes)
- Don't use low-contrast elements (icons AND text need strong contrast)
- NEVER use accent lines under titles
- Don't use leftover placeholder text (XXXX, lorem ipsum, "this page layout")
`

serve(async (req) => {
  const cors = handleCors(req)
  if (cors) return cors

  try {
    const { presentationId, slides, brandKit, designStyle, deckBrief }: RequestBody = await req.json()

    if (!slides?.length || !brandKit || !designStyle) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const openai = getOpenAIClient()

    const systemPrompt = `You are an elite presentation designer and visual storyteller. You create presentations that look like they were designed by a top-tier human designer — not by AI.

${DESIGN_SYSTEM}

BRAND KIT:
${JSON.stringify(brandKit, null, 2)}

DESIGN STYLE:
${JSON.stringify(designStyle, null, 2)}

DECK BRIEF:
${JSON.stringify(deckBrief, null, 2)}

YOUR TASK:
1. Improve titles to be more impactful and clear (use power words)
2. Rewrite content keeping the original message but with persuasive, concise language
3. Assign an appropriate layout type for EACH slide (vary them!)
4. If dense bullets exist, transform into storytelling, stats callouts, or split into multiple slides
5. Generate self-contained HTML for each slide with inline CSS
6. HTML dimensions: 720pt width × 405pt height (16:9)
7. Apply the Brand Kit colors and fonts strictly
8. Follow the Design Style signature elements
9. Use the spacing rules: 0.5" margins, 0.3-0.5" between blocks
10. Ensure strong contrast for all text and icons
11. NEVER use placeholder text, lorem ipsum, or generic filler
12. NEVER use accent lines under titles
13. Every slide MUST have at least one visual element (shape, icon placeholder, chart area, or image placeholder)

Return ONLY valid JSON in this exact format:
{
  "slides": [
    {
      "slide_index": 0,
      "slide_type": "cover|content|chart|quote|section|team|timeline|closing|agenda|statistics",
      "generated_title": "...",
      "generated_content": "...",
      "generated_html": "<html>...self-contained HTML with inline CSS...</html>",
      "layout_type": "title-only|title-content|two-column|image-right|full-image|stats-callout|comparison|timeline|grid-cards"
    }
  ]
}`

    const userPrompt = `Original slides to restyle into a professional presentation:\n${JSON.stringify(slides, null, 2)}`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 16000,
      response_format: { type: 'json_object' },
    })

    const rawContent = completion.choices[0].message.content
    if (!rawContent) {
      throw new Error('Empty response from OpenAI')
    }

    const result = JSON.parse(rawContent)

    // Save results to database
    const supabase = getServiceClient()

    for (const slide of result.slides) {
      await supabase
        .from('slides')
        .update({
          generated_title: slide.generated_title,
          generated_content: slide.generated_content,
          generated_html: slide.generated_html,
          slide_type: slide.slide_type,
          layout_type: slide.layout_type,
          status: 'generated',
        })
        .eq('presentation_id', presentationId)
        .eq('slide_index', slide.slide_index)
    }

    await supabase
      .from('presentations')
      .update({ status: 'completed', updated_at: new Date().toISOString() })
      .eq('id', presentationId)

    return new Response(
      JSON.stringify({ success: true, slides: result.slides }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    console.error('Error in ai-restylize:', error)
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
