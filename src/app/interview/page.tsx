
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Rocket, MessageSquare, ChevronRight, Loader2, Sparkles, Trophy, AlertCircle, RefreshCcw } from "lucide-react";
import { aiMockInterviewer, type AiMockInterviewerOutput } from "@/ai/flows/ai-mock-interviewer-flow";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

export default function MockInterview() {
  const [role, setRole] = useState("Frontend Developer");
  const [difficulty, setDifficulty] = useState("Medium");
  const [type, setType] = useState("Technical");
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [evaluation, setEvaluation] = useState<any>(null);
  const { toast } = useToast();

  const startInterview = async () => {
    setLoading(true);
    try {
      const response = await aiMockInterviewer({
        resumeText: "Sample resume text for AI context",
        role,
        difficulty: difficulty as any,
        interviewType: type as any,
      });
      if (response.questions) {
        setQuestions(response.questions);
        setInterviewStarted(true);
      }
    } catch (error) {
      toast({ title: "Failed to start interview", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) return;
    setLoading(true);
    try {
      const response = await aiMockInterviewer({
        resumeText: "Sample resume",
        role,
        difficulty: difficulty as any,
        interviewType: type as any,
        currentQuestion: questions[currentQuestionIndex],
        studentAnswer: answer,
      });
      if (response.evaluation) {
        setEvaluation(response.evaluation);
      }
    } catch (error) {
      toast({ title: "Evaluation failed", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setAnswer("");
      setEvaluation(null);
    } else {
      toast({ title: "Interview complete!" });
      setInterviewStarted(false);
      setEvaluation(null);
      setCurrentQuestionIndex(0);
      setQuestions([]);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="container py-10 max-w-4xl">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold font-headline">AI Mock Interviewer</h1>
            <p className="text-muted-foreground">Practice real interview scenarios with instant feedback.</p>
          </div>

          {!interviewStarted ? (
            <Card className="border-primary/20 glass max-w-xl mx-auto">
              <CardHeader>
                <CardTitle>Interview Setup</CardTitle>
                <CardDescription>Configure your practice session</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Target Role</Label>
                    <Select value={role} onValueChange={setRole}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Frontend Developer">Frontend Developer</SelectItem>
                        <SelectItem value="Backend Developer">Backend Developer</SelectItem>
                        <SelectItem value="Full Stack Developer">Full Stack Developer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Difficulty</Label>
                    <Select value={difficulty} onValueChange={setDifficulty}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Easy">Easy</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Interview Type</Label>
                  <Select value={type} onValueChange={setType}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Technical">Technical</SelectItem>
                      <SelectItem value="Behavioral">Behavioral</SelectItem>
                      <SelectItem value="Mixed">Mixed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full rounded-full h-12 text-lg font-bold" onClick={startInterview} disabled={loading}>
                  {loading ? <Loader2 className="animate-spin" /> : <><Rocket className="mr-2 h-5 w-5" /> Start Interview</>}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-primary">Question {currentQuestionIndex + 1} of {questions.length}</h3>
                  <Progress value={((currentQuestionIndex + 1) / questions.length) * 100} className="w-32 h-1.5" />
                </div>
                <Button variant="outline" size="sm" onClick={() => setInterviewStarted(false)}>
                  <RefreshCcw className="w-4 h-4 mr-2" /> Reset
                </Button>
              </div>

              <Card className="border-primary/30">
                <CardHeader>
                  <CardTitle className="text-xl leading-relaxed">{questions[currentQuestionIndex]}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Textarea 
                    placeholder="Type your answer here..." 
                    className="min-h-[200px] text-lg bg-muted/50"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    disabled={!!evaluation || loading}
                  />
                  {!evaluation && (
                    <Button 
                      className="w-full h-12 font-bold" 
                      onClick={submitAnswer} 
                      disabled={loading || !answer}
                    >
                      {loading ? <Loader2 className="animate-spin mr-2" /> : <><MessageSquare className="mr-2 w-5 h-5" /> Submit Answer</>}
                    </Button>
                  )}
                </CardContent>
              </Card>

              {evaluation && (
                <div className="space-y-6 animate-in slide-in-from-bottom-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="border-green-500/20 bg-green-500/5">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0">
                        <CardTitle className="text-lg">AI Feedback</CardTitle>
                        <Trophy className="w-5 h-5 text-green-500" />
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Answer Score</span>
                          <span className="text-2xl font-bold text-green-500">{evaluation.interviewScore}%</span>
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs font-bold uppercase text-muted-foreground">Strengths</p>
                          <p className="text-sm">{evaluation.strengthAnalysis}</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs font-bold uppercase text-muted-foreground">Weaknesses</p>
                          <p className="text-sm">{evaluation.weaknessAnalysis}</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-yellow-500/20 bg-yellow-500/5">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0">
                        <CardTitle className="text-lg">Improvement Areas</CardTitle>
                        <AlertCircle className="w-5 h-5 text-yellow-500" />
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <ul className="space-y-2">
                          {evaluation.improvementSuggestions.map((s: string, i: number) => (
                            <li key={i} className="text-sm flex items-start gap-2">
                              <ChevronRight className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>

                  <Button className="w-full h-14 rounded-full text-xl font-bold group" onClick={nextQuestion}>
                    {currentQuestionIndex === questions.length - 1 ? "Finish Interview" : "Next Question"}
                    <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
