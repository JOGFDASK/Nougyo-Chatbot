const OpenAI = require('openai');
const prompts = require('../utils/prompts');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function generateResponse(userMessage) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: prompts.AGRICULTURE_QA_PROMPT },
        { role: 'user', content: userMessage }
      ],
      max_tokens: 500,
      temperature: 0.7
    });
    
    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating response:', error);
    throw error;
  }
}

async function analyzeImage(imageBuffer) {
  try {
    const base64Image = imageBuffer.toString('base64');
    
    const response = await openai.chat.completions.create({
      model: 'gpt-4-vision-preview',
      messages: [
        {
          role: 'system',
          content: prompts.IMAGE_ANALYSIS_PROMPT
        },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      max_tokens: 500
    });
    
    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error analyzing image:', error);
    throw error;
  }
}

async function generateWeatherTaskSuggestion(weatherData) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: prompts.WEATHER_TASK_PROMPT },
        { role: 'user', content: JSON.stringify(weatherData) }
      ],
      max_tokens: 300,
      temperature: 0.7
    });
    
    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating weather task suggestion:', error);
    throw error;
  }
}

async function generateDailySummaryAndTomorrow(todayLogs) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: prompts.DAILY_SUMMARY_PROMPT },
        { role: 'user', content: JSON.stringify(todayLogs) }
      ],
      max_tokens: 400,
      temperature: 0.7
    });
    
    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating daily summary:', error);
    throw error;
  }
}

module.exports = {
  generateResponse,
  analyzeImage,
  generateWeatherTaskSuggestion,
  generateDailySummaryAndTomorrow
};