const API_URL = 'https://api-integrations.appmedo.com/app-89lwt16m2gw1/api-rLob8RdzAOl9/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse';
const APP_ID = 'app-89lwt16m2gw1';

interface Message {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

export async function* streamAIResponse(messages: Message[]): AsyncGenerator<string> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-App-Id': APP_ID,
    },
    body: JSON.stringify({
      contents: messages,
    }),
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('Response body is not readable');
  }

  const decoder = new TextDecoder();
  let buffer = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') continue;

          try {
            const parsed = JSON.parse(data);
            const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              yield text;
            }
          } catch (e) {
            console.error('Error parsing SSE data:', e);
          }
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}

export async function generateAIResponse(messages: Message[]): Promise<string> {
  let fullResponse = '';
  for await (const chunk of streamAIResponse(messages)) {
    fullResponse += chunk;
  }
  return fullResponse;
}

export async function generateCodeSnippet(prompt: string, language: string): Promise<string> {
  const messages: Message[] = [
    {
      role: 'user',
      parts: [
        {
          text: `Generate a ${language} code snippet for: ${prompt}. Provide the code with detailed explanations.`,
        },
      ],
    },
  ];

  return generateAIResponse(messages);
}

export async function generateQuizQuestion(): Promise<{
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}> {
  const messages: Message[] = [
    {
      role: 'user',
      parts: [
        {
          text: 'Generate a multiple-choice programming question suitable for college students. Include 4 options, indicate the correct answer (0-3), and provide an explanation. Format the response as JSON with fields: question, options (array), correctAnswer (number 0-3), explanation.',
        },
      ],
    },
  ];

  const response = await generateAIResponse(messages);

  try {
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        question: parsed.question || '',
        options: parsed.options || [],
        correctAnswer: parsed.correctAnswer || 0,
        explanation: parsed.explanation || '',
      };
    }
  } catch (e) {
    console.error('Error parsing quiz question:', e);
  }

  return {
    question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n^2)', 'O(1)'],
    correctAnswer: 1,
    explanation: 'Binary search has O(log n) time complexity because it divides the search space in half with each iteration.',
  };
}
