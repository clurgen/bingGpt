// Les clés ne sont plus écrites dans le code : elles sont lues dans chrome.storage.local
// (clés chatGptApiKey et bingSearchApiKey, à enregistrer depuis la console de l'extension).
// Voir .env.example pour la liste des noms.
let chatGptApiKey = "";
let bingSearchApiKey = "";
const clesPretes = chrome.storage.local
  .get(["chatGptApiKey", "bingSearchApiKey"])
  .then((cles) => {
    chatGptApiKey = cles.chatGptApiKey || "";
    bingSearchApiKey = cles.bingSearchApiKey || "";
  });

async function search(query) {
  const response = await fetch(
    `https://api.bing.microsoft.com/v7.0/search?q=${encodeURIComponent(
      query
    )}&count=3`,
    {
      headers: {
        "Ocp-Apim-Subscription-Key": bingSearchApiKey,
      },
    }
  );

  const data = await response.json();
  console.log("Search API response:", data);
  if (data && data.webPages && data.webPages.value) {
    const results = data.webPages.value
      .map((result) => result.snippet)
      .join("\n");
    return results;
  }
  return "PROBLEMES";
}

async function chatGpt(prompt) {
  const response = await fetch(
    "https://api.openai.com/v1/engines/text-davinci-003/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${chatGptApiKey}`,
      },

      body: JSON.stringify({
        prompt: prompt,
        max_tokens: 500,
        n: 1,
        stop: null,
        temperature: 1,
      }),
    }
  );

  const data = await response.json();
  console.log("ChatGPT API response:", data);
  if (data && data.choices && data.choices.length > 0) {
    return data.choices[0].text.trim();
  }
  return "Il y a un soucis";
}

document.getElementById("sendMessage").onclick = async function () {
  await clesPretes;
  const inputMessage = document.getElementById("inputMessage").value;
  const responseElement = document.getElementById("response");

  responseElement.textContent = "Recherche d'informations...";
  const searchResults = await search(inputMessage);

  responseElement.textContent = "En attente de réponse de ChatGPT...";
  const prompt = `Question: ${inputMessage}\nRésultats de recherche:\n${searchResults}\nRéponse: `;
  const chatGptResponse = await chatGpt(prompt);

  responseElement.textContent = chatGptResponse;
};
