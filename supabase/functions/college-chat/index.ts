// LBS College Chat Edge Function
// Provides AI-powered responses about LBS College of Engineering, Kasaragod

import "jsr:@supabase/functions-js/edge-runtime.d.ts"

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// Comprehensive FAQ database for LBS College
const COLLEGE_FAQ_DATA = [
    // Basic Information
    {
        keywords: ['about', 'lbs', 'college', 'what is', 'introduction', 'overview'],
        answer: "LBS College of Engineering is a premier engineering institution located in Kasaragod, Kerala. Established in 1993, it is affiliated to APJ Abdul Kalam Technological University and offers B.Tech, M.Tech, and MCA programs.",
        category: 'general'
    },
    {
        keywords: ['location', 'where', 'address', 'place', 'situated'],
        answer: "LBS College of Engineering is located at Povval - Vidyanagar, Kasaragod, Kerala - 671542. Nearest Railway Station: Kasaragod (8 km). Nearest Airport: Mangalore International Airport (50 km).",
        category: 'location'
    },

    // Courses - B.Tech
    {
        keywords: ['btech', 'b.tech', 'bachelor', 'undergraduate', 'ug courses'],
        answer: "B.Tech programs (4 years):\n1. Computer Science & Engineering (CSE) - 120 seats\n2. Electronics & Communication Engineering (ECE) - 120 seats\n3. Electrical & Electronics Engineering (EEE) - 60 seats\n4. Mechanical Engineering (ME) - 60 seats\n5. Civil Engineering (CE) - 60 seats",
        category: 'courses'
    },
    {
        keywords: ['cse', 'computer science', 'computer engineering', 'software'],
        answer: "Computer Science & Engineering (CSE):\n• Intake: 120 seats\n• Duration: 4 years (8 semesters)\n• Labs: Programming, Database, Network, AI/ML\n• Placement: 80%+ placement rate",
        category: 'courses'
    },
    {
        keywords: ['ece', 'electronics', 'communication', 'ec'],
        answer: "Electronics & Communication Engineering (ECE):\n• Intake: 120 seats\n• Duration: 4 years\n• Labs: Communication, VLSI, Signal Processing, Embedded Systems",
        category: 'courses'
    },
    {
        keywords: ['eee', 'electrical', 'ee'],
        answer: "Electrical & Electronics Engineering (EEE):\n• Intake: 60 seats\n• Duration: 4 years\n• Labs: Electrical Machines, Power Electronics, Control Systems",
        category: 'courses'
    },
    {
        keywords: ['mechanical', 'me', 'mech'],
        answer: "Mechanical Engineering (ME):\n• Intake: 60 seats\n• Duration: 4 years\n• Labs: CAD/CAM, Thermal, Manufacturing, Automobile",
        category: 'courses'
    },
    {
        keywords: ['civil', 'ce', 'construction'],
        answer: "Civil Engineering (CE):\n• Intake: 60 seats\n• Duration: 4 years\n• Labs: Survey, Concrete, Environmental, Geotechnical",
        category: 'courses'
    },

    // Courses - M.Tech
    {
        keywords: ['mtech', 'm.tech', 'master', 'postgraduate', 'pg courses'],
        answer: "M.Tech programs (2 years):\n1. Computer Science & Engineering - 18 seats\n2. Power Electronics - 18 seats\n3. Structural Engineering - 18 seats\n\nEligibility: B.Tech/BE with valid GATE score",
        category: 'courses'
    },

    // Courses - MCA
    {
        keywords: ['mca', 'master computer application', 'computer applications'],
        answer: "MCA (Master of Computer Applications):\n• Duration: 3 years (6 semesters)\n• Intake: 60 seats\n• Eligibility: Bachelor's degree with Mathematics\n• Specializations: Software Development, Data Science, Web Technologies",
        category: 'courses'
    },

    // Admissions
    {
        keywords: ['admission', 'apply', 'enrollment', 'join', 'seat', 'keam'],
        answer: "Admission Process:\n\nB.Tech:\n• Government quota: Through KEAM counselling\n• Management quota: 50% seats\n\nM.Tech:\n• Through GATE score via CCMT/State counselling\n\nMCA:\n• Through KMAT/CMAT scores\n\nContact Admission Cell: 04998-228536",
        category: 'admission'
    },

    // Fees
    {
        keywords: ['fee', 'fees', 'cost', 'tuition', 'payment', 'charge'],
        answer: "Fee Structure (Approximate per year):\n\nB.Tech:\n• Tuition: ₹35,000\n• Other fees: ₹15,000\n• Total: ~₹50,000\n\nM.Tech: ~₹55,000/year\nMCA: ~₹45,000/year\n\nHostel: ₹45,000/year\nMess: ₹30,000/year (approx)",
        category: 'fees'
    },

    // Contact
    {
        keywords: ['contact', 'phone', 'call', 'email', 'reach', 'number'],
        answer: "Contact Information:\n\n📞 Main Office: 04998-228534\n📞 Principal: 04998-228535\n📞 Admission: 04998-228536\n📧 Email: principal@lbscek.ac.in\n🌐 Website: www.lbscek.ac.in",
        category: 'contact'
    },

    // Library
    {
        keywords: ['library', 'book', 'reading', 'borrow'],
        answer: "Central Library:\n• Books: 50,000+ volumes\n• Journals: 100+ national/international\n• Digital: E-library with DELNET access\n• Reading hall: 200 seats\n• Timing: 8:30 AM - 8:00 PM (Mon-Sat)\n• Services: Book lending, reference, photocopy",
        category: 'facilities'
    },

    // Hostel
    {
        keywords: ['hostel', 'accommodation', 'stay', 'room', 'dormitory'],
        answer: "Hostel Facilities:\n\nBoys' Hostel:\n• 4 blocks, 400+ capacity\n• Mess attached\n\nGirls' Hostel:\n• 2 blocks, 200+ capacity\n• 24/7 security\n\nAmenities: Wi-Fi, Gym, Recreation room, RO water, Common TV room",
        category: 'facilities'
    },

    // Facilities
    {
        keywords: ['facility', 'facilities', 'infrastructure', 'amenities'],
        answer: "Campus Facilities:\n• Central Library (50,000+ books)\n• 12+ Computer Labs\n• Workshops & Labs\n• Auditorium (500 seats)\n• Seminar Halls\n• Boys & Girls Hostels\n• Canteen\n• Sports Ground\n• Wi-Fi Campus\n• Medical Room",
        category: 'facilities'
    },

    // Placement
    {
        keywords: ['placement', 'job', 'career', 'recruit', 'company', 'package'],
        answer: "Placement Cell:\n\nStatistics:\n• Placement rate: 70-80%\n• Highest package: ₹12 LPA\n• Average package: ₹4-5 LPA\n\nTop Recruiters:\nTCS, Infosys, Wipro, UST Global, IBS Software, Federal Bank, South Indian Bank, L&T, KELTRON",
        category: 'placement'
    },

    // Timing
    {
        keywords: ['timing', 'time', 'hour', 'open', 'working', 'schedule'],
        answer: "College Timings:\n• Classes: 9:00 AM - 4:30 PM\n• Office: 9:00 AM - 5:00 PM\n• Library: 8:30 AM - 8:00 PM\n• Working days: Monday - Saturday\n• Holidays: Sundays & Public holidays",
        category: 'timing'
    },

    // Canteen
    {
        keywords: ['canteen', 'food', 'eat', 'cafeteria', 'meal', 'breakfast', 'lunch'],
        answer: "College Canteen:\n• Location: Near Main Gate\n• Timing: 8:00 AM - 6:00 PM\n• Menu: Breakfast, Lunch, Snacks, Beverages\n• Prices: Affordable for students",
        category: 'facilities'
    },

    // Sports
    {
        keywords: ['sports', 'game', 'play', 'ground', 'athletic', 'fitness'],
        answer: "Sports Facilities:\n• Football Ground\n• Cricket Ground\n• Basketball Court\n• Volleyball Court\n• Indoor Games Room\n• Gym\n\nAnnual Events: Sports Day, Inter-college tournaments",
        category: 'facilities'
    },

    // Principal
    {
        keywords: ['principal', 'head', 'director'],
        answer: "For current Principal information, please visit the official website: www.lbscek.ac.in\n\nPrincipal's Office:\n• Location: Administrative Block, 1st Floor\n• Contact: 04998-228535\n• Email: principal@lbscek.ac.in",
        category: 'administration'
    }
];

// Function to find relevant FAQs based on query
function findRelevantFAQs(query: string): string[] {
    const lowerQuery = query.toLowerCase();
    const results: { answer: string; score: number }[] = [];

    for (const faq of COLLEGE_FAQ_DATA) {
        let score = 0;
        for (const keyword of faq.keywords) {
            if (lowerQuery.includes(keyword)) {
                score += 1;
            }
        }
        if (score > 0) {
            results.push({ answer: faq.answer, score });
        }
    }

    // Sort by score and return top matches
    results.sort((a, b) => b.score - a.score);
    return results.slice(0, 2).map(r => r.answer);
}

Deno.serve(async (req) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        return new Response(null, { headers: corsHeaders });
    }

    try {
        const { message, language = 'en' } = await req.json();

        if (!message) {
            return new Response(
                JSON.stringify({ error: 'Message is required' }),
                { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        // Find relevant answers from FAQ database
        const relevantAnswers = findRelevantFAQs(message);

        let response: string;
        if (relevantAnswers.length > 0) {
            response = relevantAnswers[0];
        } else {
            response = "I'm here to help with information about LBS College of Engineering. You can ask about:\n• Courses (B.Tech, M.Tech, MCA)\n• Admissions & Fees\n• Facilities & Library\n• Hostel & Canteen\n• Placements\n• Contact Information\n\nPlease try rephrasing your question.";
        }

        return new Response(
            JSON.stringify({
                response,
                language,
                sources: ['LBS College FAQ Database']
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );

    } catch (error) {
        console.error('Error:', error);
        return new Response(
            JSON.stringify({ error: 'An error occurred processing your request' }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }
});
