import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket, ShieldCheck, Target, Zap, ChevronRight, BarChart3, Users, GraduationCap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/30 blur-[100px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/20 blur-[80px] rounded-full" />
          </div>

          <div className="container relative z-10 text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3 h-3" />
              Powered by Advanced AI
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1]">
              Accelerate Your <span className="gradient-text">Placement Success</span> with AI
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From resume auditing to mock interviews, ElevateHire is your all-in-one AI platform to land your dream job.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full group" asChild>
                <Link href="/dashboard">
                  Start Preparing Now
                  <ChevronRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full" asChild>
                <Link href="#features">Explore Features</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-headline font-bold">Comprehensive AI Prep Suite</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to go from a confused candidate to a placement-ready professional.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "AI Resume Auditor",
                  desc: "Get instant ATS scores and keyword optimization suggestions tailored for your target role.",
                  icon: BarChart3,
                  color: "text-primary"
                },
                {
                  title: "AI Mock Interviews",
                  desc: "Practice technical and behavioral rounds with real-time feedback and performance analysis.",
                  icon: Rocket,
                  color: "text-accent"
                },
                {
                  title: "Prep Roadmaps",
                  desc: "AI-generated personalized learning paths that identify and close your specific skill gaps.",
                  icon: Target,
                  color: "text-purple-500"
                },
                {
                  title: "Aptitude Engine",
                  desc: "Master quantitative and logical reasoning with timed assessments and deep analytics.",
                  icon: Zap,
                  color: "text-yellow-500"
                },
                {
                  title: "Career Mentor",
                  desc: "24/7 AI conversational support for all your career queries and placement strategies.",
                  icon: Users,
                  color: "text-green-500"
                },
                {
                  title: "Readiness Index",
                  desc: "A unified score that combines all your prep metrics to show exactly how ready you are.",
                  icon: ShieldCheck,
                  color: "text-blue-500"
                }
              ].map((feature, i) => (
                <Card key={i} className="border-border/50 hover:border-primary/50 transition-colors bg-card/50">
                  <CardContent className="pt-8 pb-8 space-y-4">
                    <div className={cn("w-12 h-12 rounded-lg bg-background flex items-center justify-center border border-border shadow-sm", feature.color)}>
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-headline">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 border-t border-border/50">
          <div className="container">
            <div className="rounded-3xl p-8 md:p-16 relative overflow-hidden bg-gradient-to-br from-primary/20 via-background to-accent/10 border border-primary/20">
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-headline font-bold mb-6">Ready to land your dream offer?</h2>
                <p className="text-xl text-muted-foreground mb-10">Join thousands of students who have accelerated their career preparation with ElevateHire's AI mentor.</p>
                <Button size="lg" className="h-14 px-10 text-lg font-bold rounded-full" asChild>
                  <Link href="/dashboard">Create Free Account</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border/40">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg font-bold">ElevateHire</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-primary transition-colors">Support</Link>
          </div>
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ElevateHire. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
