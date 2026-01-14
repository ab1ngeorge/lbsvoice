// Language Detection Utility for LBS College Voice Assistant
// Detects Malayalam script, Manglish (romanized Malayalam), or English

export type DetectedLanguage = 'ml-IN' | 'ml-Latn' | 'en-IN';

export interface LanguageDetectionResult {
    language: DetectedLanguage;
    confidence: 'high' | 'medium' | 'low';
    script: 'malayalam' | 'latin';
}

// Malayalam Unicode range: \u0D00-\u0D7F
const MALAYALAM_REGEX = /[\u0D00-\u0D7F]/;

// Common Manglish words and patterns (romanized Malayalam)
const MANGLISH_PATTERNS = [
    // Question words
    'enthu', 'enthanu', 'enthokke', 'ethra', 'evide', 'evideyanu', 'engane', 'eppo', 'eppol', 'aaranu', 'aaru',
    // Common words
    'und', 'undu', 'undoo', 'ille', 'illa', 'aanu', 'anu', 'alle', 'venam', 'venamenkil', 'veno',
    'ariyaan', 'ariyam', 'parayam', 'parayamo', 'chodhikku', 'chodhikkam',
    // Verbs
    'padikkan', 'padikkam', 'cheyyam', 'cheyyaan', 'cherum', 'kittum', 'kittuo',
    // Places and things
    'college', 'hostel', 'canteen', 'library', 'thamasu', 'thamasam',
    // Greetings
    'namaskar', 'namaskaram', 'sugham', 'sughamano', 'nanni', 'nanniyundu',
    // Pronouns
    'njan', 'njaan', 'ningal', 'ninte', 'ninne', 'athinu', 'ivide',
    // Common phrases
    'manasilayi', 'manasilaayi', 'sheriyano', 'potte', 'pinne', 'ennal',
    // Department related
    'vibhagam', 'medhavi', 'adhyapakan', 'vidyarthi',
    // Fee related
    'paisa', 'panam', 'vila',
    // Food related
    'bhakshanam', 'bhakshyam', 'choru',
    // College specific
    'placement', 'joli', 'kittuo', 'varum'
];

// Words that are clearly English (to avoid false positives)
const ENGLISH_INDICATORS = [
    'what', 'where', 'when', 'how', 'which', 'who', 'why',
    'please', 'thank', 'hello', 'help', 'need', 'want',
    'course', 'department', 'fee', 'admission', 'placement'
];

/**
 * Detects the language of input text
 * @param text - The input text to analyze
 * @returns LanguageDetectionResult with detected language and confidence
 */
export function detectLanguage(text: string): LanguageDetectionResult {
    const normalizedText = text.toLowerCase().trim();
    
    // Check for Malayalam script first (highest priority)
    if (MALAYALAM_REGEX.test(text)) {
        const malayalamCharCount = (text.match(/[\u0D00-\u0D7F]/g) || []).length;
        const totalCharCount = text.replace(/\s/g, '').length;
        const malayalamRatio = malayalamCharCount / totalCharCount;
        
        return {
            language: 'ml-IN',
            confidence: malayalamRatio > 0.5 ? 'high' : 'medium',
            script: 'malayalam'
        };
    }
    
    // Check for Manglish patterns
    const words = normalizedText.split(/\s+/);
    let manglishWordCount = 0;
    let englishWordCount = 0;
    
    for (const word of words) {
        const cleanWord = word.replace(/[^a-z]/g, '');
        if (MANGLISH_PATTERNS.some(pattern => cleanWord.includes(pattern) || pattern.includes(cleanWord))) {
            manglishWordCount++;
        }
        if (ENGLISH_INDICATORS.some(eng => cleanWord === eng)) {
            englishWordCount++;
        }
    }
    
    const manglishRatio = manglishWordCount / words.length;
    const englishRatio = englishWordCount / words.length;
    
    // If more Manglish patterns than English indicators, it's likely Manglish
    if (manglishRatio > 0.2 && manglishRatio > englishRatio) {
        return {
            language: 'ml-Latn', // Manglish (Malayalam in Latin script)
            confidence: manglishRatio > 0.4 ? 'high' : 'medium',
            script: 'latin'
        };
    }
    
    // Default to English
    return {
        language: 'en-IN',
        confidence: englishRatio > 0.3 ? 'high' : 'medium',
        script: 'latin'
    };
}

/**
 * Get the appropriate TTS language code for Sarvam AI
 * @param detectedLang - The detected language
 * @returns Language code for Sarvam AI TTS
 */
export function getTTSLanguageCode(detectedLang: DetectedLanguage): string {
    switch (detectedLang) {
        case 'ml-IN':
            return 'ml-IN'; // Malayalam
        case 'ml-Latn':
            return 'en-IN'; // Manglish uses English TTS (since it's romanized)
        case 'en-IN':
        default:
            return 'en-IN'; // English
    }
}

/**
 * Get the appropriate speech recognition language code
 * @param selectedLang - User selected language or 'auto'
 * @returns BCP 47 language code for Web Speech API
 */
export function getSpeechRecognitionLang(selectedLang: 'auto' | 'en' | 'ml'): string {
    switch (selectedLang) {
        case 'ml':
            return 'ml-IN'; // Malayalam
        case 'en':
        case 'auto':
        default:
            return 'en-IN'; // Default to English (works well for Manglish too)
    }
}

/**
 * Get display name for language
 */
export function getLanguageDisplayName(lang: DetectedLanguage): string {
    switch (lang) {
        case 'ml-IN':
            return 'Malayalam';
        case 'ml-Latn':
            return 'Manglish';
        case 'en-IN':
        default:
            return 'English';
    }
}
