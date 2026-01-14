// LBS College of Engineering - Comprehensive Knowledge Base
// 87 FAQ entries with trilingual support (Malayalam, Manglish, English)

export interface FAQEntry {
    id: number;
    tags: string[];
    answer_facts: Record<string, string>;
    // Multilingual human-friendly responses
    english?: string;
    malayalam?: string;
    manglish?: string;
}

// Detected language type
export type ResponseLanguage = 'ml-IN' | 'ml-Latn' | 'en-IN';

// Common Manglish synonyms for better matching
export const MANGLISH_SYNONYMS: Record<string, string[]> = {
    'hod': ['hod', 'head', 'department head', 'vibhagam medhavi', 'medhavi', 'head of department', 'എച്ച് ഡി', 'എച്ച്ഡി', 'എച്ച്ഓഡി', 'മേധാവി', 'വിഭാഗം മേധാവി'],
    'dean': ['dean', 'academic dean', 'student affairs dean', 'deean', 'diaan', 'ഡീൻ', 'അക്കാദമിക് ഡീൻ'],
    'principal': ['principal', 'head', 'prinsipal', 'college head', 'princi', 'പ്രിൻസിപ്പൽ'],
    'fee': ['fee', 'fees', 'panam', 'ethra', 'charge', 'cost', 'phee', 'fii', 'ഫീസ്'],
    'hostel': ['hostel', 'boarding', 'accommodation', 'thamasu', 'stay', 'room', 'ഹോസ്റ്റൽ'],
    'bus': ['bus', 'transport', 'vehicle', 'route', 'timing', 'ബസ്'],
    'library': ['library', 'book', 'read', 'pustakam', 'librerry', 'ലൈബ്രറി'],
    'canteen': ['canteen', 'food', 'eat', 'lunch', 'bhakshyam', 'cafe', 'mess', 'കാന്റീൻ'],
    'placement': ['placement', 'job', 'campus', 'recruit', 'career', 'company', 'പ്ലേസ്മെന്റ്'],
    'admission': ['admission', 'apply', 'join', 'enter', 'keam', 'counselling', 'അഡ്മിഷൻ'],
    'cse': ['cse', 'computer', 'cs', 'software', 'coding', 'programming', 'it', 'സിഎസ്', 'കമ്പ്യൂട്ടർ സയൻസ്'],
    'ece': ['ece', 'electronics', 'communication', 'ec', 'ഇസിഇ'],
    'eee': ['eee', 'electrical', 'ee', 'ഇഇഇ'],
    'mechanical': ['mechanical', 'me', 'mech', 'workshop', 'മെക്കാനിക്കൽ'],
    'civil': ['civil', 'ce', 'construction', 'building', 'സിവിൽ'],
    'club': ['club', 'clubs', 'association', 'society', 'iedc', 'ക്ലബ്'],
    'location': ['location', 'address', 'where', 'evide', 'evideyanu', 'എവിടെ'],
    'timing': ['timing', 'time', 'schedule', 'hours', 'when', 'eppol', 'samayam', 'സമയം'],
    'contact': ['contact', 'phone', 'call', 'number', 'email', 'vilikku', 'ഫോൺ'],
    'name': ['name', 'peru', 'പേര്', 'aaranu', 'aaru']
};

// Comprehensive FAQ data - 87 entries
export const COLLEGE_FAQ_DATA: FAQEntry[] = [
    {
        id: 1,
        tags: ["courses", "programs", "btech", "mtech", "branches", "departments", "കോഴ്സുകൾ", "ബിടെക്", "എംടെക്", "course enthu", "enthokke courses", "padikkan"],
        answer_facts: {
            "UG Programs": "CSE, ECE, EEE, ME, CE, IT - 6 B.Tech courses",
            "PG Programs": "M.Tech CSE, MCA",
            "Intake": "480 UG seats, 18 PG seats",
            "Duration": "B.Tech 4 years, MCA 3 years",
            "Manglish": "CSE, ECE, EEE, Mechanical, Civil, IT - 6 B.Tech courses und. M.Tech, MCA-yum und. Total 480 seats!"
        },
        english: "We offer B.Tech programs in **CSE, ECE, EEE, Mechanical, Civil, and IT**. We also have **M.Tech in CSE** and **MCA** programs. The total intake is **480 seats** for UG and **18 seats** for PG."
    },
    {
        id: 25,
        tags: ["principal", "admin", "head", "പ്രിൻസിപ്പൽ", "principal aaranu", "college head"],
        answer_facts: {
            "Name": "Dr. Mohammad Shekoor T",
            "Department": "Mechanical Engineering",
            "Phone": "04994-250290",
            "Email": "principal@lbscek.ac.in",
            "Qualifications": "Ph.D. from NIT Surathkal",
            "Manglish": "Principal Dr. Mohammad Shekoor T aanu. Mechanical Engineering, PhD NIT Surathkal. Phone 04994-250290."
        },
        english: "Our Principal is **Dr. Mohammad Shekoor T** from the Mechanical Engineering Department. He holds a Ph.D. from NIT Surathkal. You can contact his office at **04994-250290** or via email at **principal@lbscek.ac.in**."
    },
    {
        id: 26,
        tags: ["dean", "academic dean", "student affairs dean", "ഡീൻ", "dean aaranu"],
        answer_facts: {
            "Academic Dean": "Dr. Praveen Kumar K (CSE Prof, 9447375156)",
            "Student Affairs Dean": "Dr. Vinodu George (CSE Prof, 9447386534)",
            "Manglish": "Academic Dean Dr. Praveen Kumar K (9447375156). Student Affairs Dean Dr. Vinodu George (9447386534). Randum CSE professors aanu!"
        },
        english: "We have two Deans to assist you. **Dr. Praveen Kumar K** is the Academic Dean (9447375156), and **Dr. Vinodu George** is the Dean of Student Affairs (9447386534). Both are professors from the CSE Department."
    },
    {
        id: 27,
        tags: ["hod", "head of department", "മേധാവി", "cse hod", "ece hod", "eee hod", "mechanical hod", "civil hod", "hod aaranu", "എച്ച്ഓഡി"],
        answer_facts: {
            "CSE HOD": "Dr. Manoj Kumar G (8547458075, manojkumar@lbscek.ac.in)",
            "IT HOD": "Dr. Anver S R",
            "ECE HOD": "Dr. Mary Reena K E",
            "EEE HOD": "Prof. Jayakumar M",
            "Mechanical HOD": "Dr. Manoj Kumar C V",
            "Civil HOD": "Dr. Anjali M S",
            "Applied Science HOD": "Prof. Vineesh Kumar K V",
            "Manglish": "CSE HOD Dr. Manoj Kumar G (8547458075). ECE Dr. Mary Reena. EEE Prof. Jayakumar. Mechanical Dr. Manoj Kumar CV. Civil Dr. Anjali."
        },
        english: "Here are the Heads of Departments:\n• **CSE**: Dr. Manoj Kumar G (8547458075)\n• **IT**: Dr. Anver S R\n• **ECE**: Dr. Mary Reena K E\n• **EEE**: Prof. Jayakumar M\n• **ME**: Dr. Manoj Kumar C V\n• **Civil**: Dr. Anjali M S\n• **Applied Science**: Prof. Vineesh Kumar K V"
    },
    {
        id: 83,
        tags: ["fee structure", "btech fee", "college fee", "tuition fee", "ഫീസ്", "fee ethra", "sc fee", "st fee", "oec fee", "merit fee"],
        answer_facts: {
            "B.Tech Merit": "₹56,870 per year",
            "B.Tech High Fee": "₹88,370 per year",
            "B.Tech SC/ST/OEC": "₹1,000 only!",
            "B.Tech Fee Waiver": "₹18,620",
            "B.Tech LET Merit": "₹49,200 + KTU fees",
            "M.Tech Total": "₹44,880",
            "Academic Year": "2025-26",
            "Manglish": "B.Tech Merit seat nu ₹56,870. SC/ST/OEC kku ₹1,000 mathram! M.Tech ₹44,880. Government college aayond affordable!"
        },
        english: "For the 2025-26 Academic Year, the B.Tech fee for **Merit seats is ₹56,870/year**. For **SC/ST/OEC students, it's just ₹1,000**. Management seats are ₹88,370/year. M.Tech fees are ₹44,880."
    },
    {
        id: 84,
        tags: ["miscellaneous fee", "pta fee", "placement fee", "union fee", "other fees"],
        answer_facts: {
            "PTA": "₹5,000",
            "Department Association": "₹1,000",
            "Placement Fee": "₹500",
            "Union Fee": "₹1,200",
            "Sports Fund": "₹250",
            "Total Miscellaneous": "₹9,800",
            "Manglish": "Miscellaneous fee total ₹9,800. PTA ₹5,000, Union ₹1,200, Placement ₹500 okke included."
        },
        english: " The total miscellaneous fee is **₹9,800**. This includes PTA fee (₹5,000), Union fee (₹1,200), Placement fee (₹500), and other association funds."
    },
    {
        id: 85,
        tags: ["hostel fee", "hostel charges", "accommodation fee", "hostel ethra", "ഹോസ്റ്റൽ ഫീസ്"],
        answer_facts: {
            "General Category": "₹9,250 per year",
            "SC/ST/OEC": "₹2,250 per year",
            "Manglish": "Hostel fee general kku ₹9,250, SC/ST/OEC kku ₹2,250 mathram!"
        },
        english: "The hostel fee is **₹9,250 per year** for general category students. For **SC/ST/OEC students, it is subsidized to ₹2,250 per year**."
    },
    {
        id: 81,
        tags: ["bus", "bus routes", "college bus", "transport", "ബസ്", "bus evidunnu", "bus undoo"],
        answer_facts: {
            "Bus 1": "Melparamb Route",
            "Bus 2": "Kanhangad Route",
            "Bus 3": "Kasaragod Route",
            "Bus 4": "Periya Route",
            "Bus 5": "Pallikara Route",
            "Bus 6": "Nileshwaram Route",
            "Total": "6 college buses",
            "Manglish": "College nu 6 bus und: Melparamb, Kanhangad, Kasaragod, Periya, Pallikara, Nileshwaram routes il operate cheyyunnu."
        },
        english: "The college operates **6 buses** covering major routes: **Melparamb, Kanhangad, Kasaragod, Periya, Pallikara, and Nileshwaram**."
    },
    {
        id: 82,
        tags: ["bus fee", "bus timing", "kasaragod bus", "transport fee", "ബസ് ഫീസ്", "bus ethra", "bus time"],
        answer_facts: {
            "Kasaragod": "8:50 AM, ₹8,400/year",
            "Pallikkara": "8:10 AM, ₹11,910/year",
            "Bekal": "8:15 AM, ₹11,180/year",
            "Cherkala": "9:05 AM, ₹3,420/year",
            "Nalam Mile": "9:00 AM, ₹4,530/year",
            "Manglish": "Kasaragod bus 8:50 AM, fee ₹8,400. Pallikkara 8:10 AM, ₹11,910. Cherkala-nu ₹3,420 mathram!"
        },
        english: "Bus fees vary by route. For example, the **Kasaragod route costs ₹8,400/year** (8:50 AM), while **Pallikkara is ₹11,910/year** (8:10 AM). Short distance routes like **Cherkala are ₹3,420/year**."
    },
    {
        id: 7,
        tags: ["placement", "jobs", "career", "recruitment", "പ്ലേസ്മെന്റ്", "ജോലി", "placement undoo", "job kittuo", "salary ethra"],
        answer_facts: {
            "Placement Rate": "85%",
            "Highest Package": "₹12 LPA",
            "Average Package": "₹4.5 LPA",
            "Companies": "TCS, Infosys, Wipro, Tech Mahindra, Cognizant, Bosch, BYJU'S",
            "Training": "Aptitude training, mock interviews, workshops",
            "Manglish": "Placement rate 85%! Highest 12 LPA, average 4.5 LPA. TCS, Infosys, Wipro okke varum. Training cell nallathanu!"
        }
    },
    {
        id: 67,
        tags: ["clubs", "student clubs", "iedc", "technical clubs", "ക്ലബ്", "clubs enthokkeyanu"],
        answer_facts: {
            "IEDC Clubs": "MULEARN, TINKERHUB, FOSS CLUB, CYBER COMMUNITY, CODERS CLUB, GALAXIA, GDG, AWS CLOUD CLUB, MSA, YIP, WOW, KBA",
            "Technical": "IEEE, CSI, ISTE, IETE, SAE",
            "Cultural": "Music, Dance, Drama, Fine Arts",
            "Total": "20+ active clubs",
            "Manglish": "20+ clubs und! MULEARN, TINKERHUB, FOSS, Cyber Community, Coders Club, Galaxia - IEDC clubs. IEEE, CSI technical clubs. Valare active!"
        }
    },
    {
        id: 6,
        tags: ["hostel", "accommodation", "boarding", "ഹോസ്റ്റൽ", "hostel undoo", "boys hostel", "girls hostel", "shahanas"],
        answer_facts: {
            "Boys Hostel": "300 students capacity",
            "Girls Hostel": "Shahanas Hostel, 200 students",
            "Facilities": "Wi-Fi, gym, reading room, TV room, laundry",
            "Mess": "Veg & Non-veg, North & South Indian",
            "Security": "24/7, CCTV, warden",
            "Manglish": "Boys hostel 300 seats, girls hostel Shahanas 200 seats. WiFi, gym, mess ellam und. 24/7 security. Homely feel!"
        }
    },
    {
        id: 3,
        tags: ["library", "books", "ലൈബ്രറി", "library evide", "library time", "pustakam"],
        answer_facts: {
            "Weekdays": "8:30 AM - 8:00 PM",
            "Saturday": "8:30 AM - 5:00 PM",
            "Sunday": "10:00 AM - 4:00 PM",
            "Collection": "25,000+ books, 5000+ e-journals",
            "Manglish": "Library 8:30 AM to 8 PM open. 25,000+ books und! Exam time-nu best study spot, AC reading hall!"
        }
    },
    {
        id: 4,
        tags: ["admission", "apply", "keam", "eligibility", "അഡ്മിഷൻ", "engane cheraam", "admission procedure"],
        answer_facts: {
            "Mode": "KEAM counselling",
            "Eligibility": "+2 with 50% in PCM",
            "NRI Quota": "15% seats",
            "Lateral Entry": "Diploma holders for 2nd year",
            "Dates": "KEAM Jan, Counselling June-July",
            "Manglish": "KEAM exam pass aakkanam, +2 PCM 50% venam. Counselling June-July il. NRI quota-lum seats und."
        }
    },
    {
        id: 2,
        tags: ["contact", "phone", "email", "address", "ഫോൺ", "നമ്പർ", "vilikkan", "contact enthu"],
        answer_facts: {
            "Phone": "+91-4994-256300, 256301",
            "Email": "principal@lbscek.ac.in, office@lbscek.ac.in",
            "Address": "LBS College of Engineering, Muliyar, Kasaragod - 671542",
            "Office Hours": "9 AM - 5 PM (Mon-Fri), 9 AM - 1 PM (Sat)",
            "Manglish": "Phone +91-4994-256300. Email principal@lbscek.ac.in. Address Muliyar, Kasaragod - 671542. Office 9-5."
        }
    },
    {
        id: 8,
        tags: ["location", "directions", "map", "സ്ഥലം", "എവിടെ", "college evide", "campus evide"],
        answer_facts: {
            "Address": "Muliyar, Kasaragod - 671542",
            "Campus": "52 acres at Povval",
            "From Town": "12 km from Kasaragod",
            "Railway": "Kasaragod Railway Station nearest",
            "Airport": "Mangalore Airport ~60 km",
            "Manglish": "College Muliyar il, Kasaragod-il ninnu 12 km. 52 acre campus. Kasaragod railway station aanu nearest."
        }
    },
    {
        id: 9,
        tags: ["timings", "hours", "schedule", "സമയം", "eppol", "timing enthu", "class time"],
        answer_facts: {
            "College": "9 AM - 4:30 PM (Mon-Fri)",
            "Classes": "9:15 AM - 4 PM, Lunch 1-1:45",
            "Library": "8:30 AM - 8 PM",
            "Office": "9 AM - 5 PM",
            "Manglish": "Classes 9:15 AM start, 4 PM end. Lunch 1-1:45. Library 8 PM vare. Sunday off!"
        }
    },
    {
        id: 19,
        tags: ["canteen", "food", "cafeteria", "കാന്റീൻ", "ഭക്ഷണം", "food evide", "bhakshanam"],
        answer_facts: {
            "Timing": "8 AM - 5 PM",
            "Menu": "South & North Indian, Veg & Non-veg",
            "Popular": "Biriyani, Dosa, Meals",
            "Prices": "Student-friendly, subsidized",
            "Manglish": "Canteen 8-5. Dosa, idli, meals, biriyani okke und. Veg non-veg randu-m. Cheap prices, tasty food!"
        }
    },
    {
        id: 10,
        tags: ["sports", "games", "gym", "സ്പോർട്സ്", "ജിം", "ground evide", "kalikkaan"],
        answer_facts: {
            "Grounds": "Football, cricket, basketball",
            "Indoor": "Badminton, TT, chess",
            "Gym": "Well-equipped with trainer",
            "Events": "Annual sports meet, tournaments",
            "Manglish": "Football, cricket, basketball ground und. Indoor badminton, TT. Gym-um und. Annual sports meet nadakkum!"
        }
    },
    {
        id: 59,
        tags: ["cse faculty", "computer science faculty", "cse teachers", "cse professors", "praveen kumar", "manoj kumar g"],
        answer_facts: {
            "HOD": "Dr. Manoj Kumar G (8547458075)",
            "Dean Academic": "Dr. Praveen Kumar K (9447375156)",
            "Dean Student Affairs": "Dr. Vinodu George (9447386534)",
            "Professors": "Dr. Jayalekshmi S, Dr. Anver S R",
            "Total Faculty": "26 members",
            "Manglish": "CSE-yil 26 faculty und. HOD Dr. Manoj Kumar G. Deans Dr. Praveen Kumar, Dr. Vinodu George - CSE professors aanu."
        }
    },
    {
        id: 62,
        tags: ["ece faculty", "electronics faculty", "ece hod", "mary reena"],
        answer_facts: {
            "HOD": "Dr. Mary Reena K E (Professor)",
            "Professors": "Dr. Sheeba K, Dr. Pramod P",
            "Total Faculty": "10 members",
            "Manglish": "ECE HOD Dr. Mary Reena K E. 10 faculty members und. Dr. Sheeba, Dr. Pramod okke professors."
        }
    },
    {
        id: 63,
        tags: ["eee faculty", "electrical faculty", "eee hod", "jayakumar"],
        answer_facts: {
            "HOD": "Prof. Jayakumar M (Associate Professor)",
            "Professor": "Dr. Rajashree Raghavan",
            "Total Faculty": "12 members",
            "Manglish": "EEE HOD Prof. Jayakumar M. 12 faculty und. Dr. Rajashree professor aanu."
        }
    },
    {
        id: 61,
        tags: ["mechanical faculty", "me faculty", "mechanical hod", "manoj kumar cv"],
        answer_facts: {
            "HOD": "Dr. Manoj Kumar C V (Associate Professor)",
            "Total Faculty": "12 members",
            "Manglish": "Mechanical HOD Dr. Manoj Kumar C V. 12 faculty members und."
        }
    },
    {
        id: 64,
        tags: ["civil faculty", "civil hod", "anjali ms"],
        answer_facts: {
            "HOD": "Dr. Anjali M S (Associate Professor)",
            "Total Faculty": "10 members",
            "Manglish": "Civil HOD Dr. Anjali M S. 10 faculty members und."
        }
    },
    {
        id: 68,
        tags: ["mulearn", "mulearn club", "learning platform"],
        answer_facts: {
            "Name": "MULEARN",
            "Type": "IEDC Club - Learning Platform",
            "Description": "Innovative learning platform with adaptive technology and community collaboration",
            "Manglish": "MULEARN - learning platform aanu. Skill development, community learning, personalized paths!"
        }
    },
    {
        id: 69,
        tags: ["tinkerhub", "tinker hub", "makers", "innovators"],
        answer_facts: {
            "Name": "TINKERHUB",
            "Type": "IEDC Club - Innovation Community",
            "Description": "Community of tinkerers, makers & students passionate about innovation",
            "Manglish": "TINKERHUB - innovation community. Makers, students, tinkerers okke cherum. Projects build cheyyam!"
        }
    },
    {
        id: 70,
        tags: ["foss", "foss club", "open source", "free software"],
        answer_facts: {
            "Name": "FOSS CLUB LBSCEK",
            "Type": "Open Source Community",
            "Focus": "Free and Open Source Software, collaboration, creativity",
            "Manglish": "FOSS Club - open source enthusiasts. Linux, Git, open technologies padikkam!"
        }
    },
    {
        id: 71,
        tags: ["cyber", "cyber community", "cybersecurity", "ethical hacking"],
        answer_facts: {
            "Name": "CYBER COMMUNITY",
            "Focus": "Cybersecurity, ethical hacking, responsible tech use",
            "Activities": "Workshops, CTF, expert talks, hands-on learning",
            "Manglish": "Cyber Community - cybersecurity nereedukaan! Ethical hacking, CTF competitions, workshops nadakkum."
        }
    },
    {
        id: 73,
        tags: ["coders club", "coding", "programming", "coding club"],
        answer_facts: {
            "Name": "CODERS CLUB",
            "Focus": "Programming, problem-solving, building projects",
            "Activities": "Coding sessions, competitions, workshops",
            "Manglish": "Coders Club - coding enthusiasts-nu! Workshops, competitions, project building. Beginners-nu nallathanu!"
        }
    },
    {
        id: 74,
        tags: ["galaxia", "galaxia club", "space club", "astronomy"],
        answer_facts: {
            "Name": "GALAXIA CLUB",
            "Focus": "Space science, astronomy, space technology",
            "Activities": "Stargazing, workshops, expert sessions",
            "Manglish": "Galaxia - space science club! Astronomy, stargazing, space tech padikkam. Curious minds-nu perfect!"
        }
    },
    {
        id: 75,
        tags: ["gdg", "google developer groups", "google developers", "gdg on campus"],
        answer_facts: {
            "Name": "GDG on Campus LBSCEK",
            "Focus": "Google technologies, web/mobile dev, AI/ML",
            "Activities": "Workshops, hackathons, community events",
            "Manglish": "GDG - Google Developer Group! Google technologies padikkam. Web, mobile, AI/ML workshops nadakkum."
        }
    },
    {
        id: 80,
        tags: ["aws", "aws club", "aws cloud club", "amazon", "cloud computing"],
        answer_facts: {
            "Name": "AWS CLOUD CLUB",
            "Focus": "AWS, cloud computing, DevOps",
            "Benefits": "AWS resources, certifications, projects",
            "Manglish": "AWS Cloud Club - Amazon cloud technologies! AWS certifications, projects, career skills padikkam."
        }
    },
    {
        id: 12,
        tags: ["history", "established", "about college", "lbs history", "ചരിത്രം"],
        answer_facts: {
            "Established": "1993",
            "Campus": "52 acres at Povval",
            "Managed by": "LBS Centre for Science & Technology (Kerala Govt)",
            "University": "APJ Abdul Kalam Technological University",
            "Growth": "Started 4 programs, now 6 UG + PG",
            "Manglish": "1993-il establish aayi. 52 acre campus, LBS Centre manage cheyyunnu. APJ Abdul Kalam University affiliation."
        }
    },
    {
        id: 20,
        tags: ["ragging", "anti-ragging", "safety", "റാഗിംഗ്"],
        answer_facts: {
            "Policy": "Zero tolerance for ragging",
            "Helpline": "1800-180-5522",
            "Monitoring": "Anti-ragging squad, CCTV, faculty patrol",
            "Freshers": "Special orientation program",
            "Manglish": "Ragging zero tolerance! Helpline 1800-180-5522. CCTV, anti-ragging squad active. Campus very safe!"
        }
    },
    {
        id: 22,
        tags: ["scholarship", "financial aid", "grants", "സ്കോളർഷിപ്പ്"],
        answer_facts: {
            "E-Grantz": "SC/ST/OEC/SEBC students",
            "MCM": "Merit-cum-Means for minorities",
            "AICTE Pragati": "For girls",
            "Saksham": "For differently-abled",
            "TFW": "Tuition Fee Waiver for merit",
            "Manglish": "Scholarships und! E-Grantz, AICTE Pragati, Saksham, TFW. Apply cheyyuka, financial support kittum!"
        }
    },
    {
        id: 23,
        tags: ["wifi", "internet", "network", "വൈഫൈ"],
        answer_facts: {
            "Speed": "1 Gbps backbone (NKN)",
            "Coverage": "Campus-wide, hostels, library",
            "Access": "Free for students",
            "Manglish": "Full campus WiFi, 1 Gbps speed! Hostels, library, labs ellayidathum access. Free aanu!"
        }
    },
    {
        id: 58,
        tags: ["governing body", "administration", "chairman", "pinarayi vijayan"],
        answer_facts: {
            "Governing Body Chairman": "Sri. Pinarayi Vijayan (Chief Minister)",
            "Vice Chairperson": "Dr. R. Bindu (Higher Education Minister)",
            "Executive Committee Chair": "Dr. Sharmila Mary Joseph IAS",
            "Principal": "Dr. Mohammad Shekoor T",
            "Manglish": "Governing Body Chairman Chief Minister Sri. Pinarayi Vijayan. Principal Dr. Shekoor T."
        }
    }
];

// Generate human-like response based on facts and language
function generateHumanResponse(
    facts: Record<string, string>,
    language: ResponseLanguage,
    customResponses?: { english?: string; malayalam?: string; manglish?: string }
): string {
    // If custom response exists for this language, use it
    if (language === 'ml-IN' && customResponses?.malayalam) {
        return customResponses.malayalam;
    }
    if (language === 'ml-Latn' && customResponses?.manglish) {
        return customResponses.manglish;
    }
    if (language === 'en-IN' && customResponses?.english) {
        return customResponses.english;
    }

    // If Manglish response exists in facts, use it for Manglish
    if (language === 'ml-Latn' && facts["Manglish"]) {
        return facts["Manglish"];
    }

    // Generate response from facts based on language
    const factEntries = Object.entries(facts).filter(([key]) =>
        !["Malayalam", "Manglish", "English"].includes(key)
    );

    if (language === 'en-IN') {
        // English - formal and clear
        return factEntries.map(([key, val]) => `**${key}**: ${val}`).join('\n');
    } else if (language === 'ml-Latn') {
        // Manglish - friendly and casual
        return facts["Manglish"] || factEntries.map(([key, val]) => `${key}: ${val}`).join('. ');
    } else {
        // Malayalam - use Manglish as fallback since most responses are in Manglish
        return facts["Manglish"] || facts["Malayalam"] || factEntries.map(([key, val]) => `${key}: ${val}`).join('. ');
    }
}



// Human-like follow-up based on language
function getFollowUp(language: ResponseLanguage): string {
    switch (language) {
        case 'ml-IN':
            return '\n\nമറ്റെന്തെങ്കിലും അറിയണോ? ചോദിക്കൂ! 😊';
        case 'ml-Latn':
            return '\n\nVere enthenkillum ariyano? Chodhikku! 😊';
        case 'en-IN':
        default:
            return '\n\nWould you like to know anything else? Feel free to ask! 😊';
    }
}

// Smart answer generator - human-like with counter questions and helpful responses
export function findBestAnswer(
    query: string,
    language: ResponseLanguage = 'ml-Latn'
): { answer: string; mapsUrl?: string; isCounterQuestion?: boolean } {
    const lowerQuery = query.toLowerCase();
    const originalQuery = query;

    // Expand query with Malayalam synonyms
    let expandedTerms: string[] = [];
    for (const [key, synonyms] of Object.entries(MANGLISH_SYNONYMS)) {
        for (const syn of synonyms) {
            if (lowerQuery.includes(syn.toLowerCase()) || originalQuery.includes(syn)) {
                expandedTerms.push(key);
                break;
            }
        }
    }

    // ============ COUNTER QUESTIONS FOR AMBIGUOUS QUERIES ============

    // HOSTEL - Ask clarification (boys/girls)
    if ((expandedTerms.includes('hostel') || lowerQuery.includes('hostel') || lowerQuery.includes('thamasu')) &&
        !lowerQuery.includes('boys') && !lowerQuery.includes('girls') &&
        !lowerQuery.includes('men') && !lowerQuery.includes('women') &&
        !lowerQuery.includes('shahanas') && !lowerQuery.includes('fee')) {
        if (language === 'en-IN') {
            return {
                answer: "I'd be happy to help with hostel information! 🏠\n\nOur college has both Boys Hostel and Girls Hostel (Shahanas).\n\n**Which hostel would you like to know about?**\n• Say 'boys hostel' for Boys Hostel details\n• Say 'girls hostel' for Girls Hostel details\n• Say 'hostel fee' for fee information\n\nI'm here to help! 😊",
                isCounterQuestion: true
            };
        } else {
            return {
                answer: "Hostel-ne kurichu ariyaan aagrahikunnu alle? 🏠\n\nNameduthe college-il Boys Hostel-um Girls Hostel (Shahanas)-um und.\n\n**Ethu hostel-ne kurichu aanu info veendathu?**\n• Boys Hostel details venamenkil 'boys hostel' ennu chodhikku\n• Girls Hostel details venamenkil 'girls hostel' ennu chodhikku\n• Hostel fee ariyaan venamenkil 'hostel fee' ennu chodhikku\n\nNjan help cheyyaam! 😊",
                isCounterQuestion: true
            };
        }
    }

    // Boys Hostel specific
    if ((lowerQuery.includes('boys') || lowerQuery.includes('men')) && expandedTerms.includes('hostel')) {
        if (language === 'en-IN') {
            return {
                answer: "Here are the Boys Hostel details! 🏠👦\n\n• **Capacity:** 300 students\n• **Rooms:** Single, double, triple sharing\n• **Facilities:** WiFi, gym, TV room, reading room\n• **Mess:** Veg & Non-veg, North & South Indian food\n• **Security:** 24/7, CCTV, warden supervision\n• **Fee:** ₹9,250/year (General), ₹2,250 (SC/ST/OEC)\n\nThe hostel life is great with a homely feel! 💙\n\nWould you like to know about mess timing, rules, or facilities?"
            };
        } else {
            return {
                answer: "Boys Hostel details parayaam! 🏠👦\n\n• Capacity: 300 students\n• Rooms: Single, double, triple sharing\n• Facilities: WiFi, gym, TV room, reading room\n• Mess: Veg & Non-veg, North & South Indian food\n• Security: 24/7, CCTV, warden supervision\n• Fee: ₹9,250/year (General), ₹2,250 (SC/ST/OEC)\n\nHostel life super aanu, homely feel! 💙\n\nVere enthenkillum ariyano - mess timing, rules, facilities? Chodhikku!"
            };
        }
    }

    // Girls Hostel specific
    if ((lowerQuery.includes('girls') || lowerQuery.includes('women') || lowerQuery.includes('shahanas')) && expandedTerms.includes('hostel')) {
        if (language === 'en-IN') {
            return {
                answer: "Here are the Girls Hostel (Shahanas) details! 🏠👩\n\n• **Capacity:** 200 students\n• **Name:** Shahanas Hostel\n• **Location:** Near CSE Department\n• **Rooms:** Single, double, triple sharing\n• **Facilities:** WiFi, gym, TV room, reading room, laundry\n• **Mess:** Veg & Non-veg options\n• **Security:** 24/7, female warden, CCTV, very safe!\n• **Fee:** ₹9,250/year (General), ₹2,250 (SC/ST/OEC)\n\nThe hostel is very safe and comfortable! Parents don't need to worry! 💖\n\nWould you like to know about mess menu, visiting hours, or rules?"
            };
        } else {
            return {
                answer: "Girls Hostel (Shahanas) details parayaam! 🏠👩\n\n• Capacity: 200 students\n• Name: Shahanas Hostel\n• Location: Near CSE Department\n• Rooms: Single, double, triple sharing\n• Facilities: WiFi, gym, TV room, reading room, laundry\n• Mess: Veg & Non-veg options\n• Security: 24/7, female warden, CCTV, very safe!\n• Fee: ₹9,250/year (General), ₹2,250 (SC/ST/OEC)\n\nVery safe and comfortable aanu! Parents worry vendathilla! 💖\n\nMess menu, visiting hours, rules - enthenkillum venamenkil chodhikku!"
            };
        }
    }

    // COURSES - Ask which course they're interested in
    if ((expandedTerms.includes('cse') || expandedTerms.includes('ece') || expandedTerms.includes('eee') ||
        expandedTerms.includes('mechanical') || expandedTerms.includes('civil')) === false &&
        (lowerQuery.includes('course') || lowerQuery.includes('branch') || lowerQuery.includes('padikkan')) &&
        !lowerQuery.includes('fee') && !lowerQuery.includes('admission')) {
        if (language === 'en-IN') {
            return {
                answer: "Great question about courses! 🎓\n\nOur college offers these B.Tech programs:\n\n• **CSE** - Computer Science 💻\n• **ECE** - Electronics & Communication\n• **EEE** - Electrical & Electronics\n• **ME** - Mechanical Engineering\n• **CE** - Civil Engineering\n• **IT** - Information Technology\n\n**Which course would you like to know more about?** I can share details about syllabus, faculty, placements, and labs!\n\nFor example: 'What are CSE placements like?' or 'Tell me about Mechanical labs'"
            };
        } else {
            return {
                answer: "Courses-ne kurichu ariyaan aagrahikunnu! 🎓\n\nNameduthe college-il ee B.Tech courses und:\n\n• **CSE** - Computer Science 💻\n• **ECE** - Electronics & Communication\n• **EEE** - Electrical & Electronics\n• **ME** - Mechanical Engineering\n• **CE** - Civil Engineering\n• **IT** - Information Technology\n\n**Ethu course-ne kurichu koodi ariyaan aanu?** Specific aayittu chodhikkuka - syllabus, faculty, placements, labs okke parayaam!\n\nFor example: 'CSE-il placement engane?' or 'Mechanical labs enthokkeyanu?'"
            };
        }
    }

    // FEE - Ask clarification (which category/course)
    if ((expandedTerms.includes('fee') || lowerQuery.includes('fee') || lowerQuery.includes('ethra')) &&
        !lowerQuery.includes('bus') && !lowerQuery.includes('hostel') &&
        !lowerQuery.includes('sc') && !lowerQuery.includes('st') && !lowerQuery.includes('oec') &&
        !lowerQuery.includes('merit') && !lowerQuery.includes('management')) {

        if (language === 'en-IN') {
            return {
                answer: "Here's the fee structure for 2025-26 Academic Year! 💰\n\n**B.Tech Fees:**\n• Merit Seat: ₹56,870/year\n• SC/ST/OEC: ₹1,000 only! 🎉\n• Management: ₹88,370/year\n\n**Other Fees:**\n• Hostel: ₹9,250/year\n• Miscellaneous: ₹9,800\n• Bus: ₹3,420 - ₹11,910 (route based)\n\n**What would you like to know more about?**\n• SC/ST fee details?\n• Hostel fee breakdown?\n• Bus route fees?\n• Scholarship options?\n\nFeel free to ask for more details! 😊"
            };
        } else {
            return {
                answer: "Fee structure ariyaan aagrahikunnu! 💰\n\n**2025-26 Academic Year:**\n\n**B.Tech Fees:**\n• Merit Seat: ₹56,870/year\n• SC/ST/OEC: ₹1,000 only! 🎉\n• Management: ₹88,370/year\n\n**Other Fees:**\n• Hostel: ₹9,250/year\n• Miscellaneous: ₹9,800\n• Bus: ₹3,420 - ₹11,910 (route based)\n\n**Ethayanu ninakku veendathu?**\n• SC/ST fee details?\n• Hostel fee breakdown?\n• Bus route fees?\n• Scholarship options?\n\nSpecific aayittu chodhikku, detailed info tharaam! 😊"
            };
        }
    }


    // BUS - Ask which route
    if ((expandedTerms.includes('bus') || lowerQuery.includes('bus') || lowerQuery.includes('transport')) &&
        !lowerQuery.includes('kasaragod') && !lowerQuery.includes('kanhangad') &&
        !lowerQuery.includes('nileshwar') && !lowerQuery.includes('fee') && !lowerQuery.includes('timing')) {
        if (language === 'en-IN') {
            return {
                answer: "I can help you with bus information! 🚌\n\n**We have 6 Bus Routes:**\n1. Melparamb Route\n2. Kanhangad Route\n3. Kasaragod Route\n4. Periya Route\n5. Pallikara Route\n6. Nileshwaram Route\n\n**What would you like to know?**\n• Specific route timings? (e.g., 'Kasaragod bus timing')\n• Bus fee? (e.g., 'Kasaragod bus fee')\n• Pickup points?\n\nLet me know your area and I can provide exact timing and fee! 😊"
            };
        } else {
            return {
                answer: "Bus facility-ne kurichu ariyaan aagrahikunnu! 🚌\n\n**6 Bus Routes undu:**\n1. Melparamb Route\n2. Kanhangad Route\n3. Kasaragod Route\n4. Periya Route\n5. Pallikara Route\n6. Nileshwaram Route\n\n**Enthu ariyaan aanu veendathu?**\n• Specific route timings? (eg: 'Kasaragod bus timing')\n• Bus fee? (eg: 'Kasaragod bus fee ethra')\n• Pickup points?\n\nNinte area evide aanu? Athinu anusarichu exact timing-um fee-um parayaam! 😊"
            };
        }
    }

    // CLUBS - Ask which type of club
    if ((expandedTerms.includes('club') || lowerQuery.includes('club') || lowerQuery.includes('activities')) &&
        !lowerQuery.includes('mulearn') && !lowerQuery.includes('tinkerhub') && !lowerQuery.includes('foss') &&
        !lowerQuery.includes('iedc') && !lowerQuery.includes('ieee') && !lowerQuery.includes('technical') &&
        !lowerQuery.includes('cultural')) {
        if (language === 'en-IN') {
            return {
                answer: "Great question about student clubs! 🎉\n\n**We have 20+ active clubs:**\n\n**🔧 IEDC/Tech Clubs:**\nMULEARN, TINKERHUB, FOSS, Cyber Community, Coders Club, Galaxia, GDG, AWS Cloud Club\n\n**📚 Professional Clubs:**\nIEEE, CSI, ISTE, SAE\n\n**🎨 Cultural Clubs:**\nMusic, Dance, Drama, Fine Arts\n\n**Which type of club interests you?**\n• IEDC clubs? (innovation, coding, tech)\n• Technical clubs? (IEEE, CSI)\n• Cultural clubs? (music, dance)\n\nOr ask about a specific club - MULEARN, TINKERHUB, etc.!"
            };
        } else {
            return {
                answer: "Student clubs-ne kurichu ariyaan aagrahikunnu! 🎉\n\n**20+ active clubs undu:**\n\n**🔧 IEDC/Tech Clubs:**\nMULEARN, TINKERHUB, FOSS, Cyber Community, Coders Club, Galaxia, GDG, AWS Cloud Club\n\n**📚 Professional Clubs:**\nIEEE, CSI, ISTE, SAE\n\n**🎨 Cultural Clubs:**\nMusic, Dance, Drama, Fine Arts\n\n**Ethu type club-ne kurichu koodi ariyaan aanu?**\n• IEDC clubs? (innovation, coding, tech)\n• Technical clubs? (IEEE, CSI)\n• Cultural clubs? (music, dance)\n\nOr specific club name chodhikku - MULEARN, TINKERHUB, etc.!"
            };
        }
    }


    // ============ DIRECT ANSWERS WITH HELPFUL FOLLOW-UPS ============

    // Principal
    if (expandedTerms.includes('principal') || lowerQuery.includes('principal') || originalQuery.includes('പ്രിൻസിപ്പൽ')) {
        if (language === 'en-IN') {
            return { answer: "The Principal is **Dr. Mohammad Shekoor T**! 👔\n\n📞 Phone: 04994-250290\n📧 Email: principal@lbscek.ac.in\n🎓 Mechanical Engineering, PhD from NIT Surathkal\n📍 Office: Admin Block, 1st Floor\n\nHe is very approachable and helpful to students! 😊\n\nWould you like to know about the Deans? Or the admission process?" };
        } else {
            return { answer: "Principal **Dr. Mohammad Shekoor T** aanu! 👔\n\n📞 Phone: 04994-250290\n📧 Email: principal@lbscek.ac.in\n🎓 Mechanical Engineering, PhD NIT Surathkal\n📍 Office: Admin Block, 1st Floor\n\nVery approachable sir aanu, students-nu helpful! 😊\n\nDeans-ne kurichu ariyano? Or admission-nu kaanam venamenkil process parayaam!" };
        }
    }

    // CSE HOD specific
    if ((expandedTerms.includes('cse') || lowerQuery.includes('cse') || lowerQuery.includes('computer')) &&
        (expandedTerms.includes('hod') || lowerQuery.includes('hod') || lowerQuery.includes('head'))) {
        if (language === 'en-IN') {
            return { answer: "The CSE HOD is **Dr. Manoj Kumar G**! 💻\n\n📞 Phone: 8547458075\n📧 Email: manojkumar@lbscek.ac.in\n🏛️ Office: CSE Department\n\nHe is very friendly! You can approach him directly for department queries and project guidance.\n\nWould you like to know about CSE placements or the faculty list? 🎓" };
        } else {
            return { answer: "CSE HOD **Dr. Manoj Kumar G** aanu! 💻\n\n📞 Phone: 8547458075\n📧 Email: manojkumar@lbscek.ac.in\n🏛️ Office: CSE Department\n\nFriendly sir aanu! Department queries, project guidance - direct-aayi approach cheyyam!\n\nCSE placement details ariyano? Or faculty list venamenkil chodhikku! 🎓" };
        }
    }

    // ECE HOD
    if ((lowerQuery.includes('ece') || lowerQuery.includes('electronics')) &&
        (expandedTerms.includes('hod') || lowerQuery.includes('hod'))) {
        if (language === 'en-IN') {
            return { answer: "The ECE HOD is **Dr. Mary Reena K E**! 📡\n\nShe is a Professor with extensive experience. You can contact her for department issues and academic guidance.\n\nWould you like to know about ECE labs, equipment, or faculty?" };
        } else {
            return { answer: "ECE HOD **Dr. Mary Reena K E** aanu! 📡\n\nProfessor, very experienced! Department issues, academic guidance-nu contact cheyyam.\n\nECE labs, equipment, faculty - enthenkillum chodhikku!" };
        }
    }

    // EEE HOD
    if ((lowerQuery.includes('eee') || lowerQuery.includes('electrical')) &&
        (expandedTerms.includes('hod') || lowerQuery.includes('hod'))) {
        if (language === 'en-IN') {
            return { answer: "The EEE HOD is **Prof. Jayakumar M**! ⚡\n\nHe is an Associate Professor. Feel free to contact him for any department-related queries.\n\nWould you like to know about EEE syllabus or labs?" };
        } else {
            return { answer: "EEE HOD **Prof. Jayakumar M** aanu! ⚡\n\nAssociate Professor. Department-il veendathum chodhikkaam.\n\nEEE syllabus, labs ariyano? Chodhikku!" };
        }
    }

    // Mechanical HOD
    if ((lowerQuery.includes('mechanical') || lowerQuery.includes('mech')) &&
        (expandedTerms.includes('hod') || lowerQuery.includes('hod'))) {
        if (language === 'en-IN') {
            return { answer: "The Mechanical HOD is **Dr. Manoj Kumar C V**! ⚙️\n\nHe is an Associate Professor. The workshop and labs are excellent!\n\nWould you like to know about ME placements or facilities?" };
        } else {
            return { answer: "Mechanical HOD **Dr. Manoj Kumar C V** aanu! ⚙️\n\nAssociate Professor. Workshop, labs super aanu!\n\nME placement, facilities ariyano? Help cheyyaam!" };
        }
    }

    // Civil HOD
    if (lowerQuery.includes('civil') && (expandedTerms.includes('hod') || lowerQuery.includes('hod'))) {
        if (language === 'en-IN') {
            return { answer: "The Civil HOD is **Dr. Anjali M S**! 🏗️\n\nShe is an Associate Professor. The Civil department has excellent infrastructure!\n\nWould you like to know about Civil labs or projects?" };
        } else {
            return { answer: "Civil HOD **Dr. Anjali M S** aanu! 🏗️\n\nAssociate Professor. Civil dept infrastructure nalla aanu!\n\nCivil labs, projects ariyano?" };
        }
    }

    // General HOD query - list all with help offer
    if (expandedTerms.includes('hod') || lowerQuery.includes('hod') || originalQuery.includes('മേധാവി')) {
        if (language === 'en-IN') {
            return {
                answer: "Here are all the Department HODs! 👨‍🏫\n\n• **CSE:** Dr. Manoj Kumar G (8547458075)\n• **IT:** Dr. Anver S R\n• **ECE:** Dr. Mary Reena K E\n• **EEE:** Prof. Jayakumar M\n• **ME:** Dr. Manoj Kumar C V\n• **Civil:** Dr. Anjali M S\n• **Applied Science:** Prof. Vineesh Kumar K V\n\n**Would you like to know more about a specific department?**\nFor example: 'CSE HOD contact', 'ECE faculty list'\n\nI'm happy to help! 😊"
            };
        } else {
            return {
                answer: "Ella Department HODs parayaam! 👨‍🏫\n\n• **CSE:** Dr. Manoj Kumar G (8547458075)\n• **IT:** Dr. Anver S R\n• **ECE:** Dr. Mary Reena K E\n• **EEE:** Prof. Jayakumar M\n• **ME:** Dr. Manoj Kumar C V\n• **Civil:** Dr. Anjali M S\n• **Applied Science:** Prof. Vineesh Kumar K V\n\n**Specific department-ne kurichu koodi ariyano?**\nEg: 'CSE HOD contact', 'ECE faculty list'\n\nNjan help cheyyaam! 😊"
            };
        }
    }

    // Dean query with helpful context
    if (expandedTerms.includes('dean') || lowerQuery.includes('dean') || originalQuery.includes('ഡീൻ')) {
        if (language === 'en-IN') {
            return {
                answer: "We have two Deans! 🎓\n\n**Academic Dean (UG):**\n👤 Dr. Praveen Kumar K\n📞 9447375156\n📧 praveenkodoth@lbscek.ac.in\n(CSE Professor)\n\n**Student Affairs Dean (UG):**\n👤 Dr. Vinodu George\n📞 9447386534\n📧 vinodu@lbscek.ac.in\n(CSE Professor)\n\nFor academic issues, contact the Academic Dean. For personal/student issues, contact the Student Affairs Dean.\n\nAnything else I can help with? 😊"
            };
        } else {
            return {
                answer: "Two Deans undu! 🎓\n\n**Academic Dean (UG):**\n👤 Dr. Praveen Kumar K\n📞 9447375156\n📧 praveenkodoth@lbscek.ac.in\n(CSE Professor)\n\n**Student Affairs Dean (UG):**\n👤 Dr. Vinodu George\n📞 9447386534\n📧 vinodu@lbscek.ac.in\n(CSE Professor)\n\nAcademic issues-nu Academic Dean, personal/student issues-nu Student Affairs Dean approach cheyyam!\n\nEnthenkillum help veno? 😊"
            };
        }
    }

    // Score-based FAQ matching with helpful follow-ups
    let bestMatch: FAQEntry | null = null;
    let bestScore = 0;

    for (const faq of COLLEGE_FAQ_DATA) {
        let score = 0;
        for (const tag of faq.tags) {
            if (lowerQuery.includes(tag.toLowerCase()) || originalQuery.includes(tag)) {
                score += tag.length * 2;
            }
        }
        for (const term of expandedTerms) {
            for (const tag of faq.tags) {
                if (tag.toLowerCase().includes(term)) {
                    score += 5;
                }
            }
        }
        if (score > bestScore) {
            bestScore = score;
            bestMatch = faq;
        }
    }

    if (bestMatch && bestScore > 0) {
        // Generate response based on language
        let response = generateHumanResponse(
            bestMatch.answer_facts,
            language,
            { english: bestMatch.english, malayalam: bestMatch.malayalam, manglish: bestMatch.manglish }
        );

        // Add helpful follow-up based on topic and language
        const helpfulFollowupsManglish: Record<number, string> = {
            1: "\n\nSpecific course-ne kurichu koodi ariyano? Syllabus, placements, faculty - chodhikku!",
            7: "\n\nPlacement training, company list ariyano? Njan help cheyyaam!",
            83: "\n\nScholarship options ariyano? Or hostel fee details?",
            67: "\n\nSpecific club join cheyyaan venamenkil, athu kurichu chodhikku!",
            3: "\n\nLibrary membership, digital resources ariyano?",
            6: "\n\nMess menu, visiting hours ariyano? Chodhikku!",
        };

        const helpfulFollowupsEnglish: Record<number, string> = {
            1: "\n\nWould you like to know more about a specific course? I can help with syllabus, placements, or faculty details!",
            7: "\n\nWant to know about placement training or company list? I'm here to help!",
            83: "\n\nWould you like to know about scholarship options or hostel fee details?",
            67: "\n\nInterested in joining a specific club? Ask me about it!",
            3: "\n\nNeed information about library membership or digital resources?",
            6: "\n\nWant to know about mess menu or visiting hours?",
        };

        const followups = language === 'en-IN' ? helpfulFollowupsEnglish : helpfulFollowupsManglish;

        if (followups[bestMatch.id]) {
            response += followups[bestMatch.id];
        } else {
            response += getFollowUp(language);
        }

        return { answer: response };
    }

    // Default helpful response based on language
    if (language === 'en-IN') {
        return {
            answer: "I'm sorry, I didn't quite understand that! 😅\n\nBut I'm here to help! You can ask me about:\n\n🎓 **Courses** - B.Tech, M.Tech, MCA\n📝 **Admission** - KEAM, eligibility, process\n💰 **Fees** - Fee structure, scholarships\n🏠 **Hostel** - Boys/Girls hostel, facilities\n🍕 **Canteen** - Food, timing\n💼 **Placements** - Companies, packages\n👤 **Faculty** - Principal, Deans, HODs\n🎉 **Clubs** - IEDC, technical, cultural\n🚌 **Transport** - Bus routes, timing\n📍 **Location** - Campus, directions\n\n**What would you like to know?** 👇"
        };
    } else if (language === 'ml-IN') {
        return {
            answer: "ക്ഷമിക്കണം, അത് എനിക്ക് മനസ്സിലായില്ല! 😅\n\nപക്ഷേ ഞാൻ സഹായിക്കാം! ഈ വിഷയങ്ങളിൽ ചോദിക്കൂ:\n\n🎓 **കോഴ്സുകൾ** - B.Tech, M.Tech, MCA\n📝 **അഡ്മിഷൻ** - KEAM, eligibility\n💰 **ഫീസ്** - Fee structure, scholarships\n🏠 **ഹോസ്റ്റൽ** - Boys/Girls hostel\n💼 **പ്ലേസ്മെന്റ്** - Companies, packages\n👤 **ഫാക്കൽറ്റി** - Principal, Deans, HODs\n\n**എന്താണ് അറിയേണ്ടത്?** 👇"
        };
    } else {
        return {
            answer: "Ayyo, athu njan manasilaayilla! 😅\n\nPakshe njan ivide und sahaayikkan! Ee topics-il oru doubt enkilum chodhikku:\n\n🎓 **Courses** - B.Tech, M.Tech, MCA\n📝 **Admission** - KEAM, eligibility, process\n💰 **Fees** - Fee structure, scholarships\n🏠 **Hostel** - Boys/Girls hostel, facilities\n🍕 **Canteen** - Food, timing\n💼 **Placements** - Companies, packages\n👤 **Faculty** - Principal, Deans, HODs\n🎉 **Clubs** - IEDC, technical, cultural\n🚌 **Transport** - Bus routes, timing\n📍 **Location** - Campus, directions\n\n**Enthu ariyaan aanu ningalkku?** 👇"
        };
    }
}

