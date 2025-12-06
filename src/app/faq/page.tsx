import FaqChatbot from "@/components/faq-chatbot";
import { Bot } from "lucide-react";

export default function FaqPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12 flex-grow flex flex-col">
        <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center bg-primary text-primary-foreground p-3 rounded-full mb-4">
                <Bot className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                Asisten Virtual FAQ
            </h1>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                Punya pertanyaan? Tanyakan pada asisten virtual kami untuk mendapatkan jawaban cepat seputar layanan kelurahan.
            </p>
        </div>
        <FaqChatbot />
    </div>
  );
}
