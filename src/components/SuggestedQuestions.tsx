import { Button } from '@/components/ui/button';

interface SuggestedQuestionsProps {
    onSelect: (question: string) => void;
    disabled?: boolean;
}

const SUGGESTED_QUESTIONS = [
    {
        category: 'Admissions',
        questions: [
            'What are the admission requirements?',
            'When does admission start?',
            'What is the fee structure?'
        ]
    },
    {
        category: 'Courses',
        questions: [
            'What B.Tech courses are available?',
            'Tell me about MCA program',
            'What are the M.Tech specializations?'
        ]
    },
    {
        category: 'Campus',
        questions: [
            'Where is the library?',
            'What are the hostel facilities?',
            'Where is the canteen?'
        ]
    },
    {
        category: 'Contact',
        questions: [
            'What is the college phone number?',
            'What is the principal email?',
            'What are the office hours?'
        ]
    }
];

export function SuggestedQuestions({ onSelect, disabled }: SuggestedQuestionsProps) {
    // Show random 4 questions from different categories
    const randomQuestions = SUGGESTED_QUESTIONS.flatMap(cat =>
        cat.questions.map(q => ({ category: cat.category, question: q }))
    ).sort(() => Math.random() - 0.5).slice(0, 4);

    return (
        <div className="flex flex-wrap gap-2">
            {randomQuestions.map(({ question }, index) => (
                <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="text-xs h-auto py-2 px-3 whitespace-normal text-left"
                    onClick={() => onSelect(question)}
                    disabled={disabled}
                >
                    {question}
                </Button>
            ))}
        </div>
    );
}

export { SUGGESTED_QUESTIONS };
