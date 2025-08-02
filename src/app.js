require('dotenv').config();
const express = require('express');
const { middleware } = require('@line/bot-sdk');
const cron = require('node-cron');

const { handleTextMessage } = require('./handlers/messageHandler');
const { handleImageMessage } = require('./handlers/imageHandler');
const { sendMorningWeatherAndTasks, sendEveningReportAndTomorrowTodos } = require('./handlers/scheduledHandler');

const app = express();
const PORT = process.env.PORT || 3000;

const config = {
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN,
  channelSecret: process.env.LINE_CHANNEL_SECRET
};

app.use('/webhook', middleware(config));

app.post('/webhook', async (req, res) => {
  try {
    const events = req.body.events;
    
    for (const event of events) {
      if (event.type === 'message') {
        if (event.message.type === 'text') {
          await handleTextMessage(event);
        } else if (event.message.type === 'image') {
          await handleImageMessage(event);
        }
      }
    }
    
    res.status(200).send('OK');
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).send('Internal Server Error');
  }
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

cron.schedule('0 6 * * *', async () => {
  console.log('Sending morning weather and tasks...');
  await sendMorningWeatherAndTasks();
});

cron.schedule('0 22 * * *', async () => {
  console.log('Sending evening report and tomorrow todos...');
  await sendEveningReportAndTomorrowTodos();
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log('農業チャットボットが起動しました！');
});