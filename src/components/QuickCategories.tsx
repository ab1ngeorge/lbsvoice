import { Button } from '@/components/ui/button';
import {
    GraduationCap,
    BookOpen,
    Building2,
    Phone,
    DollarSign,
    Users,
    MapPin,
    Clock,
    Bus,
    PartyPopper
} from 'lucide-react';

interface QuickCategoriesProps {
    onSelect: (question: string) => void;
    disabled?: boolean;
}

const CATEGORIES = [
    {
        icon: GraduationCap,
        label: 'Courses',
        question: 'What courses are offered?',
        color: 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20'
    },
    {
        icon: DollarSign,
        label: 'Fees',
        question: 'fee structure',
        color: 'bg-green-500/10 text-green-500 hover:bg-green-500/20'
    },
    {
        icon: Building2,
        label: 'Hostel',
        question: 'hostel',
        color: 'bg-purple-500/10 text-purple-500 hover:bg-purple-500/20'
    },
    {
        icon: Users,
        label: 'Faculty',
        question: 'HOD',
        color: 'bg-orange-500/10 text-orange-500 hover:bg-orange-500/20'
    },
    {
        icon: BookOpen,
        label: 'Admission',
        question: 'admission',
        color: 'bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20'
    },
    {
        icon: Bus,
        label: 'Bus',
        question: 'bus',
        color: 'bg-cyan-500/10 text-cyan-500 hover:bg-cyan-500/20'
    },
    {
        icon: PartyPopper,
        label: 'Clubs',
        question: 'clubs',
        color: 'bg-pink-500/10 text-pink-500 hover:bg-pink-500/20'
    },
    {
        icon: Phone,
        label: 'Contact',
        question: 'contact',
        color: 'bg-red-500/10 text-red-500 hover:bg-red-500/20'
    },
    {
        icon: MapPin,
        label: 'Location',
        question: 'Where is the college?',
        color: 'bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20'
    },
    {
        icon: Clock,
        label: 'Timing',
        question: 'college timing',
        color: 'bg-teal-500/10 text-teal-500 hover:bg-teal-500/20'
    }
];

export function QuickCategories({ onSelect, disabled }: QuickCategoriesProps) {
    return (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {CATEGORIES.map((cat, index) => {
                const Icon = cat.icon;
                return (
                    <Button
                        key={index}
                        variant="ghost"
                        className={`flex-shrink-0 flex items-center gap-2 h-9 px-3 rounded-full border ${cat.color}`}
                        onClick={() => onSelect(cat.question)}
                        disabled={disabled}
                    >
                        <Icon className="h-4 w-4" />
                        <span className="text-xs font-medium whitespace-nowrap">{cat.label}</span>
                    </Button>
                );
            })}
        </div>
    );
}

export { CATEGORIES };
