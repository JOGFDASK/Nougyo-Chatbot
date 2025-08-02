const llmService = require('../services/llmService');
const lineService = require('../services/lineService');

async function handleTextMessage(event) {
  try {
    const userMessage = event.message.text;
    const response = await llmService.generateResponse(userMessage);
    
    await lineService.replyMessage(event.replyToken, response);
  } catch (error) {
    console.error('Error handling text message:', error);
    await lineService.replyMessage(event.replyToken, 'すみません、エラーが発生しました。');
  }
}

module.exports = {
  handleTextMessage
};