const axios = require("axios");
const dotenv = require("dotenv");

dotenv.config();

const API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = process.env.MODEL_NAME;


async function getLLMResponse(prompt) {
  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: MODEL,
        messages: [
          { role: "user", content: prompt }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost", 
         "X-Title": "OpenRouter CLI App"
        }
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    return "Something went wrong.";
  }
}


async function runCLI() {
  const userPrompt = process.argv.slice(2).join(" ");

  if (!userPrompt) {
    console.log("Please provide a prompt.");
    console.log('Example: node main.js "Tell me a joke"');
    return;
  }

  const result = await getLLMResponse(userPrompt);
  console.log("\nResponse:\n");
  console.log(result);
}

runCLI();