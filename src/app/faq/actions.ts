'use server';

import { faqChatbot, type FaqChatbotInput } from '@/ai/flows/faq-chatbot';

export async function getFaqAnswer(input: FaqChatbotInput): Promise<{ answer: string | null; error: string | null; }> {
  try {
    const response = await faqChatbot(input);
    if (!response || !response.answer) {
      throw new Error("No answer received from AI.");
    }
    return { answer: response.answer, error: null };
  } catch (e) {
    console.error("Error calling faqChatbot flow:", e);
    return { answer: null, error: 'Maaf, terjadi kesalahan saat memproses pertanyaan Anda. Silakan coba lagi nanti.' };
  }
}
