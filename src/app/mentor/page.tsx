"use client";

import { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, Send, Bot, User, Loader2, Info } from "lucide-react";
import { aiCareerMentorChat, type AiCareerMentorChatInput } from "@/ai/flows/ai-career-mentor-chat-flow";
import { cn } from "@/lib/utils";

export default function CareerMentor() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      const response = await aiCareerMentorChat({
        message: userMsg,
        history: messages as any[],
      });
      setMessages(response.history);
    } catch (error) {
      setMessages(prev => [...prev, { role: "model", content: "I'm sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      <Navbar />
      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full border-x border-border/50 bg-card/20 overflow-hidden">
        <div className="p-4 border-b border-border/50 flex items-center justify-between bg-card/40 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Bot className="text-white w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold font-headline">PlacementGPT Mentor</h2>
              <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-green-500">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Online
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon">
            <Info className="w-5 h-5 text-muted-foreground" />
          </Button>
        </div>

        <ScrollArea className="flex-1 p-4 md:p-6">
          <div className="space-y-6">
            {messages.length === 0 && (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8 text-muted-foreground opacity-50" />
                </div>
                <h3 className="text-2xl font-bold font-headline">Start a Conversation</h3>
                <p className="text-muted-foreground max-w-sm mx-auto">Ask about project selection, skill development, interview tips, or general career advice.</p>
                <div className="flex flex-wrap justify-center gap-2 pt-4">
                  {["How do I crack TCS?", "Best projects for Web Dev?", "Interview prep tips", "Missing skills"].map(q => (
                    <Button key={q} variant="outline" size="sm" onClick={() => setInput(q)} className="rounded-full">
                      {q}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={cn("flex gap-3", msg.role === "user" ? "flex-row-reverse" : "flex-row")}>
                <Avatar className="w-8 h-8 border border-border">
                  <AvatarFallback className={msg.role === "user" ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"}>
                    {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </AvatarFallback>
                </Avatar>
                <div className={cn(
                  "max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed",
                  msg.role === "user" 
                    ? "bg-primary text-primary-foreground rounded-tr-none" 
                    : "bg-muted border border-border rounded-tl-none"
                )}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <Avatar className="w-8 h-8 border border-border">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted border border-border rounded-2xl rounded-tl-none p-4">
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-border/50 bg-background">
          <form 
            className="flex gap-2" 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          >
            <Input 
              placeholder="Ask me anything about your placement..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="rounded-full bg-muted/50 border-border/50 h-12"
              disabled={loading}
            />
            <Button 
              type="submit" 
              size="icon" 
              className="rounded-full h-12 w-12 shrink-0 shadow-lg"
              disabled={!input.trim() || loading}
            >
              <Send className="w-5 h-5" />
            </Button>
          </form>
          <p className="text-[10px] text-center text-muted-foreground mt-2">ElevateHire AI may provide helpful advice, but always verify important placement details with your college.</p>
        </div>
      </main>
    </div>
  );
}
