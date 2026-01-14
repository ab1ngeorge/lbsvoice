import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';

export type LanguageMode = 'auto' | 'en' | 'ml';

interface LanguageSelectorProps {
    selectedLanguage: LanguageMode;
    onLanguageChange: (lang: LanguageMode) => void;
    disabled?: boolean;
}

const LANGUAGE_OPTIONS: { value: LanguageMode; label: string; icon: string }[] = [
    { value: 'auto', label: 'Auto', icon: '🔄' },
    { value: 'en', label: 'EN', icon: '🇬🇧' },
    { value: 'ml', label: 'മല', icon: '🇮🇳' },
];

export function LanguageSelector({ selectedLanguage, onLanguageChange, disabled }: LanguageSelectorProps) {
    return (
        <div className="flex items-center gap-1 bg-muted/30 rounded-full p-0.5">
            <Globe className="h-3.5 w-3.5 text-muted-foreground ml-2" />
            {LANGUAGE_OPTIONS.map((option) => (
                <Button
                    key={option.value}
                    variant="ghost"
                    size="sm"
                    disabled={disabled}
                    onClick={() => onLanguageChange(option.value)}
                    className={cn(
                        "h-7 px-2 text-xs rounded-full transition-all",
                        selectedLanguage === option.value
                            ? "bg-primary text-primary-foreground hover:bg-primary/90"
                            : "hover:bg-muted"
                    )}
                >
                    <span className="mr-1">{option.icon}</span>
                    {option.label}
                </Button>
            ))}
        </div>
    );
}
