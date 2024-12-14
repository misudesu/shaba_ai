import axios from 'axios';


export async function sendMessage(message: string) {
  try {
    const response = await axios.post(
      'http://localhost:3001/api/',
   { message: message}
    );
    console.log(response.data.outputs[0].outputs[0].artifacts.message);
    return {"output":response.data.outputs[0].outputs[0].artifacts.message};
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
}



