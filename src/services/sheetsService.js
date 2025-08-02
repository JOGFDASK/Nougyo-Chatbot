const { google } = require('googleapis');
const path = require('path');

let sheets;

async function initializeSheets() {
  try {
    const credentials = require(process.env.GOOGLE_SHEETS_CREDENTIALS);
    
    const auth = new google.auth.GoogleAuth({
      credentials: credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets']
    });
    
    const authClient = await auth.getClient();
    sheets = google.sheets({ version: 'v4', auth: authClient });
  } catch (error) {
    console.error('Error initializing Google Sheets:', error);
    throw error;
  }
}

async function getTodayLogs() {
  try {
    if (!sheets) await initializeSheets();
    
    const today = new Date().toISOString().split('T')[0];
    
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: 'A:D'
    });
    
    const rows = response.data.values || [];
    const todayLogs = rows.filter(row => row[0] && row[0].includes(today));
    
    return todayLogs.map(row => ({
      date: row[0],
      task: row[1],
      details: row[2],
      notes: row[3]
    }));
  } catch (error) {
    console.error('Error fetching today logs:', error);
    return [];
  }
}

async function addLog(task, details, notes = '') {
  try {
    if (!sheets) await initializeSheets();
    
    const timestamp = new Date().toISOString();
    
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: 'A:D',
      valueInputOption: 'RAW',
      resource: {
        values: [[timestamp, task, details, notes]]
      }
    });
  } catch (error) {
    console.error('Error adding log:', error);
    throw error;
  }
}

module.exports = {
  getTodayLogs,
  addLog
};