import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

const API_URL = "https://api.langflow.astra.datastax.com/lf/76951f15-f5e8-4083-9fe8-b10a5a7e805a/api/v1/run/49656a8c-2178-4158-be20-7974351caf14?stream=false"
const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN;

export async function POST(req: NextRequest) {
    const message = await req.json();
    console.log(message)
    try {
        const response = await axios.post(
            API_URL,
            {
                "input_value": `${message.message || "What is the document is about?"}`,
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