import { AIService } from './types';
import OpenAI from "openai";

export class OpenAIService implements AIService {

    _ai: OpenAI;

    constructor() {
        this._ai = new OpenAI();
    }

    async generateResponse(prompt: string): Promise<string> {
        return this._ai.responses.create({
            model: "gpt-5-nano",
            input: prompt
        }).then(response => response.output_text)
    }

    generateStream(prompt: string): AsyncGenerator<string> {
        return undefined;
    }
}