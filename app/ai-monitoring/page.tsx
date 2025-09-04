"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Activity,
  Heart,
  Droplets,
  Zap,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowLeft,
  Smartphone,
  Wifi,
  Battery,
  RefreshCw,
  Bell,
  Calendar,
} from "lucide-react"

interface HealthMetric {
  id: string
  name: string
  value: number
  unit: string
  normalRange: { min: number; max: number }
  status: "normal" | "warning" | "critical"
  trend: "up" | "down" | "stable"
  lastUpdated: string
  icon: any
  color: string
}

interface AIInsight {
  id: string
  type: "warning" | "suggestion" | "alert"
  title: string
  message: string
  priority: "high" | "medium" | "low"
  timestamp: string
}

export default function AIMonitoringPage() {
  const [isConnected, setIsConnected] = useState(true)
  const [lastSync, setLastSync] = useState(new Date())
  const [healthMetrics, setHealthMetrics] = useState<HealthMetric[]>([
    {
      id: "bp",
      name: "Blood Pressure",
      value: 142,
      unit: "mmHg",
      normalRange: { min: 90, max: 140 },
      status: "warning",
      trend: "up",
      lastUpdated: "2 mins ago",
      icon: Heart,
      color: "text-red-500",
    },
    {
      id: "glucose",
      name: "Blood Glucose",
      value: 95,
      unit: "mg/dL",
      normalRange: { min: 70, max: 100 },
      status: "normal",
      trend: "stable",
      lastUpdated: "5 mins ago",
      icon: Droplets,
      color: "text-blue-500",
    },
    {
      id: "heart-rate",
      name: "Heart Rate",
      value: 78,
      unit: "bpm",
      normalRange: { min: 60, max: 100 },
      status: "normal",
      trend: "down",
      lastUpdated: "1 min ago",
      icon: Activity,
      color: "text-green-500",
    },
    {
      id: "ecg",
      name: "ECG Reading",
      value: 85,
      unit: "score",
      normalRange: { min: 70, max: 100 },
      status: "normal",
      trend: "stable",
      lastUpdated: "3 mins ago",
      icon: Zap,
      color: "text-purple-500",
    },
  ])

  const [aiInsights, setAiInsights] = useState<AIInsight[]>([
    {
      id: "1",
      type: "alert",
      title: "Possible Risk Detected",
      message: "Your blood pressure reading is slightly elevated. Consider consulting a doctor for proper evaluation.",
      priority: "high",
      timestamp: "2 mins ago",
    },
    {
      id: "2",
      type: "suggestion",
      title: "Health Improvement Tip",
      message:
        "Your heart rate has been consistently good. Keep up with regular exercise and maintain this healthy pattern.",
      priority: "medium",
      timestamp: "1 hour ago",
    },
    {
      id: "3",
      type: "warning",
      title: "Medication Reminder",
      message: "Based on your glucose levels, remember to take your prescribed medication at the scheduled time.",
      priority: "medium",
      timestamp: "3 hours ago",
    },
  ])

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHealthMetrics((prev) =>
        prev.map((metric) => {
          const variation = (Math.random() - 0.5) * 10
          let newValue = metric.value + variation

          // Keep values within realistic ranges
          if (metric.id === "bp") newValue = Math.max(90, Math.min(180, newValue))
          if (metric.id === "glucose") newValue = Math.max(60, Math.min(200, newValue))
          if (metric.id === "heart-rate") newValue = Math.max(50, Math.min(120, newValue))
          if (metric.id === "ecg") newValue = Math.max(60, Math.min(100, newValue))

          const status =
            newValue < metric.normalRange.min || newValue > metric.normalRange.max
              ? newValue > metric.normalRange.max * 1.2
                ? "critical"
                : "warning"
              : "normal"

          const trend = newValue > metric.value ? "up" : newValue < metric.value ? "down" : "stable"

          return {
            ...metric,
            value: Math.round(newValue),
            status,
            trend,
            lastUpdated: "Just now",
          }
        }),
      )
      setLastSync(new Date())
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "text-green-600 bg-green-50 border-green-200"
      case "warning":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "critical":
        return "text-red-600 bg-red-50 border-red-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      case "warning":
        return <Bell className="w-5 h-5 text-yellow-500" />
      case "suggestion":
        return <CheckCircle className="w-5 h-5 text-blue-500" />
      default:
        return <CheckCircle className="w-5 h-5 text-gray-500" />
    }
  }

  const criticalMetrics = healthMetrics.filter((m) => m.status === "critical").length
  const warningMetrics = healthMetrics.filter((m) => m.status === "warning").length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center space-x-2">
              <Heart className="w-6 h-6 text-primary" />
              <span className="text-lg font-semibold">Swasthyasathi</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary">AI Health Monitor</Badge>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`}></div>
              <span>{isConnected ? "Connected" : "Disconnected"}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {/* Status Overview */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">AI Health Monitoring</h1>
              <p className="text-muted-foreground">Real-time health insights powered by AI</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                Sync Now
              </Button>
              <Button size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                View History
              </Button>
            </div>
          </div>

          {/* Device Status */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Smartphone className="w-5 h-5 text-primary" />
                    <span className="font-medium">IoT Devices</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Wifi className="w-4 h-4" />
                      <span>Connected</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Battery className="w-4 h-4" />
                      <span>85%</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>Last sync: {lastSync.toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {criticalMetrics > 0 && <Badge variant="destructive">{criticalMetrics} Critical</Badge>}
                  {warningMetrics > 0 && (
                    <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                      {warningMetrics} Warning
                    </Badge>
                  )}
                  {criticalMetrics === 0 && warningMetrics === 0 && (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">All Normal</Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Health Metrics */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {healthMetrics.map((metric) => {
                const Icon = metric.icon
                const isAbnormal = metric.value < metric.normalRange.min || metric.value > metric.normalRange.max
                const TrendIcon = metric.trend === "up" ? TrendingUp : metric.trend === "down" ? TrendingDown : Activity

                return (
                  <Card key={metric.id} className={`border-2 ${isAbnormal ? "border-red-200" : "border-border"}`}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Icon className={`w-5 h-5 ${metric.color}`} />
                          <CardTitle className="text-lg">{metric.name}</CardTitle>
                        </div>
                        <Badge className={getStatusColor(metric.status)}>{metric.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-end space-x-2">
                          <span className="text-3xl font-bold text-foreground">{metric.value}</span>
                          <span className="text-muted-foreground mb-1">{metric.unit}</span>
                          <TrendIcon className={`w-4 h-4 mb-1 ${metric.color}`} />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Normal Range</span>
                            <span>
                              {metric.normalRange.min}-{metric.normalRange.max} {metric.unit}
                            </span>
                          </div>
                          <Progress
                            value={Math.min(
                              100,
                              ((metric.value - metric.normalRange.min) /
                                (metric.normalRange.max - metric.normalRange.min)) *
                                100,
                            )}
                            className="h-2"
                          />
                        </div>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Updated {metric.lastUpdated}</span>
                          <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* ECG Simulation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-purple-500" />
                  <span>Live ECG Reading</span>
                </CardTitle>
                <CardDescription>Real-time electrocardiogram simulation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-32 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg flex items-center justify-center relative overflow-hidden">
                  {/* Simulated ECG Wave */}
                  <div className="absolute inset-0 flex items-center">
                    <svg className="w-full h-full" viewBox="0 0 400 100">
                      <path
                        d="M0,50 L50,50 L60,20 L70,80 L80,50 L150,50 L160,20 L170,80 L180,50 L250,50 L260,20 L270,80 L280,50 L350,50 L360,20 L370,80 L380,50 L400,50"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                        className="text-primary animate-pulse"
                      />
                    </svg>
                  </div>
                  <div className="text-center z-10">
                    <div className="text-2xl font-bold text-primary mb-1">Normal Rhythm</div>
                    <div className="text-sm text-muted-foreground">Heart rate: 78 bpm</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Insights Sidebar */}
          <div className="space-y-6">
            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">AI Health Insights</CardTitle>
                <CardDescription>Personalized recommendations based on your data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {aiInsights.map((insight) => (
                  <Alert key={insight.id} className="p-4">
                    <div className="flex items-start space-x-3">
                      {getInsightIcon(insight.type)}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm mb-1">{insight.title}</h4>
                        <AlertDescription className="text-xs mb-2">{insight.message}</AlertDescription>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{insight.timestamp}</span>
                          <Badge
                            variant={insight.priority === "high" ? "destructive" : "secondary"}
                            className="text-xs"
                          >
                            {insight.priority}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </Alert>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="destructive">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Consult Doctor Now
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Checkup
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Activity className="w-4 h-4 mr-2" />
                  View Trends
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Bell className="w-4 h-4 mr-2" />
                  Set Reminders
                </Button>
              </CardContent>
            </Card>

            {/* Health Score */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Overall Health Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">78</div>
                  <div className="text-sm text-muted-foreground mb-4">Good Health</div>
                  <Progress value={78} className="h-3 mb-4" />
                  <div className="text-xs text-muted-foreground">
                    Based on your recent health metrics and AI analysis
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
