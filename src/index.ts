import 'dotenv/config';
import { initDB } from './database';
import { GeminiAIService } from './services/ai/gemini';
import { OpenAIService } from './services/ai/openai';
import inquirer from 'inquirer';

async function bootstrap() {
    try {
        await initDB();
        console.log('✅ Системы инициализированы\n');

        // 1. Выбор провайдера один раз при запуске
        const { provider } = await inquirer.prompt([
            {
                type: 'list',
                name: 'provider',
                message: 'Выберите AI сервис:',
                choices: ['Gemini', 'OpenAI'],
            },
        ]);

        const aiService = provider === 'Gemini' ? new GeminiAIService() : new OpenAIService();
        console.log(`\n--- Используется ${provider}. Введите 'exit' для выхода. ---\n`);

        // 2. Цикл диалога
        while (true) {
            const { question } = await inquirer.prompt([
                {
                    type: 'input',
                    name: 'question',
                    message: 'Вы:',
                },
            ]);

            if (question.toLowerCase() === 'exit' || !question) {
                console.log('Пока!');
                break;
            }

            process.stdout.write(`\n${provider} думает... `);

            try {
                // Добавляем await, так как генерация — это сетевой запрос
                const response = await aiService.generateResponse(question);

                // Очищаем строку "думает..." и выводим ответ
                process.stdout.clearLine(0);
                process.stdout.cursorTo(0);
                console.log(`${provider}: ${response}\n`);

            } catch (error) {
                console.error(error);
                console.error(`\n❌ Ошибка сервиса: ${error.message}\n`);
            }
        }
    } catch (err) {
        console.error('Критическая ошибка инициализации:', err);
    }
}

bootstrap();