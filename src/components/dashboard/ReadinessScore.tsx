
"use client";

import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, Trophy, Target, Zap } from "lucide-react";

interface ReadinessScoreProps {
  score: number;
}

export function ReadinessScore({ score }: ReadinessScoreProps) {
  const getStatus = (s: number) => {
    if (s >= 80) return { label: "Placement Ready", color: "text-green-500", bg: "bg-green-500/10" };
    if (s >= 50) return { label: "Getting There", color: "text-yellow-500", bg: "bg-yellow-500/10" };
    return { label: "Needs Improvement", color: "text-red-500", bg: "bg-red-500/10" };
  };

  const status = getStatus(score);

  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-1 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16" />
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          Readiness Index
        </CardTitle>
        <CardDescription>Your weighted preparation status</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <span className="text-5xl font-extrabold font-headline">{score}%</span>
            <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${status.bg} ${status.color}`}>
              {status.label}
            </div>
          </div>
          <Trophy className="w-12 h-12 text-primary opacity-20" />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Progress to Target</span>
            <span>{score}/100</span>
          </div>
          <Progress value={score} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-muted-foreground">
              <Zap className="w-3 h-3 text-yellow-500" />
              Aptitude
            </div>
            <div className="font-bold">72%</div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-muted-foreground">
              <Target className="w-3 h-3 text-accent" />
              Technical
            </div>
            <div className="font-bold">85%</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
