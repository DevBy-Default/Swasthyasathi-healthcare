"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Truck,
  MapPin,
  Clock,
  Calendar,
  Phone,
  Heart,
  ArrowLeft,
  Navigation,
  Users,
  Stethoscope,
  Activity,
  Bell,
  Filter,
} from "lucide-react"

interface HealthVan {
  id: string
  name: string
  location: string
  coordinates: { lat: number; lng: number }
  nextVisit: {
    date: string
    time: string
    location: string
  }
  services: string[]
  doctor: string
  status: "active" | "scheduled" | "offline"
  estimatedArrival: string
  patientsServed: number
}

export default function HealthVanPage() {
  const [selectedVan, setSelectedVan] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<"map" | "list">("map")

  const healthVans: HealthVan[] = [
    {
      id: "van-1",
      name: "Health Van Alpha",
      location: "Rajouri Garden",
      coordinates: { lat: 28.6419, lng: 77.1206 },
      nextVisit: {
        date: "Today",
        time: "2:30 PM",
        location: "Janakpuri Community Center",
      },
      services: ["General Checkup", "Vaccination", "Blood Test"],
      doctor: "Dr. Amit Kumar",
      status: "active",
      estimatedArrival: "15 mins",
      patientsServed: 23,
    },
    {
      id: "van-2",
      name: "Health Van Beta",
      location: "Dwarka Sector 10",
      coordinates: { lat: 28.5921, lng: 77.046 },
      nextVisit: {
        date: "Tomorrow",
        time: "10:00 AM",
        location: "Dwarka Sports Complex",
      },
      services: ["Diabetes Screening", "BP Check", "ECG"],
      doctor: "Dr. Sunita Sharma",
      status: "scheduled",
      estimatedArrival: "Tomorrow",
      patientsServed: 18,
    },
    {
      id: "van-3",
      name: "Health Van Gamma",
      location: "Rohini Sector 15",
      coordinates: { lat: 28.7041, lng: 77.1025 },
      nextVisit: {
        date: "Dec 20",
        time: "9:00 AM",
        location: "Rohini District Park",
      },
      services: ["Eye Checkup", "Dental Care", "General Medicine"],
      doctor: "Dr. Rajesh Gupta",
      status: "offline",
      estimatedArrival: "2 days",
      patientsServed: 31,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "scheduled":
        return "bg-yellow-500"
      case "offline":
        return "bg-gray-400"
      default:
        return "bg-gray-400"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Live</Badge>
      case "scheduled":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Scheduled</Badge>
      case "offline":
        return <Badge variant="secondary">Offline</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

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
            <Badge variant="secondary">Health Van Tracking</Badge>
            <Button variant="outline" size="sm">
              <Bell className="w-4 h-4 mr-2" />
              Alerts
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Health Van Tracking</h1>
            <p className="text-muted-foreground">Track mobile health services in your area</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant={viewMode === "map" ? "default" : "outline"} size="sm" onClick={() => setViewMode("map")}>
              <MapPin className="w-4 h-4 mr-2" />
              Map View
            </Button>
            <Button variant={viewMode === "list" ? "default" : "outline"} size="sm" onClick={() => setViewMode("list")}>
              <Filter className="w-4 h-4 mr-2" />
              List View
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map/List View */}
          <div className="lg:col-span-2">
            {viewMode === "map" ? (
              <Card className="h-[600px]">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Navigation className="w-5 h-5" />
                    <span>Live Health Van Locations</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 h-[520px]">
                  {/* Simulated Map */}
                  <div className="relative h-full bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg overflow-hidden">
                    {/* Map Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="grid grid-cols-8 grid-rows-8 h-full">
                        {Array.from({ length: 64 }).map((_, i) => (
                          <div key={i} className="border border-gray-300"></div>
                        ))}
                      </div>
                    </div>

                    {/* Health Van Markers */}
                    {healthVans.map((van, index) => (
                      <div
                        key={van.id}
                        className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${
                          selectedVan === van.id ? "z-20" : "z-10"
                        }`}
                        style={{
                          left: `${20 + index * 25}%`,
                          top: `${30 + index * 20}%`,
                        }}
                        onClick={() => setSelectedVan(selectedVan === van.id ? null : van.id)}
                      >
                        <div className="relative">
                          <div
                            className={`w-12 h-12 ${getStatusColor(
                              van.status,
                            )} rounded-full flex items-center justify-center shadow-lg border-4 border-white ${
                              selectedVan === van.id ? "scale-125" : "hover:scale-110"
                            } transition-transform`}
                          >
                            <Truck className="w-6 h-6 text-white" />
                          </div>
                          {van.status === "active" && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                          )}
                          {selectedVan === van.id && (
                            <div className="absolute top-14 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg p-3 shadow-lg min-w-48">
                              <h3 className="font-semibold text-sm mb-1">{van.name}</h3>
                              <p className="text-xs text-muted-foreground mb-2">{van.location}</p>
                              <div className="flex items-center space-x-2 mb-2">
                                {getStatusBadge(van.status)}
                                <span className="text-xs">{van.estimatedArrival}</span>
                              </div>
                              <Button size="sm" className="w-full text-xs">
                                View Details
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {/* Map Legend */}
                    <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 border border-border">
                      <h4 className="font-semibold text-sm mb-2">Legend</h4>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span>Active</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <span>Scheduled</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                          <span>Offline</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {healthVans.map((van) => (
                  <Card key={van.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-12 h-12 ${getStatusColor(van.status)} rounded-lg flex items-center justify-center`}
                          >
                            <Truck className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{van.name}</h3>
                            <p className="text-muted-foreground">{van.location}</p>
                          </div>
                        </div>
                        {getStatusBadge(van.status)}
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="font-medium mb-2">Next Visit</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4 text-muted-foreground" />
                              <span>
                                {van.nextVisit.date} at {van.nextVisit.time}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-4 h-4 text-muted-foreground" />
                              <span>{van.nextVisit.location}</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Services</h4>
                          <div className="flex flex-wrap gap-1">
                            {van.services.slice(0, 2).map((service, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                            {van.services.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{van.services.length - 2} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{van.patientsServed} served today</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Stethoscope className="w-4 h-4" />
                            <span>{van.doctor}</span>
                          </div>
                        </div>
                        <Button size="sm">Book Appointment</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Today's Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active Vans</span>
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                    {healthVans.filter((v) => v.status === "active").length}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Scheduled Visits</span>
                  <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                    {healthVans.filter((v) => v.status === "scheduled").length}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Patients Served</span>
                  <span className="font-semibold">{healthVans.reduce((sum, van) => sum + van.patientsServed, 0)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Visits */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Visits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {healthVans
                  .filter((van) => van.status !== "offline")
                  .map((van) => (
                    <div key={van.id} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                      <div
                        className={`w-8 h-8 ${getStatusColor(van.status)} rounded-full flex items-center justify-center flex-shrink-0`}
                      >
                        <Truck className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm">{van.name}</h4>
                        <p className="text-xs text-muted-foreground mb-1">{van.nextVisit.location}</p>
                        <div className="flex items-center space-x-2 text-xs">
                          <Clock className="w-3 h-3" />
                          <span>
                            {van.nextVisit.date} • {van.nextVisit.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" size="sm">
                  <Phone className="w-4 h-4 mr-2" />
                  Emergency Call
                </Button>
                <Button variant="outline" className="w-full bg-transparent" size="sm">
                  <Activity className="w-4 h-4 mr-2" />
                  Request Van Visit
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
