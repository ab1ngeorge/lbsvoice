// Sarvam AI Text-to-Speech Edge Function
// Uses the official sarvamai SDK for Malayalam and English TTS

import "jsr:@supabase/functions-js/edge-runtime.d.ts"

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// Note: In Deno/Edge Functions, we use fetch API directly since npm packages aren't available
// The sarvamai SDK pattern is replicated here for Deno runtime

interface TTSRequest {
    text: string;
    target_language_code: string;
    speaker: string;
    pitch: number;
    pace: number;
    loudness: number;
    speech_sample_rate: number;
    enable_preprocessing: boolean;
    model: string;
}

Deno.serve(async (req: Request) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        return new Response(null, { headers: corsHeaders });
    }

    try {
        const { text, language = 'ml-IN' } = await req.json();

        if (!text) {
            return new Response(
                JSON.stringify({ error: 'Text is required' }),
                { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        const SARVAM_API_KEY = Deno.env.get('SARVAM_API_KEY');

        if (!SARVAM_API_KEY) {
            // Fallback: Return text for browser TTS
            return new Response(
                JSON.stringify({
                    text,
                    language,
                    useBrowserTTS: true,
                    message: 'Sarvam API key not configured. Using browser TTS.'
                }),
                { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        // Sarvam AI TTS request - matching SDK format
        const ttsRequest: TTSRequest = {
            text: text,
            target_language_code: language === 'ml-IN' ? 'ml-IN' : 'en-IN',
            speaker: language === 'ml-IN' ? 'arya' : 'arvind', // arya for Malayalam, arvind for English
            pitch: 0,
            pace: 1,
            loudness: 1,
            speech_sample_rate: 22050,
            enable_preprocessing: true,
            model: 'bulbul:v2'
        };

        // Call Sarvam AI TTS API (SDK-equivalent request)
        const sarvamResponse = await fetch('https://api.sarvam.ai/text-to-speech', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'api-subscription-key': SARVAM_API_KEY,
            },
            body: JSON.stringify(ttsRequest),
        });

        if (!sarvamResponse.ok) {
            const errorText = await sarvamResponse.text();
            console.error('Sarvam API error:', sarvamResponse.status, errorText);
            throw new Error(`Sarvam API error: ${sarvamResponse.status}`);
        }

        const audioData = await sarvamResponse.json();

        return new Response(
            JSON.stringify({
                audio: audioData.audios?.[0] || audioData.audio_content,
                language,
                useBrowserTTS: false
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );

    } catch (error) {
        console.error('Error:', error);
        return new Response(
            JSON.stringify({
                error: 'TTS service unavailable',
                useBrowserTTS: true
            }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }
});
