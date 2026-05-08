import { supabase } from '@/lib/supabase'
import type { SlideData, BrandKit, DeckBrief, DesignStyle } from '@/types'

const FUNCTIONS_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`

export async function restyleSlides(
  presentationId: string,
  slides: SlideData[],
  brandKit: BrandKit,
  designStyle: DesignStyle,
  deckBrief: DeckBrief
) {
  const session = await supabase.auth.getSession()
  const accessToken = session.data.session?.access_token

  const response = await fetch(`${FUNCTIONS_URL}/ai-restylize`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      presentationId,
      slides,
      brandKit,
      designStyle,
      deckBrief,
    }),
  })

  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.error || 'Failed to restyle slides')
  }

  return data
}
