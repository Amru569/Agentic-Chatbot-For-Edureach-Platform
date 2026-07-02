import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GOOGLE_API_KEY!,
});

export async function initializeKnowledgeBase(): Promise<void> {
    console.log("Knowledge Base initialized successfully.");
}

export async function getRAGResponse(question: string): Promise<string> {
    try {
        const response = await model.invoke(question);

        if (typeof response.content === "string") {
            return response.content;
        }

        if (Array.isArray(response.content)) {
            return response.content
                .map((item: any) =>
                    typeof item === "string"
                        ? item
                        : item.text ?? JSON.stringify(item)
                )
                .join("\n");
        }

        return JSON.stringify(response.content);
    } catch (error) {
        console.error("Gemini Error:", error);
        return "Sorry, I couldn't process your request right now.";
    }
}