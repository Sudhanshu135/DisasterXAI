"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    Shield,
    Cpu,
    Activity,
    Terminal,
    Lock,
    Zap,
    AlertTriangle,
    Globe,
    RefreshCw,
    Power
} from "lucide-react";
import {
    LineChart,
    Line,
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { Bullet } from "@/components/ui/bullet";

// Mock data generation for charts
const generateChartData = () => {
    return Array.from({ length: 20 }, (_, i) => ({
        time: i,
        value: Math.floor(Math.random() * 40) + 40,
        secondary: Math.floor(Math.random() * 30) + 20,
    }));
};

interface LogEntry {
    id: number;
    time: string;
    type: "info" | "warning" | "error" | "success";
    message: string;
}

export default function AdminPage() {
    const [chartData, setChartData] = useState(generateChartData());
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [isLocking, setIsLocking] = useState(false);
    const [systemLoad, setSystemLoad] = useState(65);

    // Simulate real-time updates
    useEffect(() => {
        const interval = setInterval(() => {
            setChartData(prev => [...prev.slice(1), {
                time: prev[prev.length - 1].time + 1,
                value: Math.floor(Math.random() * 40) + 40,
                secondary: Math.floor(Math.random() * 30) + 20,
            }]);
            setSystemLoad(prev => Math.min(100, Math.max(0, prev + (Math.random() * 10 - 5))));
        }, 2000);

        const logMessages = [
            "Access request granted for Sector 4",
            "Network latency spikes detected in North Hub",
            "Security patch v4.2.1 applied successfully",
            "New device detected on secure subnet: 192.168.1.104",
            "Backup synchronization complete",
            "Encryption keys rotated for database cluster",
            "Unusual outbound traffic detected from Node RX-9"
        ];

        const logInterval = setInterval(() => {
            const type = Math.random() > 0.8 ? "warning" : Math.random() > 0.95 ? "error" : "info";
            const newLog: LogEntry = {
                id: Date.now(),
                time: new Date().toLocaleTimeString(),
                type: type as any,
                message: logMessages[Math.floor(Math.random() * logMessages.length)]
            };
            setLogs(prev => [newLog, ...prev].slice(0, 10));
        }, 3000);

        return () => {
            clearInterval(interval);
            clearInterval(logInterval);
        };
    }, []);

    const handleAction = (action: string) => {
        toast.loading(`Initiating ${action}...`);
        setTimeout(() => {
            toast.dismiss();
            toast.success(`${action} completed successfully.`);
            const newLog: LogEntry = {
                id: Date.now(),
                time: new Date().toLocaleTimeString(),
                type: "success",
                message: `Admin execution: ${action} sequence finalized.`
            };
            setLogs(prev => [newLog, ...prev].slice(0, 10));
        }, 1500);
    };

    const handleLockdown = () => {
        setIsLocking(true);
        toast.error("PROTOCOL 9 INITIATED: FULL LOCKDOWN", {
            description: "DisasterXAI high-security mode activating...",
            duration: 5000,
        });
        setTimeout(() => setIsLocking(false), 3000);
    };

    return (
        <div className="space-y-gap p-Sides lg:p-0">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
                <div>
                    <h1 className="text-4xl lg:text-5xl font-display uppercase leading-tight italic">
                        Commander&apos;s <span className="text-primary">Console</span>
                    </h1>
                    <p className="text-muted-foreground uppercase text-xs tracking-widest mt-1">
                        Secure Admin Interface // Station: DX-Alpha-01
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Badge variant="outline" className="h-8 rounded-none border-primary/50 text-primary font-mono bg-primary/5">
                        LOGGED AS: SUPER_ADMIN
                    </Badge>
                    <div className="hidden sm:flex items-center gap-2 text-[10px] text-muted-foreground uppercase font-mono">
                        <div className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                        Link Secure
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gap">
                {/* Main Stats Column */}
                <div className="lg:col-span-2 space-y-gap">
                    {/* Real-time Monitor */}
                    <Card className="rounded-none border-border/50 bg-background/50 backdrop-blur-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b border-border/20">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 rounded">
                                    <Activity className="size-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-sm font-medium uppercase tracking-tight font-display italic">Neural Network Traffic</CardTitle>
                                    <CardDescription className="text-[10px] uppercase">Bitrate analytics // Real-time</CardDescription>
                                </div>
                            </div>
                            <Badge variant="secondary" className="font-mono text-[10px]">RX/TX ACTIVE</Badge>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '0' }}
                                            itemStyle={{ color: 'hsl(var(--primary))', fontSize: '10px', textTransform: 'uppercase' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="value"
                                            stroke="hsl(var(--primary))"
                                            fillOpacity={1}
                                            fill="url(#colorValue)"
                                            strokeWidth={2}
                                            animationDuration={1000}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="secondary"
                                            stroke="hsl(var(--muted-foreground))"
                                            strokeDasharray="5 5"
                                            dot={false}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-gap">
                        {/* System Health */}
                        <Card className="rounded-none border-border/50 bg-background/50">
                            <CardHeader className="pb-2 border-b border-border/20">
                                <div className="flex items-center gap-2">
                                    <Cpu className="size-4 text-primary" />
                                    <CardTitle className="text-xs uppercase font-display italic">Cores & Resources</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-4 space-y-4">
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-[10px] uppercase font-mono">
                                        <span>CPU LOAD</span>
                                        <span>{systemLoad.toFixed(1)}%</span>
                                    </div>
                                    <Progress value={systemLoad} className="h-1 rounded-none bg-border/30" />
                                </div>
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-[10px] uppercase font-mono">
                                        <span>Memory Usage</span>
                                        <span>42.8 GB / 128 GB</span>
                                    </div>
                                    <Progress value={33} className="h-1 rounded-none bg-border/30" />
                                </div>
                                <div className="grid grid-cols-2 gap-2 pt-2">
                                    <div className="p-3 border border-border/30 bg-muted/20">
                                        <div className="text-[8px] text-muted-foreground uppercase">Storage</div>
                                        <div className="text-lg font-display">1.2<span className="text-xs">PB</span></div>
                                    </div>
                                    <div className="p-3 border border-border/30 bg-muted/20">
                                        <div className="text-[8px] text-muted-foreground uppercase">Nodes</div>
                                        <div className="text-lg font-display">2,842</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Security Status */}
                        <Card className="rounded-none border-border/50 bg-background/50">
                            <CardHeader className="pb-2 border-b border-border/20">
                                <div className="flex items-center gap-2">
                                    <Shield className="size-4 text-primary" />
                                    <CardTitle className="text-xs uppercase font-display italic">Security Protocols</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-4 space-y-3">
                                {[
                                    { label: "Firewall (Quantum)", status: "Active", intent: "success" },
                                    { label: "Encrypted Mesh", status: "Secure", intent: "success" },
                                    { label: "Threat Scanner", status: "Scanning", intent: "warning" },
                                    { label: "Admin Auth (2FA)", status: "Verified", intent: "success" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between border-b border-border/10 pb-2 last:border-0 last:pb-0">
                                        <span className="text-[10px] uppercase opacity-70">{item.label}</span>
                                        <Badge variant={item.intent as any} className="h-4 text-[8px] rounded-none px-1.5">
                                            {item.status}
                                        </Badge>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Sidebar Actions/Logs Column */}
                <div className="space-y-gap">
                    {/* Action Hub */}
                    <Card className="rounded-none border-border/50 bg-background/80 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-1 opacity-10">
                            <AlertTriangle className="size-16" />
                        </div>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-xs uppercase font-display italic">Critical Operations</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 pt-2">
                            <Button
                                variant="destructive"
                                className="w-full rounded-none uppercase text-[10px] tracking-widest font-bold font-mono h-11"
                                onClick={handleLockdown}
                                disabled={isLocking}
                            >
                                {isLocking ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Lock className="mr-2 h-4 w-4" />}
                                Initiate Full Lockdown
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full rounded-none border-primary/40 hover:bg-primary/5 uppercase text-[10px] tracking-widest font-mono h-11"
                                onClick={() => handleAction('Global Broadcast')}
                            >
                                <Globe className="mr-2 h-4 w-4 text-primary" />
                                Emergency Broadcast
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full rounded-none border-border hover:bg-muted/50 uppercase text-[10px] tracking-widest font-mono h-11"
                                onClick={() => handleAction('Hardware Override')}
                            >
                                <Power className="mr-2 h-4 w-4" />
                                Hardware Override
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Audit Logs */}
                    <Card className="rounded-none border-border/50 bg-black/40 backdrop-blur-md flex-1 min-h-[400px] flex flex-col">
                        <CardHeader className="pb-2 border-b border-border/20">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Terminal className="size-4 text-primary" />
                                    <CardTitle className="text-xs uppercase font-display italic text-primary">Audit Log</CardTitle>
                                </div>
                                <div className="size-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_var(--primary)]" />
                            </div>
                        </CardHeader>
                        <CardContent className="pt-4 font-mono text-[10px] flex-1">
                            <div className="space-y-2.5">
                                <AnimatePresence initial={false}>
                                    {logs.map((log) => (
                                        <motion.div
                                            key={log.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="flex gap-2"
                                        >
                                            <span className="text-muted-foreground shrink-0 tabular-nums">[{log.time}]</span>
                                            <span className={cn(
                                                "font-bold shrink-0",
                                                log.type === 'error' ? 'text-red-500' :
                                                    log.type === 'warning' ? 'text-yellow-500' :
                                                        log.type === 'success' ? 'text-emerald-500' : 'text-blue-400'
                                            )}>
                                                {log.type.toUpperCase()}
                                            </span>
                                            <span className="opacity-80 leading-relaxed truncate">{log.message}</span>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                                <div className="flex items-center gap-1.5 animate-pulse pt-1">
                                    <div className="size-1 rounded-full bg-primary" />
                                    <span className="text-primary tracking-widest">_</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ");
}
