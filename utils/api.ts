import axios from 'axios';

const URL =process.env.NEXT_PUBLIC_URL
export async function sendMessage(message: string) {
  try {
    const response = await axios.post(
      `${URL}/api/`,
   { message: message}
    );
    console.log(response.data.outputs[0].outputs[0].artifacts.message);
    return {"output":response.data.outputs[0].outputs[0].artifacts.message};
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
}



