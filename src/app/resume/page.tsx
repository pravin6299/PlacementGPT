
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileUp, FileText, CheckCircle2, AlertCircle, Loader2, Sparkles, Target } from "lucide-react";
import { aiResumeAuditor, type ResumeAuditorOutput } from "@/ai/flows/ai-resume-auditor-flow";
import { useToast } from "@/hooks/use-toast";

export default function ResumeAuditor() {
  const [targetRole, setTargetRole] = useState("Frontend Developer");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResumeAuditorOutput | null>(null);
  const { toast } = useToast();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) setFile(selected);
  };

  const handleAudit = async () => {
    if (!file) {
      toast({ title: "Please upload a resume first", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result as string;
        const response = await aiResumeAuditor({
          resumeDataUri: base64,
          targetJobRole: targetRole,
        });
        setResult(response);
        setLoading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setLoading(false);
      toast({ title: "Analysis failed", description: "Try again later", variant: "destructive" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="container py-10">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold font-headline">AI Resume Auditor</h1>
            <p className="text-muted-foreground">Optimize your resume for Applicant Tracking Systems (ATS).</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="md:col-span-1 border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-lg">Audit Settings</CardTitle>
                <CardDescription>Tailor the analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Target Job Role</Label>
                  <Input 
                    placeholder="e.g. Software Engineer" 
                    value={targetRole} 
                    onChange={(e) => setTargetRole(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Resume (PDF)</Label>
                  <div 
                    className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={() => document.getElementById('file-upload')?.click()}
                  >
                    <FileUp className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">
                      {file ? file.name : "Click to upload your resume"}
                    </p>
                    <input id="file-upload" type="file" className="hidden" accept=".pdf" onChange={handleFileUpload} />
                  </div>
                </div>
                <Button 
                  className="w-full rounded-full" 
                  onClick={handleAudit} 
                  disabled={loading || !file}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Run AI Audit
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <div className="md:col-span-2 space-y-6">
              {!result && !loading && (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-20 border border-dashed rounded-3xl">
                  <div className="p-4 rounded-full bg-muted">
                    <Target className="w-12 h-12 text-muted-foreground opacity-20" />
                  </div>
                  <div className="max-w-sm">
                    <h3 className="text-xl font-bold">Waiting for Audit</h3>
                    <p className="text-muted-foreground">Upload your resume and specify a role to get your ATS compatibility score.</p>
                  </div>
                </div>
              )}

              {loading && (
                <div className="flex flex-col items-center justify-center h-full py-20 animate-pulse">
                  <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                  <p className="font-headline font-bold">Scanning Resume...</p>
                  <p className="text-muted-foreground text-sm">Matching keywords with {targetRole} standards.</p>
                </div>
              )}

              {result && (
                <div className="space-y-6">
                  <Card className="overflow-hidden border-primary/30">
                    <div className="bg-primary/10 p-6 flex items-center justify-between border-b border-primary/20">
                      <div className="space-y-1">
                        <CardTitle className="text-2xl">ATS Compatibility Score</CardTitle>
                        <CardDescription>Based on {targetRole} standards</CardDescription>
                      </div>
                      <div className="text-5xl font-extrabold font-headline text-primary">{result.atsScore}%</div>
                    </div>
                  </Card>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                          Keyword Suggestions
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {result.keywordSuggestions.map((k, i) => (
                            <li key={i} className="text-sm flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                              {k}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <AlertCircle className="w-5 h-5 text-yellow-500" />
                          Content Improvements
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {result.contentImprovements.map((c, i) => (
                            <li key={i} className="text-sm flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
