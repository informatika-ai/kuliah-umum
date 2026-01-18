// /netlify/functions/validate.js
import fetch from "node-fetch";

export async function handler(event, context) {
    try {
        const { prompt } = JSON.parse(event.body);

        if (!process.env.OPENAI_API_KEY) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: "OPENAI_API_KEY belum diset di Netlify" })
            };
        }

        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "gpt-4",
                messages: [{ role: "user", content: prompt }],
                temperature: 0
            })
        });

        const text = await response.text();  // ambil text dulu
        let data;
        try {
            data = JSON.parse(text);           // parse JSON
        } catch (e) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: "Failed to parse OpenAI response", raw: text })
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify(data)
        };

    } catch(err) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: err.message })
        };
    }
}
