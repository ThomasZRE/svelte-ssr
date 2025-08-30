import * as db from '$lib/server/database.js';
import { OPENAI_KEY } from '$env/static/private';
import { browser } from '$app/environment';
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: OPENAI_KEY,
});


export function load({ cookies }) {
    let id = cookies.get('userid');

    if (!id) {
        id = crypto.randomUUID();
        cookies.set('userid', id, { path: '/'});
    }

    return {
        chatHistory: db.getChatHistory(id)
    };
}

export const actions = {
    create: async ({ cookies, request }) => {
        const data = await request.formData();
        const prompt = data.get('prompt');

        const apiCall = await client.responses.create({
            model: 'gpt-3.5-turbo',
            input: prompt
        });

        console.log(apiCall);

        const response = apiCall.output_text;

        db.createChat(cookies.get('userid'), prompt, response)

        return { success: true, response };
    }
}