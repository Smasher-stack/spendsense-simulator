import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Info, Trash2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/useAppStore';
import { streamChat, suggestedQuestions, ChatMessage as AIChatMessage } from '@/lib/chatbot';
import { ChatMessage } from '@/types';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function Assistant() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { chatHistory, addChatMessage, clearChatHistory } = useAppStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, streamingContent]);

  const handleSend = async (message: string) => {
    if (!message.trim() || isTyping) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message.trim(),
      timestamp: new Date(),
    };
    addChatMessage(userMessage);
    setInput('');
    setIsTyping(true);
    setStreamingContent('');

    // Build message history for context
    const messageHistory: AIChatMessage[] = chatHistory.map(msg => ({
      role: msg.role,
      content: msg.content,
    }));
    messageHistory.push({ role: 'user', content: message.trim() });

    let fullResponse = '';

    await streamChat({
      messages: messageHistory,
      onDelta: (chunk) => {
        fullResponse += chunk;
        setStreamingContent(fullResponse);
      },
      onDone: () => {
        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: fullResponse,
          timestamp: new Date(),
        };
        addChatMessage(assistantMessage);
        setStreamingContent('');
        setIsTyping(false);
      },
      onError: (error) => {
        toast({
          title: "Oops!",
          description: error,
          variant: "destructive",
        });
        setStreamingContent('');
        setIsTyping(false);
      },
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-border/50">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-display font-bold text-foreground">SpendSense AI</h1>
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          </div>
          <p className="text-xs text-muted-foreground">Powered by AI • Ask me anything about money</p>
        </div>
        <Button variant="ghost" size="icon" onClick={clearChatHistory}>
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Disclaimer */}
      <div className="mx-4 mt-2 p-3 bg-warning/10 border border-warning/30 rounded-xl">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-warning flex-shrink-0" />
          <p className="text-xs text-warning">
            For educational purposes only. Not professional financial advice.
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatHistory.length === 0 && !streamingContent ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">🤖</div>
            <h2 className="font-display font-semibold text-foreground mb-2">
              Hey! I'm your AI financial buddy
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Ask me anything about budgeting, saving, or investing!
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestedQuestions.slice(0, 4).map((question) => (
                <button
                  key={question}
                  onClick={() => handleSend(question)}
                  disabled={isTyping}
                  className="px-3 py-2 text-xs glass-card rounded-full hover:bg-card/90 transition-all disabled:opacity-50"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {chatHistory.map((message) => (
              <div
                key={message.id}
                className={cn(
                  'flex',
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                <div
                  className={cn(
                    'max-w-[85%] p-3 rounded-2xl animate-scale-in',
                    message.role === 'user'
                      ? 'gradient-primary text-primary-foreground rounded-br-md'
                      : 'glass-card text-foreground rounded-bl-md'
                  )}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {streamingContent && (
              <div className="flex justify-start">
                <div className="max-w-[85%] p-3 rounded-2xl glass-card text-foreground rounded-bl-md">
                  <p className="text-sm whitespace-pre-wrap">{streamingContent}</p>
                </div>
              </div>
            )}
            {isTyping && !streamingContent && (
              <div className="flex justify-start">
                <div className="glass-card p-3 rounded-2xl rounded-bl-md">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border/50">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about budgeting, saving, investing..."
            disabled={isTyping}
            className="flex-1 px-4 py-3 bg-secondary rounded-xl text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
          />
          <Button
            variant="gradient"
            size="icon"
            onClick={() => handleSend(input)}
            disabled={!input.trim() || isTyping}
            className="h-12 w-12"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
