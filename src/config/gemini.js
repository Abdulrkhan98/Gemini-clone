// === Your Gemini API Key directly in code ===
const apiKey = 'AIzaSyA2pIp7uSLaHHN6XZilEPdYVz5piz6Fsk0';
const model = 'gemini-2.5-flash-image-preview';
const api = 'streamGenerateContent';
const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:${api}?key=${apiKey}`;

const driveFolderName = 'GeminiImages';
const filePrefix = 'image';

/**
 * Dynamic input run function
 * Opens a prompt dialog to take user input
 */
function runWithPrompt() {
  const ui = SpreadsheetApp.getUi(); // UI service works in Sheets, Docs, etc.
  const response = ui.prompt('Enter your prompt for Gemini image generation:');

  if (response.getSelectedButton() == ui.Button.OK) {
    const promptText = response.getResponseText();
    if (promptText) {
      main(promptText);
    } else {
      ui.alert('No prompt entered!');
    }
  } else {
    ui.alert('Cancelled.');
  }
}

/**
 * Main Gemini API call
 */
function main(prompt) {
  const payload = {
    contents: [
      { role: 'user', parts: [{ text: prompt }] }
    ],
    generationConfig: { responseModalities: ['IMAGE','TEXT'] }
  };

  const options = {
    method: 'POST',
    contentType: 'application/json',
    muteHttpExceptions: true,
    payload: JSON.stringify(payload)
  };

  try {
    const response = UrlFetchApp.fetch(url, options);
    const chunks = JSON.parse(response.getContentText());

    let fileIndex = 0;
    for (const chunk of chunks) {
      const part = chunk?.candidates?.[0]?.content?.parts?.[0];
      if (!part) continue;

      if (part.inlineData) {
        const fileName = `${filePrefix}-${fileIndex++}`;
        const { mimeType, data } = part.inlineData;
        const file = saveToDrive(fileName, mimeType, data);
        console.log(`Saved File URL: ${file.getUrl()}`);
      } else if (part.text) {
        console.log(`Text Response: ${part.text}`);
      }
    }
  } catch (err) {
    console.error("Error fetching from Gemini API:", err);
  }
}

/**
 * Save base64 image/text to Drive
 */
function saveToDrive(fileName, mimeType, data) {
  if (!data || !fileName) throw new Error('Missing file data or name');
  const bytes = Utilities.base64Decode(data);
  const blob = Utilities.newBlob(bytes, mimeType, fileName);
  const folder = getOrCreateFolder(driveFolderName);
  return folder.createFile(blob);
}

/**
 * Get or create a Drive folder
 */
function getOrCreateFolder(folderName) {
  const folders = DriveApp.getFoldersByName(folderName);
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);
}
