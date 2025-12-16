let inMemoryStore: string[] = [];

export function ingestText(text: string): void {
  const sentences = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  inMemoryStore = [...inMemoryStore, ...sentences];
}

export function askQuestion(question: string): string {
  if (inMemoryStore.length === 0) {
    return 'RAG not initialized';
  }

  const questionLower = question.toLowerCase();
  const questionWords = questionLower.split(/\s+/).filter((w) => w.length > 2);

  const scoredSentences = inMemoryStore.map((sentence) => {
    const sentenceLower = sentence.toLowerCase();
    let score = 0;

    questionWords.forEach((word) => {
      if (sentenceLower.includes(word)) {
        score++;
      }
    });

    return { sentence, score };
  });

  const relevantSentences = scoredSentences
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.sentence);

  if (relevantSentences.length === 0) {
    return 'No relevant information found in the ingested text.';
  }

  return relevantSentences.join(' ');
}