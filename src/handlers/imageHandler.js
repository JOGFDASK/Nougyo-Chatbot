const llmService = require('../services/llmService');
const lineService = require('../services/lineService');

async function handleImageMessage(event) {
  try {
    const messageId = event.message.id;
    const imageBuffer = await lineService.getImageContent(messageId);
    
    const diagnosis = await llmService.analyzeImage(imageBuffer);
    
    await lineService.replyMessage(event.replyToken, diagnosis);
  } catch (error) {
    console.error('Error handling image message:', error);
    await lineService.replyMessage(event.replyToken, '画像の解析でエラーが発生しました。');
  }
}

module.exports = {
  handleImageMessage
};