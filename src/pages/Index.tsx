import { Header } from '@/components/Header';
import { VoiceAssistant } from '@/components/VoiceAssistant';
import { Toaster } from '@/components/ui/toaster';

export default function Index() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main>
                <VoiceAssistant />
            </main>
            <Toaster />
        </div>
    );
}
