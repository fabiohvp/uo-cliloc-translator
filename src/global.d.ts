export {};

declare global {
    interface ClilocEntry {
        id: number;
        text: string;
        originalText?: string;
    }

    interface AppConfig {
        sourceFile: string;
        targetLanguage: string;
        model: string;
    }
}
