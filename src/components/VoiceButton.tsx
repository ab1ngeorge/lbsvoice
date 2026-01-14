import { Mic, MicOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface VoiceButtonProps {
    isListening: boolean;
    isProcessing: boolean;
    onClick: () => void;
    disabled?: boolean;
}

export function VoiceButton({ isListening, isProcessing, onClick, disabled }: VoiceButtonProps) {
    return (
        <div className="relative flex items-center justify-center">
            {/* Outer pulse ring when listening */}
            {isListening && (
                <div className="absolute inset-0 animate-pulse-ring rounded-full bg-primary/30" />
            )}

            <Button
                onClick={onClick}
                disabled={disabled || isProcessing}
                size="icon"
                className={cn(
                    "relative h-16 w-16 rounded-full transition-all duration-300",
                    isListening && "bg-destructive hover:bg-destructive/90 voice-button-active",
                    !isListening && "bg-primary hover:bg-primary/90"
                )}
            >
                {isProcessing ? (
                    <Loader2 className="h-7 w-7 animate-spin text-primary-foreground" />
                ) : isListening ? (
                    <MicOff className="h-7 w-7 text-destructive-foreground" />
                ) : (
                    <Mic className="h-7 w-7 text-primary-foreground" />
                )}
            </Button>

            {/* Label */}
            <span className={cn(
                "absolute -bottom-6 text-xs font-medium transition-colors",
                isListening ? "text-destructive" : "text-muted-foreground"
            )}>
                {isProcessing ? "Processing..." : isListening ? "Listening..." : "Tap to speak"}
            </span>
        </div>
    );
}
