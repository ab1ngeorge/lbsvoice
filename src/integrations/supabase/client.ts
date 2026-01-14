import { createClient } from '@supabase/supabase-js';

// These will be replaced with actual values from environment or user configuration
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Function to call the college-chat edge function
export async function callCollegeChat(message: string, language: string = 'en') {
    try {
        const { data, error } = await supabase.functions.invoke('college-chat', {
            body: { message, language }
        });

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error calling college-chat:', error);
        throw error;
    }
}

// Function to call the sarvam-tts edge function
export async function callSarvamTTS(text: string, language: string = 'ml-IN') {
    try {
        const { data, error } = await supabase.functions.invoke('sarvam-tts', {
            body: { text, language }
        });

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error calling sarvam-tts:', error);
        throw error;
    }
}
