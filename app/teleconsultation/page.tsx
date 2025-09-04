"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  MessageSquare,
  Clock,
  Users,
  Heart,
  ArrowLeft,
  Camera,
  Settings,
} from "lucide-react"

export default function TeleconsultationPage() {
  const [isInQueue, setIsInQueue] = useState(true)
  const [queuePosition, setQueuePosition] = useState(2)
  const [estimatedWait, setEstimatedWait] = useState(8)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [isInCall, setIsInCall] = useState(false)
  const [callDuration, setCallDuration] = useState(0)

  // Simulate queue progression
  useEffect(() => {
    if (isInQueue && queuePosition > 0) {
      const timer = setInterval(() => {
        setQueuePosition((prev) => {
          if (prev <= 1) {
            setIsInQueue(false)
            setIsInCall(true)
            return 0
          }
          return prev - 1
        })
        setEstimatedWait((prev) => Math.max(0, prev - 2))
      }, 5000)

      return () => clearInterval(timer)
    }
  }, [isInQueue, queuePosition])

  // Call duration timer
  useEffect(() => {
    if (isInCall) {
      const timer = setInterval(() => {
        setCallDuration((prev) => prev + 1)
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [isInCall])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const doctorInfo = {
    name: "Dr. Priya Sharma",
    specialty: "General Medicine",
    experience: "8 years",
    rating: 4.8,
    image: "/placeholder.svg?height=200&width=200",
  }

  if (isInQueue) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-card border-b border-border p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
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
            <Badge variant="secondary">Teleconsultation</Badge>
          </div>
        </header>

        {/* Queue Status */}
        <div className="max-w-2xl mx-auto p-6">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">You're in the Queue</h1>
            <p className="text-muted-foreground">Please wait while we connect you with a doctor</p>
          </div>

          <Card className="mb-6">
            <CardHeader className="text-center">
              <CardTitle className="text-4xl font-bold text-primary">#{queuePosition}</CardTitle>
              <CardDescription className="text-lg">Your position in line</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span>Estimated wait time</span>
                <span className="font-semibold">{estimatedWait} minutes</span>
              </div>
              <Progress value={(3 - queuePosition) * 33.33} className="h-2" />
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <Users className="w-4 h-4" />
                <span>{queuePosition + 1} patients ahead of you</span>
              </div>
            </CardContent>
          </Card>

          {/* Doctor Info */}
          <Card>
            <CardHeader>
              <CardTitle>Your Assigned Doctor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={doctorInfo.image || "/placeholder.svg"} alt={doctorInfo.name} />
                  <AvatarFallback>DR</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{doctorInfo.name}</h3>
                  <p className="text-muted-foreground">{doctorInfo.specialty}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <Badge variant="outline">{doctorInfo.experience}</Badge>
                    <div className="flex items-center space-x-1">
                      <span className="text-sm">⭐ {doctorInfo.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Queue Actions */}
          <div className="flex space-x-4 mt-6">
            <Button variant="outline" className="flex-1 bg-transparent">
              <MessageSquare className="w-4 h-4 mr-2" />
              Chat Support
            </Button>
            <Button variant="destructive" className="flex-1">
              <PhoneOff className="w-4 h-4 mr-2" />
              Leave Queue
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Heart className="w-6 h-6 text-primary" />
              <span className="text-lg font-semibold">Swasthyasathi</span>
            </div>
            <Badge variant="secondary">Live Consultation</Badge>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-muted-foreground">Duration: {formatTime(callDuration)}</div>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Video Call Area */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] relative overflow-hidden">
              <CardContent className="p-0 h-full">
                {/* Doctor Video */}
                <div className="relative h-full bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center">
                  <div className="text-center">
                    <Avatar className="w-32 h-32 mx-auto mb-4">
                      <AvatarImage src={doctorInfo.image || "/placeholder.svg"} alt={doctorInfo.name} />
                      <AvatarFallback className="text-2xl">DR</AvatarFallback>
                    </Avatar>
                    <h2 className="text-2xl font-bold text-foreground mb-2">{doctorInfo.name}</h2>
                    <p className="text-muted-foreground">{doctorInfo.specialty}</p>
                    <Badge className="mt-2">Connected</Badge>
                  </div>

                  {/* Patient Video (Picture-in-Picture) */}
                  <div className="absolute bottom-4 right-4 w-48 h-36 bg-card border-2 border-border rounded-lg overflow-hidden">
                    <div className="h-full bg-gradient-to-br from-secondary/10 to-primary/10 flex items-center justify-center">
                      {isVideoOn ? (
                        <div className="text-center">
                          <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <span className="text-sm text-muted-foreground">You</span>
                        </div>
                      ) : (
                        <div className="text-center">
                          <VideoOff className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <span className="text-sm text-muted-foreground">Camera Off</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Call Controls */}
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                  <div className="flex items-center space-x-4 bg-card/90 backdrop-blur-sm rounded-full px-6 py-3 border border-border">
                    <Button
                      variant={isAudioOn ? "default" : "destructive"}
                      size="sm"
                      className="rounded-full w-12 h-12"
                      onClick={() => setIsAudioOn(!isAudioOn)}
                    >
                      {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                    </Button>
                    <Button
                      variant={isVideoOn ? "default" : "destructive"}
                      size="sm"
                      className="rounded-full w-12 h-12"
                      onClick={() => setIsVideoOn(!isVideoOn)}
                    >
                      {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      className="rounded-full w-12 h-12"
                      onClick={() => {
                        setIsInCall(false)
                        setIsInQueue(false)
                      }}
                    >
                      <PhoneOff className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat & Info Sidebar */}
          <div className="space-y-6">
            {/* Doctor Info Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Doctor Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={doctorInfo.image || "/placeholder.svg"} alt={doctorInfo.name} />
                    <AvatarFallback>DR</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{doctorInfo.name}</h3>
                    <p className="text-sm text-muted-foreground">{doctorInfo.specialty}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Experience:</span>
                    <span className="font-medium">{doctorInfo.experience}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rating:</span>
                    <span className="font-medium">⭐ {doctorInfo.rating}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge variant="secondary" className="text-xs">
                      Online
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Heart className="w-4 h-4 mr-2" />
                  Share Symptoms
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Clock className="w-4 h-4 mr-2" />
                  Schedule Follow-up
                </Button>
              </CardContent>
            </Card>

            {/* Call Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Session Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span className="font-medium">{formatTime(callDuration)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Connection:</span>
                  <Badge variant="secondary" className="text-xs">
                    Excellent
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Type:</span>
                  <span className="font-medium">Video Call</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
