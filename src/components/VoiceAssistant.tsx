import { useState, useRef, useEffect, useCallback } from 'react';
import { MapPin, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { VoiceButton } from './VoiceButton';
import { TextInput } from './TextInput';
import { ChatMessage } from './ChatMessage';
import { SuggestedQuestions } from './SuggestedQuestions';
import { QuickCategories } from './QuickCategories';
import { LocationPanel } from './LocationPanel';
import { LanguageSelector, type LanguageMode } from './LanguageSelector';
import { toast } from '@/hooks/use-toast';
import { CAMPUS_LOCATIONS } from '@/hooks/useGeolocation';
import { findBestAnswer, type ResponseLanguage } from '@/data/knowledgeBase';
import { detectLanguage, getTTSLanguageCode, getSpeechRecognitionLang, type DetectedLanguage } from '@/utils/languageDetection';

// Web Speech API Type Declarations
interface SpeechRecognitionResult {
    readonly length: number;
    item(index: number): SpeechRecognitionAlternative;
    [index: number]: SpeechRecognitionAlternative;
    readonly isFinal: boolean;
}

interface SpeechRecognitionAlternative {
    readonly transcript: string;
    readonly confidence: number;
}

interface SpeechRecognitionResultList {
    readonly length: number;
    item(index: number): SpeechRecognitionResult;
    [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionEvent extends Event {
    readonly resultIndex: number;
    readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
    readonly error: string;
    readonly message: string;
}

interface SpeechRecognition extends EventTarget {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    onresult: ((event: SpeechRecognitionEvent) => void) | null;
    onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
    onend: (() => void) | null;
    onstart: (() => void) | null;
    start(): void;
    stop(): void;
    abort(): void;
}

interface SpeechRecognitionConstructor {
    new(): SpeechRecognition;
}

declare global {
    interface Window {
        webkitSpeechRecognition: SpeechRecognitionConstructor;
        SpeechRecognition: SpeechRecognitionConstructor;
    }
}

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    mapsUrl?: string;
    detectedLanguage?: DetectedLanguage;
}


// Local knowledge base with friendly Manglish (Malayalam + English) responses
const KNOWLEDGE_BASE: Record<string, { answer: string; mapsUrl?: string }> = {
    // Courses
    'courses': {
        answer: "Hey! 😊 Nammude LBS College-il ivide ulla courses parayam!\n\n**B.Tech Programs (4 years):**\n• CSE - Computer Science (ettavum popular! 💻)\n• ECE - Electronics & Communication\n• EEE - Electrical Engineering\n• ME - Mechanical Engineering\n• CE - Civil Engineering\n\n**M.Tech Programs (2 years):**\n• Computer Science, Power Electronics, Structural\n\n**MCA** - 3 years software program\n\nWhich course-ne patti ariyande? 🎓"
    },
    'btech': {
        answer: "B.Tech courses nammude college-il super aanu! 🔥\n\n1️⃣ CSE - Computer Science (120 seats) - coding, AI, software\n2️⃣ ECE - Electronics (120 seats) - chips, communication\n3️⃣ EEE - Electrical (60 seats) - power systems\n4️⃣ ME - Mechanical (60 seats) - machines, cars\n5️⃣ Civil (60 seats) - buildings, construction\n\n4 years duration, 8 semesters. KEAM through admission aanu. 👍"
    },
    'mtech': {
        answer: "M.Tech courses ithanu:\n\n1. CSE - Computer Science specialization\n2. Power Electronics - EEE-kaarku best\n3. Structural Engineering - Civil students-nu\n\n2 years program, GATE score venam. Nalla scope undu job-nu! 💼"
    },
    'mca': {
        answer: "MCA - Master of Computer Applications! 💻\n\n• 3 years program (6 sem)\n• 60 seats available\n• Math background venam eligibility-ku\n• Software development, web, data science okke padippikkum\n\nBSc, BCom, BA with Math cheythavarkku join cheyyam! 🙌"
    },

    // Admission
    'admission': {
        answer: "Admission process simple aanu! 📝\n\n**B.Tech join cheyyande?**\n• KEAM exam ezhuthanam\n• 50% management quota-lum seats undu\n\n**M.Tech-nu?**\n• GATE score must aanu!\n• CCMT/State counselling through\n\n**MCA-ku?**\n• KMAT/CMAT exam cheyyam\n\nEnthum chodhikkam - 04998-228534 vilikku! 📞"
    },

    // Fees
    'fees': {
        answer: "Fees structure reasonable aanu! 💰\n\n**B.Tech (per year):**\n• Tuition + fees = around ₹50,000\n• Scholarship options undu!\n\n**M.Tech:** ~₹55,000/year\n**MCA:** ~₹45,000/year\n\n🏠 Hostel: ₹45,000/year (mess separate)\n\nGovernment college aayathinal fees kuravu aanu compared to private! 😊"
    },

    // Contact
    'contact': {
        answer: "Contact details ithanu! 📱\n\n📞 Main Office: 04998-228534\n📞 Principal: 04998-228535\n📧 Email: principal@lbscek.ac.in\n🌐 Website: lbscek.ac.in\n\n📍 Address:\nLBS College of Engineering\nPovval, Kasaragod - 671542\n\nEnthum vilikku, friendly aanu office! 😊"
    },
    'phone': {
        answer: "Phone numbers ith save cheytho! 📞\n\n• Main Office: 04998-228534\n• Principal Sir: 04998-228535\n• Admission enquiry: 04998-228536\n\nWorking hours: 9 AM - 5 PM (Monday - Saturday)"
    },

    // Library
    'library': {
        answer: "Central Library valiya resource aanu! 📚\n\n• 50,000+ books undu - all subjects\n• 100+ journals & magazines\n• E-library with internet access\n• AC reading hall - 200 seats\n• Timing: 8:30 AM - 8:00 PM\n\nExam time-nu best place padikkaan! Calm & quiet aanu 🤫",
        mapsUrl: CAMPUS_LOCATIONS.library.mapsUrl
    },

    // Hostel
    'hostel': {
        answer: "Hostel facilities kollaam! 🏠\n\n**Boys Hostel:**\n• 4 blocks - 400+ students\n• Mess food available\n• WiFi undu\n\n**Girls Hostel:**\n• 2 blocks - 200+ capacity\n• 24/7 security 🔒\n• Warden always available\n\n**Facilities:** Gym, TV room, RO water, recreation area\n\nHomely atmosphere aanu! 💙",
        mapsUrl: CAMPUS_LOCATIONS.boysHostel.mapsUrl
    },

    // Facilities
    'facilities': {
        answer: "Campus facilities super aanu! 🌟\n\n• 📚 Big Library (AC reading hall)\n• 💻 12+ Computer labs\n• 🔧 Modern workshops\n• 🎭 Auditorium (500 seats)\n• 🍕 Canteen (tasty & cheap food)\n• ⚽ Sports ground\n• 🏀 Basketball, Volleyball courts\n• 📶 Full campus WiFi\n• 🏥 Medical room\n\nEverything ivide undu! 👌"
    },

    // Departments
    'cse': {
        answer: "CSE Department - ettavum popular! 💻\n\n• Started: 1993\n• B.Tech: 120 seats, M.Tech: 18 seats\n• 6 modern computer labs\n• AI, ML, Web Dev okke padippikkum\n\nPlacements nalla aanu - TCS, Infosys, Wipro ellam varum! 🚀",
        mapsUrl: CAMPUS_LOCATIONS.cseDept.mapsUrl
    },
    'ece': {
        answer: "ECE Department kollaam! 📡\n\n• Electronics & Communication Engineering\n• 120 seats available\n• Labs: VLSI, Communication, Signal Processing\n• Core + IT jobs randu-m kittum! 💼",
        mapsUrl: CAMPUS_LOCATIONS.eceDept.mapsUrl
    },

    // Placement
    'placement': {
        answer: "Placement scene nalla aanu! 🎯\n\n**Recent Stats:**\n• 70-80% students placed\n• Highest: ₹12 LPA package! 🔥\n• Average: ₹4-5 LPA\n\n**Top Companies varunnu:**\n• TCS, Infosys, Wipro\n• UST Global, IBS Software\n• Federal Bank, South Indian Bank\n• L&T, KELTRON\n\nTraining sessions & mock interviews college nadathum! 💪"
    },

    // Timings
    'timing': {
        answer: "College timings ithanu! ⏰\n\n• Classes: 9:00 AM - 4:30 PM\n• Office hours: 9 AM - 5 PM\n• Library: 8:30 AM - 8:00 PM (late vare open!)\n• Working days: Monday to Saturday\n• Sunday holiday! 😴\n\nBreak time-nu canteen-il poi snacks kazhikkam! 🍕"
    },

    // Principal
    'principal': {
        answer: "Principal Office details:\n\n📍 Location: Admin Block, 1st floor\n📞 Contact: 04998-228535\n📧 Email: principal@lbscek.ac.in\n\nOfficial website check cheythal current principal details kittum: lbscek.ac.in 👍",
        mapsUrl: CAMPUS_LOCATIONS.adminBlock.mapsUrl
    },

    // Canteen
    'canteen': {
        answer: "Canteen nalla aanu - food tasty! 🍕\n\n📍 Near Main Gate\n⏰ 8 AM - 6 PM open\n\n**Menu:**\n• Breakfast - dosa, idli, poori\n• Lunch - meals, biriyani\n• Snacks - samosa, tea, coffee\n\nPrices reasonable, student-friendly! Ividathe tea famous aanu ☕",
        mapsUrl: CAMPUS_LOCATIONS.canteen.mapsUrl
    },

    // Sports
    'sports': {
        answer: "Sports facilities kollaam! ⚽🏀\n\n• Big ground - football & cricket\n• Basketball court\n• Volleyball court\n• Indoor games room (carrom, chess, TT)\n• Gym facility 💪\n\n**Events:**\n• Annual Sports Day\n• Inter-college tournaments\n• College team selections\n\nSports quota admission-um undu! 🏆",
        mapsUrl: CAMPUS_LOCATIONS.sportsGround.mapsUrl
    },

    // Location
    'location': {
        answer: "College location super scenic aanu! 🌴\n\n📍 Povval - Vidyanagar, Kasaragod\nKerala - 671542\n\n**How to reach:**\n🚂 Kasaragod Railway Station - 8 km\n✈️ Mangalore Airport - 50 km\n🚌 Bus stand - 7 km\n\nKasaragod - God's own country's northern tip! Beautiful place aanu 🏝️",
        mapsUrl: CAMPUS_LOCATIONS.mainGate.mapsUrl
    },

    // Greetings - new friendly responses
    'hello': {
        answer: "Hello! Namaskar! 🙏 Sugham aano?\n\nNjan LBS College Assistant aanu. Collegine patti enthu ariyande? Courses, admission, fees, facilities - enthu venelum chodikku! 😊"
    },
    'hi': {
        answer: "Hi there! 👋 Welcome!\n\nLBS College of Engineering-ne patti ariyande? Njan help cheyyam! Enthu info venam? 🎓"
    },
    'thank': {
        answer: "You're welcome! Nanniyundu! 🙏\n\nEnkilum vere enthenkilum ariyande enkil chodikku. Happy to help! 😊"
    },
    'bye': {
        answer: "Bye! Pinne kaanam! 👋\n\nLBS College-il join cheythal nammale kaanaam! All the best for your future! 🌟"
    },
    'good': {
        answer: "Good to hear! 😊 Enthu ariyande? Njan ready aanu help cheyyaan!"
    }
};

function findAnswer(query: string, language: ResponseLanguage = 'ml-Latn'): { answer: string; mapsUrl?: string } {
    const lowerQuery = query.toLowerCase();

    // First try the comprehensive knowledge base with language support
    const kbResult = findBestAnswer(query, language);
    if (kbResult.answer) {
        return kbResult;
    }

    // Check local knowledge base keywords
    for (const [keyword, data] of Object.entries(KNOWLEDGE_BASE)) {
        if (lowerQuery.includes(keyword)) {
            return data;
        }
    }

    // Aliases and variations (English + Manglish)
    const aliases: Record<string, string> = {
        // English aliases
        'computer': 'cse',
        'software': 'cse',
        'coding': 'cse',
        'programming': 'cse',
        'electronics': 'ece',
        'electrical': 'ece',
        'mechanical': 'courses',
        'civil': 'courses',
        'fee': 'fees',
        'cost': 'fees',
        'price': 'fees',
        'money': 'fees',
        'paisa': 'fees',
        'apply': 'admission',
        'enroll': 'admission',
        'join': 'admission',
        'book': 'library',
        'read': 'library',
        'study': 'library',
        'stay': 'hostel',
        'accommodation': 'hostel',
        'room': 'hostel',
        'eat': 'canteen',
        'food': 'canteen',
        'breakfast': 'canteen',
        'lunch': 'canteen',
        'job': 'placement',
        'career': 'placement',
        'recruit': 'placement',
        'company': 'placement',
        'call': 'contact',
        'email': 'contact',
        'address': 'location',
        'where': 'location',
        'time': 'timing',
        'hour': 'timing',
        'open': 'timing',
        'game': 'sports',
        'play': 'sports',
        'ground': 'sports',

        // Manglish aliases (Malayalam in English script)
        'enthu': 'courses',
        'padikkan': 'courses',
        'padikkam': 'courses',
        'course': 'courses',
        'evide': 'location',
        'evidea': 'location',
        'evidey': 'location',
        'engane': 'admission',
        'eppo': 'timing',
        'ethra': 'fees',
        'vila': 'fees',
        'bhakshnam': 'canteen',
        'choru': 'canteen',
        'pusthakalayam': 'library',
        'veedu': 'hostel',
        'thamasam': 'hostel',
        'joli': 'placement',
        'work': 'placement',
        'nanni': 'thank',
        'thanks': 'thank',
        'sugham': 'hello',
        'namaskaram': 'hello',
        'namaskar': 'hello',
        'pinne': 'bye',
        'potte': 'bye',
        'sheriyano': 'good'
    };

    for (const [alias, keyword] of Object.entries(aliases)) {
        if (lowerQuery.includes(alias)) {
            return KNOWLEDGE_BASE[keyword];
        }
    }

    // Friendly default response based on language
    if (language === 'en-IN') {
        return {
            answer: "I'm not sure I understood that! 😅\n\nBut I can help you with:\n\n🎓 Courses - B.Tech, M.Tech, MCA\n📝 Admission process\n💰 Fees structure\n🏠 Hostel & facilities\n🍕 Canteen info\n💼 Placements\n📞 Contact details\n📍 College location\n👤 Principal, Dean, HOD info\n🎉 Student clubs\n\nJust ask me anything! 👇"
        };
    } else {
        return {
            answer: "Ayyo, athu njan manasilaayilla! 😅\n\nPakshe ivide ulla info okke njan ariyum:\n\n🎓 Courses - B.Tech, M.Tech, MCA\n📝 Admission process\n💰 Fees structure\n🏠 Hostel & facilities\n🍕 Canteen info\n💼 Placements\n📞 Contact details\n📍 College location\n👤 Principal, Dean, HOD info\n🎉 Student clubs\n\nButtons use cheyth chodhikku! 👇"
        };
    }
}

export function VoiceAssistant() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: "Namaskar! Welcome to LBS College! 🙏🎓\n\nNjan ninne help cheyyaan ready aanu! LBS College of Engineering, Kasaragod-ne patti enthu ariyande?\n\n🎤 Mic button press cheythu chodikku\n⌨️ Type cheythalum mathi\n📱 Quick buttons use cheyyam\n\nEnglish, Malayalam, Manglish - enthu language-lum chodikku! 😊",
            timestamp: new Date()
        }
    ]);
    const [isListening, setIsListening] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [showLocationPanel, setShowLocationPanel] = useState(false);
    const [audioEnabled, setAudioEnabled] = useState(true);
    const [selectedLanguage, setSelectedLanguage] = useState<LanguageMode>('auto');
    const [lastDetectedLanguage, setLastDetectedLanguage] = useState<DetectedLanguage>('en-IN');

    const scrollRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<SpeechRecognition | null>(null);
    const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);

    // Scroll to bottom when messages change
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    // Initialize speech recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            // Set language based on user selection
            recognition.lang = getSpeechRecognitionLang(selectedLanguage);

            recognition.onresult = (event: SpeechRecognitionEvent) => {
                const transcript = event.results[0][0].transcript;
                handleUserMessage(transcript);
            };

            recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
                console.error('Speech recognition error:', event.error);
                setIsListening(false);
                if (event.error === 'not-allowed') {
                    toast({
                        title: "Microphone Access Denied",
                        description: "Please enable microphone access in your browser settings.",
                        variant: "destructive"
                    });
                } else if (event.error === 'language-not-supported') {
                    toast({
                        title: "Language Not Supported",
                        description: "Malayalam voice recognition may not be supported in your browser. Try typing instead.",
                        variant: "destructive"
                    });
                }
            };

            recognition.onend = () => {
                setIsListening(false);
            };

            recognitionRef.current = recognition;
        }

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.abort();
            }
        };
    }, [selectedLanguage]);

    const toggleListening = useCallback(() => {
        if (!recognitionRef.current) {
            toast({
                title: "Voice Not Supported",
                description: "Your browser doesn't support voice recognition. Please type your question.",
                variant: "destructive"
            });
            return;
        }

        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            try {
                recognitionRef.current.start();
                setIsListening(true);
            } catch (error) {
                console.error('Failed to start recognition:', error);
            }
        }
    }, [isListening]);

    const speak = useCallback(async (text: string, detectedLang: DetectedLanguage = 'en-IN') => {
        if (!audioEnabled) return;

        // Cancel any ongoing speech
        window.speechSynthesis?.cancel();
        setIsSpeaking(true);

        const SARVAM_API_KEY = import.meta.env.VITE_SARVAM_API_KEY;
        // Get appropriate TTS language code based on detected language
        const ttsLanguage = getTTSLanguageCode(detectedLang);
        // Choose speaker based on language (Sarvam has different speakers for different languages)
        const speaker = ttsLanguage === 'ml-IN' ? 'meera' : 'arya';

        // Try Sarvam AI TTS first
        if (SARVAM_API_KEY) {
            try {
                const cleanText = text.replace(/[•\-\*#]/g, '').replace(/\n+/g, '. ').substring(0, 500);
                const response = await fetch('https://api.sarvam.ai/text-to-speech', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'api-subscription-key': SARVAM_API_KEY,
                    },
                    body: JSON.stringify({
                        inputs: [cleanText],
                        target_language_code: ttsLanguage,
                        speaker: speaker,
                        pitch: 0,
                        pace: 1.0,
                        loudness: 1.5,
                        sample_rate: 22050,
                        enable_preprocessing: true,
                        model: 'bulbul:v2'
                    }),
                });

                if (response.ok) {
                    const data = await response.json();
                    console.log('Sarvam TTS response:', data, 'Language:', ttsLanguage);
                    const audioBase64 = data.audios?.[0];

                    if (audioBase64) {
                        const audio = new Audio(`data:audio/wav;base64,${audioBase64}`);
                        audio.onended = () => setIsSpeaking(false);
                        audio.onerror = () => {
                            setIsSpeaking(false);
                            // Fallback to browser TTS
                            speakWithBrowser(text, detectedLang);
                        };
                        await audio.play();
                        return;
                    }
                } else {
                    const errorText = await response.text();
                    console.error('Sarvam TTS error:', response.status, errorText);
                }
            } catch (error) {
                console.error('Sarvam TTS error:', error);
            }
        }

        // Fallback to browser TTS
        speakWithBrowser(text, detectedLang);
    }, [audioEnabled]);

    const speakWithBrowser = useCallback((text: string, detectedLang: DetectedLanguage = 'en-IN') => {
        if (!window.speechSynthesis) {
            setIsSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        // Set browser TTS language based on detected language
        utterance.lang = detectedLang === 'ml-IN' ? 'ml-IN' : 'en-IN';
        utterance.rate = 0.9;
        utterance.pitch = 1;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        synthesisRef.current = utterance;
        window.speechSynthesis.speak(utterance);
    }, []);

    const handleUserMessage = useCallback(async (content: string) => {
        if (!content.trim()) return;

        // Detect language of user input
        const languageResult = detectLanguage(content);
        const detectedLang = languageResult.language;
        setLastDetectedLanguage(detectedLang);
        console.log('Detected language:', detectedLang, 'Confidence:', languageResult.confidence);

        // Add user message
        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: content.trim(),
            timestamp: new Date(),
            detectedLanguage: detectedLang
        };

        setMessages(prev => [...prev, userMessage]);
        setIsProcessing(true);

        try {
            // Get response from local knowledge base with language support
            const { answer, mapsUrl } = findAnswer(content, detectedLang as ResponseLanguage);

            // Simulate a small delay for better UX
            await new Promise(resolve => setTimeout(resolve, 500));

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: answer,
                timestamp: new Date(),
                mapsUrl,
                detectedLanguage: detectedLang
            };

            setMessages(prev => [...prev, assistantMessage]);

            // Speak the response in the detected language
            speak(answer.replace(/[•\-\*#]/g, '').replace(/\n+/g, '. '), detectedLang);

        } catch (error) {
            console.error('Error processing message:', error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: "I'm sorry, I couldn't process your request. Please try again or use the suggested questions below.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsProcessing(false);
        }
    }, [speak]);

    const toggleAudio = useCallback(() => {
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
        }
        setAudioEnabled(prev => !prev);
    }, [isSpeaking]);

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)]">
            {/* Chat messages area - takes most space */}
            <ScrollArea className="flex-1 px-4" ref={scrollRef}>
                <div className="max-w-2xl mx-auto py-4 space-y-4">
                    {messages.length === 0 && (
                        <div className="text-center py-8">
                            <div className="text-4xl mb-4">👋</div>
                            <h2 className="text-lg font-semibold mb-2">Hello! Njan LBS College Assistant</h2>
                            <p className="text-muted-foreground text-sm">
                                Ask me anything about courses, fees, hostel, placements, or faculty!
                            </p>
                        </div>
                    )}

                    {messages.map((message) => (
                        <ChatMessage
                            key={message.id}
                            role={message.role}
                            content={message.content}
                            timestamp={message.timestamp}
                            mapsUrl={message.mapsUrl}
                        />
                    ))}

                    {isProcessing && (
                        <div className="flex gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                <span className="animate-pulse">...</span>
                            </div>
                            <div className="rounded-2xl rounded-tl-sm bg-card px-4 py-3 shadow-sm border">
                                <span className="text-sm text-muted-foreground">Thinking...</span>
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>

            {/* Compact bottom area */}
            <div className="border-t bg-background/95 backdrop-blur-sm">
                <div className="max-w-2xl mx-auto px-4 py-3 space-y-3">
                    {/* Quick categories - horizontal scroll */}
                    <QuickCategories
                        onSelect={handleUserMessage}
                        disabled={isProcessing || isListening}
                    />

                    {/* Suggested questions - compact */}
                    <SuggestedQuestions
                        onSelect={handleUserMessage}
                        disabled={isProcessing || isListening}
                    />

                    {/* Language selector with detected language indicator */}
                    <div className="flex items-center justify-between">
                        <LanguageSelector
                            selectedLanguage={selectedLanguage}
                            onLanguageChange={setSelectedLanguage}
                            disabled={isProcessing || isListening}
                        />
                        {lastDetectedLanguage && (
                            <span className="text-xs text-muted-foreground">
                                {lastDetectedLanguage === 'ml-IN' ? '🇮🇳 Malayalam' :
                                    lastDetectedLanguage === 'ml-Latn' ? '🔤 Manglish' : '🇬🇧 English'}
                            </span>
                        )}
                    </div>

                    {/* Unified input bar */}
                    <div className="flex items-center gap-2 bg-muted/50 rounded-full p-1.5 border">
                        {/* Audio toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleAudio}
                            className="h-9 w-9 rounded-full shrink-0"
                        >
                            {audioEnabled ? (
                                <Volume2 className={`h-4 w-4 ${isSpeaking ? 'text-primary animate-pulse' : ''}`} />
                            ) : (
                                <VolumeX className="h-4 w-4 text-muted-foreground" />
                            )}
                        </Button>

                        {/* Text input - expandable */}
                        <div className="flex-1">
                            <TextInput
                                onSend={handleUserMessage}
                                disabled={isProcessing || isListening}
                                placeholder="Ask in English, Manglish, or Malayalam..."
                            />
                        </div>

                        {/* Voice button - prominent */}
                        <VoiceButton
                            isListening={isListening}
                            isProcessing={isProcessing}
                            onClick={toggleListening}
                            disabled={isProcessing}
                        />

                        {/* Location button */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setShowLocationPanel(true)}
                            className="h-9 w-9 rounded-full shrink-0"
                        >
                            <MapPin className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>

            {/* Location panel */}
            <LocationPanel
                isOpen={showLocationPanel}
                onClose={() => setShowLocationPanel(false)}
                onSelectLocation={(location) => {
                    setShowLocationPanel(false);
                    handleUserMessage(`Where is ${location}?`);
                }}
            />
        </div>
    );
}
