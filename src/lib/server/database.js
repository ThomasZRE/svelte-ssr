const db = new Map();

// get responses from gpt
export function getChatHistory(userId) {
    if (!db.get(userId)) {
        db.set(userId, [{
                id: crypto.randomUUID(),
                prompt: 'no prompt yet',
                response: 'no response yet'
            }]
        );
    }

    return db.get(userId);
}

// store response
export function createChat(userId, prompt, response) {
    const chatHistory = db.get(userId);

    chatHistory.push({
        id: crypto.randomUUID(),
        prompt,
        response
    });
}


