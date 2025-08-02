const weatherService = require('../services/weatherService');
const sheetsService = require('../services/sheetsService');
const llmService = require('../services/llmService');
const lineService = require('../services/lineService');

async function sendMorningWeatherAndTasks() {
  try {
    const weather = await weatherService.getTodayWeather();
    const message = await llmService.generateWeatherTaskSuggestion(weather);
    
    await lineService.broadcastMessage(message);
  } catch (error) {
    console.error('Error sending morning weather message:', error);
  }
}

async function sendEveningReportAndTomorrowTodos() {
  try {
    const todayLogs = await sheetsService.getTodayLogs();
    const summary = await llmService.generateDailySummaryAndTomorrow(todayLogs);
    
    await lineService.broadcastMessage(summary);
  } catch (error) {
    console.error('Error sending evening report:', error);
  }
}

module.exports = {
  sendMorningWeatherAndTasks,
  sendEveningReportAndTomorrowTodos
};