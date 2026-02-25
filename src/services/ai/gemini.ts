import { AIService } from './types';
import { GoogleGenAI } from "@google/genai";

export class GeminiAIService implements AIService {

    private _ai: GoogleGenAI;

    constructor() {
        this._ai = new GoogleGenAI({apiKey: process.env.GEMINI_KEY});
    }

    async generateResponse(prompt: string): Promise<string> {
        return this._ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
        }).then(response => response.text)
    }

    // Реализация стриминга
    async *generateStream(prompt: string): AsyncGenerator<string> {
        const result = await this._ai.models.generateContentStream({
            model: "gemini-3-flash-preview",
            contents: prompt,
        });



        // 2. Итерируем по чанкам через for await
        for await (const chunk of result) {
            console.log(chunk)
            yield chunk.text
        }
    }
}