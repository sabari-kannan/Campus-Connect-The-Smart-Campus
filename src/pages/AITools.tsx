import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { streamAIResponse, generateCodeSnippet, generateQuizQuestion } from '@/services/ai';
import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import { toast } from 'sonner';
import { MessageSquare, Code, Brain, Send, Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Streamdown } from 'streamdown';

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export default function AITools() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('chat');

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  const [codePrompt, setCodePrompt] = useState('');
  const [codeLanguage, setCodeLanguage] = useState('javascript');
  const [codeResult, setCodeResult] = useState('');
  const [isCodeLoading, setIsCodeLoading] = useState(false);

  const [quizQuestion, setQuizQuestion] = useState<any>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [isQuizLoading, setIsQuizLoading] = useState(false);

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMessage = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsChatLoading(true);

    try {
      const context = user
        ? `User context: Name: ${user.name}, Role: ${user.role}, Course: ${user.course || 'N/A'}, Year: ${user.year || 'N/A'}.`
        : '';

      const messages = [
        ...chatMessages.map((msg) => ({
          role: msg.role,
          parts: [{ text: msg.content }],
        })),
        {
          role: 'user' as const,
          parts: [{ text: `${context} ${userMessage}` }],
        },
      ];

      let fullResponse = '';
      for await (const chunk of streamAIResponse(messages)) {
        fullResponse += chunk;
        setChatMessages((prev) => {
          const newMessages = [...prev];
          if (newMessages[newMessages.length - 1]?.role === 'model') {
            newMessages[newMessages.length - 1].content = fullResponse;
          } else {
            newMessages.push({ role: 'model', content: fullResponse });
          }
          return newMessages;
        });
      }
    } catch (error) {
      toast.error('Failed to get AI response');
      console.error(error);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleCodeGenerate = async () => {
    if (!codePrompt.trim() || isCodeLoading) return;

    setIsCodeLoading(true);
    setCodeResult('');

    try {
      const result = await generateCodeSnippet(codePrompt, codeLanguage);
      setCodeResult(result);
    } catch (error) {
      toast.error('Failed to generate code');
      console.error(error);
    } finally {
      setIsCodeLoading(false);
    }
  };

  const handleGenerateQuiz = async () => {
    setIsQuizLoading(true);
    setSelectedAnswer(null);
    setShowQuizResult(false);

    try {
      const question = await generateQuizQuestion();
      setQuizQuestion(question);

      if (user) {
        const quizData = {
          id: `quiz_${Date.now()}`,
          question: question.question,
          options: question.options,
          correctAnswer: question.correctAnswer,
          explanation: question.explanation,
          date: new Date().toISOString().split('T')[0],
          collegeId: user.collegeId,
          createdAt: new Date().toISOString(),
        };
        storageService.addQuizQuestion(quizData);
      }
    } catch (error) {
      toast.error('Failed to generate quiz question');
      console.error(error);
    } finally {
      setIsQuizLoading(false);
    }
  };

  const handleQuizSubmit = () => {
    if (selectedAnswer === null) {
      toast.error('Please select an answer');
      return;
    }

    setShowQuizResult(true);

    if (user && quizQuestion) {
      const attempt = {
        id: `attempt_${Date.now()}`,
        questionId: `quiz_${Date.now()}`,
        studentId: user.id,
        selectedAnswer,
        isCorrect: selectedAnswer === quizQuestion.correctAnswer,
        attemptedAt: new Date().toISOString(),
      };
      storageService.addQuizAttempt(attempt);
    }

    if (selectedAnswer === quizQuestion?.correctAnswer) {
      toast.success('Correct answer!');
    } else {
      toast.error('Incorrect answer. Check the explanation below.');
    }
  };

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">AI-Powered Academic Tools</h1>
        <p className="text-muted-foreground mt-2">
          Enhance your learning with AI assistance
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="chat">
            <MessageSquare className="w-4 h-4 mr-2" />
            AI Chat
          </TabsTrigger>
          <TabsTrigger value="code">
            <Code className="w-4 h-4 mr-2" />
            Code Generator
          </TabsTrigger>
          <TabsTrigger value="quiz">
            <Brain className="w-4 h-4 mr-2" />
            Daily Quiz
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Chat Assistant</CardTitle>
              <CardDescription>
                Ask questions and get context-aware responses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] w-full border rounded-lg p-4 mb-4">
                {chatMessages.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    Start a conversation by typing a message below
                  </div>
                ) : (
                  <div className="space-y-4">
                    {chatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-4 ${
                            msg.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          }`}
                        >
                          {msg.role === 'model' ? (
                            <Streamdown>{msg.content}</Streamdown>
                          ) : (
                            <p>{msg.content}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>

              <form onSubmit={handleChatSubmit} className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={isChatLoading}
                />
                <Button type="submit" disabled={isChatLoading}>
                  {isChatLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="code" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Code Snippet Generator</CardTitle>
              <CardDescription>
                Generate code with explanations in multiple languages
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="language">Programming Language</Label>
                <Select value={codeLanguage} onValueChange={setCodeLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="javascript">JavaScript</SelectItem>
                    <SelectItem value="python">Python</SelectItem>
                    <SelectItem value="java">Java</SelectItem>
                    <SelectItem value="cpp">C++</SelectItem>
                    <SelectItem value="csharp">C#</SelectItem>
                    <SelectItem value="go">Go</SelectItem>
                    <SelectItem value="rust">Rust</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="prompt">What do you want to code?</Label>
                <Textarea
                  id="prompt"
                  placeholder="E.g., Create a function to sort an array using bubble sort"
                  value={codePrompt}
                  onChange={(e) => setCodePrompt(e.target.value)}
                  rows={3}
                />
              </div>

              <Button onClick={handleCodeGenerate} disabled={isCodeLoading} className="w-full">
                {isCodeLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Code'
                )}
              </Button>

              {codeResult && (
                <div className="mt-4 border rounded-lg p-4 bg-muted">
                  <Streamdown>{codeResult}</Streamdown>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quiz" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Daily Programming Quiz</CardTitle>
              <CardDescription>
                Test your knowledge with AI-generated questions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!quizQuestion ? (
                <div className="text-center py-12">
                  <Brain className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-4">
                    Generate a new quiz question to test your knowledge
                  </p>
                  <Button onClick={handleGenerateQuiz} disabled={isQuizLoading}>
                    {isQuizLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      'Generate Quiz Question'
                    )}
                  </Button>
                </div>
              ) : (
                <>
                  <div>
                    <h3 className="font-semibold text-lg mb-4">{quizQuestion.question}</h3>
                    <RadioGroup
                      value={selectedAnswer?.toString()}
                      onValueChange={(value) => setSelectedAnswer(Number.parseInt(value))}
                      disabled={showQuizResult}
                    >
                      {quizQuestion.options.map((option: string, idx: number) => (
                        <div key={idx} className="flex items-center space-x-2 p-3 border rounded-lg">
                          <RadioGroupItem value={idx.toString()} id={`option-${idx}`} />
                          <Label htmlFor={`option-${idx}`} className="flex-1 cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  {!showQuizResult ? (
                    <Button onClick={handleQuizSubmit} className="w-full">
                      Submit Answer
                    </Button>
                  ) : (
                    <div className="space-y-4">
                      <div
                        className={`p-4 rounded-lg ${
                          selectedAnswer === quizQuestion.correctAnswer
                            ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800'
                            : 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'
                        } border`}
                      >
                        <p className="font-semibold mb-2">
                          {selectedAnswer === quizQuestion.correctAnswer
                            ? '✓ Correct!'
                            : '✗ Incorrect'}
                        </p>
                        <p className="text-sm">
                          <strong>Correct Answer:</strong> {quizQuestion.options[quizQuestion.correctAnswer]}
                        </p>
                      </div>

                      <div className="p-4 bg-muted rounded-lg">
                        <p className="font-semibold mb-2">Explanation:</p>
                        <p className="text-sm">{quizQuestion.explanation}</p>
                      </div>

                      <Button onClick={handleGenerateQuiz} className="w-full" variant="outline">
                        Generate New Question
                      </Button>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
