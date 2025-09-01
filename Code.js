function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  const prompt = body.prompt;

  const apiKey = PropertiesService.getScriptProperties().getProperty('API_KEY');
  const model = 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ role: 'user', parts: [{ text: prompt }]}]
  };

  const options = {
    method: 'POST',
    contentType: 'application/json',
    payload: JSON.stringify(payload)
  };

  const response = UrlFetchApp.fetch(url, options);
  const result = JSON.parse(response.getContentText());

  return ContentService.createTextOutput(
    JSON.stringify(result.candidates?.[0]?.content?.parts?.[0]?.text || "No response")
  ).setMimeType(ContentService.MimeType.JSON);
}
