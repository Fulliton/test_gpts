export interface AIService {
    generateResponse(prompt: string): Promise<string>;

    generateStream(prompt: string): AsyncGenerator<string>;
}