
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendType?: "up" | "down" | "neutral";
  colorClass?: string;
}

export function StatCard({ title, value, icon: Icon, trend, trendType = "neutral", colorClass }: StatCardProps) {
  return (
    <Card className="hover:border-primary/30 transition-all">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("p-2 rounded-lg bg-muted border border-border/50 shadow-sm", colorClass)}>
            <Icon className="w-5 h-5" />
          </div>
          {trend && (
            <span className={cn(
              "text-xs font-bold",
              trendType === "up" ? "text-green-500" : trendType === "down" ? "text-red-500" : "text-muted-foreground"
            )}>
              {trend}
            </span>
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h4 className="text-2xl font-bold font-headline mt-1">{value}</h4>
        </div>
      </CardContent>
    </Card>
  );
}
