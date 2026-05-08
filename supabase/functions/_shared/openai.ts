import OpenAI from 'https://deno.land/x/openai@v4.52.7/mod.ts'

export function getOpenAIClient() {
  return new OpenAI({ apiKey: Deno.env.get('OPENAI_API_KEY')! })
}
