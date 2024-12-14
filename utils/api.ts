import axios from 'axios';

const API_URL = 'https://api.langflow.astra.datastax.com/lf/687b3f98-3fee-4782-a23a-42e43e13e8bb/api/v1/run/463fbfc5-8a35-4351-9cf6-4ec85f755309';
const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN;

export async function sendMessage(message: string) {
  try {
    const response = await axios.post(
      API_URL,
      {
        input_value: message,
        output_type: 'chat',
        input_type: 'chat',
        tweaks: {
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
          'Authorization': `Bearer ${API_TOKEN}`
        }
      }
    );
    console.log(response.data)
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
}



