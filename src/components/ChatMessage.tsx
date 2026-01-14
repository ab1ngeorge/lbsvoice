import { User, Bot, Copy, Check, MapPin, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ChatMessageProps {
    role: 'user' | 'assistant';
    content: string;
    timestamp?: Date;
    mapsUrl?: string;
}

export function ChatMessage({ role, content, timestamp, mapsUrl }: ChatMessageProps) {
    const [copied, setCopied] = useState(false);

    const isUser = role === 'user';

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <div className={cn(
            "flex gap-3 message-enter",
            isUser ? "flex-row-reverse" : "flex-row"
        )}>
            {/* Avatar */}
            <div className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                isUser ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"
            )}>
                {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            {/* Message bubble */}
            <div className={cn(
                "group relative max-w-[80%] rounded-2xl px-4 py-3",
                isUser
                    ? "bg-secondary text-secondary-foreground rounded-tr-sm"
                    : "bg-card text-card-foreground rounded-tl-sm shadow-sm border"
            )}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>

                {/* Maps button for location responses */}
                {mapsUrl && !isUser && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="mt-3 gap-2"
                        onClick={() => window.open(mapsUrl, '_blank')}
                    >
                        <MapPin className="h-4 w-4" />
                        Open in Google Maps
                        <ExternalLink className="h-3 w-3" />
                    </Button>
                )}

                {/* Copy button for assistant messages */}
                {!isUser && (
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute -right-10 top-0 h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
                        onClick={handleCopy}
                    >
                        {copied ? (
                            <Check className="h-4 w-4 text-green-500" />
                        ) : (
                            <Copy className="h-4 w-4" />
                        )}
                    </Button>
                )}

                {/* Timestamp */}
                {timestamp && (
                    <span className="mt-1 block text-[10px] text-muted-foreground opacity-70">
                        {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                )}
            </div>
        </div>
    );
}
