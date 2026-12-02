# BingGPT — extension navigateur « recherche web + ChatGPT »

> Petite extension Chrome/Edge (Manifest V3) qui interroge l'API Bing Search, puis fournit les extraits trouvés à un modèle OpenAI pour répondre à la question.

![Manifest V3](https://img.shields.io/badge/Extension-Manifest_V3-4285F4?logo=googlechrome&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![OpenAI](https://img.shields.io/badge/OpenAI-API-412991?logo=openai&logoColor=white)

## Contexte

Expérimentation personnelle (juin 2023) : un des premiers essais de ce qu'on appelle aujourd'hui du **RAG** (générer une réponse à partir de résultats de recherche).

## Fonctionnement

1. L'utilisateur saisit une question dans le popup de l'extension.
2. L'extension appelle l'API **Bing Web Search v7** (3 premiers résultats).
3. Les extraits (snippets) sont insérés dans un prompt « Question / Résultats de recherche / Réponse ».
4. L'API de complétion OpenAI renvoie la réponse, affichée dans le popup.

## Stack technique

JavaScript natif, HTML, Manifest V3 (permissions `activeTab`, `scripting`, `storage`), API Bing Search, API OpenAI (`text-davinci-003`). Aucun build.

## Installation

1. Cloner le dépôt.
2. Enregistrer ses propres clés dans `chrome.storage.local` (`chatGptApiKey`, `bingSearchApiKey`, voir `.env.example`) — **ne jamais les commiter**.
3. Navigateur → `chrome://extensions` → mode développeur → « Charger l'extension non empaquetée » → dossier du projet.

> Le manifeste référence une icône `icon.png` absente du dépôt. [À COMPLÉTER]

## Captures d'écran

[À COMPLÉTER : capture du popup]

## Ce que ce projet m'a appris

- Le principe « récupérer puis générer » (retrieval-augmented generation) à très petite échelle.
- Les bases d'une extension de navigateur (manifeste, popup, permissions).
- Chaîner deux API asynchrones.

## Pistes d'amélioration

- **Sécurité (prioritaire)** : les clés d'API qui étaient écrites en dur dans `popup.js` ont été retirées du code (lecture dans `chrome.storage.local`) ; elles restent visibles dans l'historique Git et doivent être révoquées. Une page d'options pour les saisir reste à écrire.
- Modèle et endpoint OpenAI obsolètes ; l'API Bing Search publique a été arrêtée par Microsoft : remplacer par une autre source de recherche.
- Citer les sources dans la réponse, gérer les erreurs, ajouter une icône.
- Ce dépôt est un prototype : à **archiver** une fois les clés révoquées.
