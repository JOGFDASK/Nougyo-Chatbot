const { Client } = require('@line/bot-sdk');
const axios = require('axios');

const config = {
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN,
  channelSecret: process.env.LINE_CHANNEL_SECRET
};

const client = new Client(config);

async function replyMessage(replyToken, text) {
  const message = {
    type: 'text',
    text: text
  };
  
  return await client.replyMessage(replyToken, message);
}

async function broadcastMessage(text) {
  const message = {
    type: 'text',
    text: text
  };
  
  return await client.broadcast(message);
}

async function getImageContent(messageId) {
  const response = await axios.get(`https://api-data.line.me/v2/bot/message/${messageId}/content`, {
    headers: {
      'Authorization': `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`
    },
    responseType: 'arraybuffer'
  });
  
  return Buffer.from(response.data);
}

module.exports = {
  replyMessage,
  broadcastMessage,
  getImageContent
};