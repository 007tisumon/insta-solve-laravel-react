import { LayoutDashboard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StatCard({
    label,
    value,
    detail,
    icon: Icon,
    tone = "blue",
}: {
    label: string;
    value: string | number;
    detail: string;
    icon: typeof LayoutDashboard;
    tone?: "blue" | "green" | "amber" | "purple";
}) {
    const tones = {
        blue: "bg-blue-50 text-blue-600",
        green: "bg-emerald-50 text-emerald-600",
        amber: "bg-amber-50 text-amber-600",
        purple: "bg-violet-50 text-violet-600",
    };
    return (
        <Card className="border-slate-200/80 shadow-sm">
            <CardContent className="p-5">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">
                            {label}
                        </p>
                        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                            {value}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">{detail}</p>
                    </div>
                    <span
                        className={`flex size-10 items-center justify-center rounded-xl ${tones[tone]}`}
                    >
                        <Icon className="size-5" />
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
