"use client";

import { Navbar } from "@/components/layout/Navbar";
import { ReadinessScore } from "@/components/dashboard/ReadinessScore";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Rocket, Target, BookOpen, Code, Trophy, ChevronRight } from "lucide-react";
import Link from "next/link";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import { cn } from "@/lib/utils";

const performanceData = [
  { name: "Week 1", score: 45 },
  { name: "Week 2", score: 52 },
  { name: "Week 3", score: 48 },
  { name: "Week 4", score: 61 },
  { name: "Week 5", score: 68 },
  { name: "Week 6", score: 75 },
];

const chartConfig = {
  score: {
    label: "Readiness Score",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="container py-10 space-y-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Welcome back, Alex!</h1>
            <p className="text-muted-foreground">Here's your placement readiness overview for today.</p>
          </div>
          <Button className="rounded-full gap-2 shadow-lg shadow-primary/20" asChild>
            <Link href="/resume">
              <FileText className="w-4 h-4" />
              Upload New Resume
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ReadinessScore score={75} />
          <StatCard 
            title="ATS Score" 
            value="82/100" 
            icon={FileText} 
            trend="+5% from last month" 
            trendType="up"
            colorClass="text-blue-500"
          />
          <StatCard 
            title="Aptitude Mastery" 
            value="68%" 
            icon={BookOpen} 
            trend="-2% this week" 
            trendType="down"
            colorClass="text-yellow-500"
          />
          <StatCard 
            title="Problems Solved" 
            value="142" 
            icon={Code} 
            trend="+12 since Monday" 
            trendType="up"
            colorClass="text-green-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Placement Readiness Trend</CardTitle>
                <CardDescription>Your preparation progress over the last 6 weeks</CardDescription>
              </div>
              <Trophy className="w-5 h-5 text-primary opacity-50" />
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full mt-4">
                <ChartContainer config={chartConfig}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="name" 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `${value}%`}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="var(--color-score)" 
                      strokeWidth={3} 
                      dot={{ fill: "var(--color-score)", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                    />
                  </LineChart>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Goals</CardTitle>
              <CardDescription>Recommended next steps for you</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: "Complete Mock Interview", icon: Rocket, color: "bg-blue-500/10 text-blue-500", link: "/interview" },
                { title: "Improve Docker Knowledge", icon: Target, color: "bg-purple-500/10 text-purple-500", link: "/roadmap" },
                { title: "Practice Quant Section", icon: BookOpen, color: "bg-yellow-500/10 text-yellow-500", link: "/aptitude" },
                { title: "Update LinkedIn Profile", icon: Users, color: "bg-green-500/10 text-green-500", link: "/mentor" },
              ].map((goal, i) => (
                <Link key={i} href={goal.link} className="flex items-center justify-between p-3 rounded-xl border border-border/50 hover:bg-muted/50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2 rounded-lg", goal.color)}>
                      <goal.icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold">{goal.title}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
              <Button variant="ghost" className="w-full text-primary hover:text-primary/80" asChild>
                <Link href="/roadmap">View Full Roadmap</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

const Users = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
