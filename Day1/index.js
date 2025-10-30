import dotenv from 'dotenv'
import { GoogleGenAI } from "@google/genai";

dotenv.config();

// reponse in console

const ai = new GoogleGenAI({});

async function main(){
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "How to work LLM ?",
    });

    console.log(response.text);
}

main();

