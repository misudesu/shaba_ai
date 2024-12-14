import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

const API_URL = 'https://api.langflow.astra.datastax.com/lf/687b3f98-3fee-4782-a23a-42e43e13e8bb/api/v1/run/463fbfc5-8a35-4351-9cf6-4ec85f755309';
const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN;

export async function POST(req: NextRequest) {
    const message = await req.json();
    console.log(message)
    try {
        const response = await axios.post(
            API_URL,
            {
                "input_value": `${message.message}`,
                "output_type": "chat",
                "input_type": "chat",
                "tweaks": {
                    "ChatInput-y0iwn": {},
                    "ChatOutput-l87SZ": {},
                    "ParseData-iET0p": {},
                    "OpenAIModel-F6er8": {},
                    "File-PzZ4Y": {},
                    "Prompt-UAaHD": {}
                }
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${API_TOKEN}`,
                }
            }
        );

        console.log('Raw response:', response.data);

        if (typeof response.data === 'string') {
            try {
                response.data = JSON.parse(response.data);
            } catch (e) {
                console.error('Invalid JSON response:', e);
                return NextResponse.json({ error: 'Invalid JSON response from API.' }, { status: 500 });
            }
        }

        return NextResponse.json(response.data);
    } catch (error) {
        console.error('Error sending message:', error);
        return NextResponse.json({ error: 'An error occurred while sending the message.' }, { status: 500 });
    }
}