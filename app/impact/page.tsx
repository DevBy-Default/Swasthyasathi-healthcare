"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Users, MapPin, Briefcase, Heart, TrendingUp, Award, Globe } from "lucide-react"

export default function ImpactPage() {
  const [animatedStats, setAnimatedStats] = useState({
    patients: 0,
    villages: 0,
    jobs: 0,
    doctors: 0,
  })

  const finalStats = {
    patients: 50000,
    villages: 200,
    jobs: 1000,
    doctors: 500,
  }

  useEffect(() => {
    const duration = 2000 // 2 seconds
    const steps = 60
    const stepDuration = duration / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedStats({
        patients: Math.floor(finalStats.patients * progress),
        villages: Math.floor(finalStats.villages * progress),
        jobs: Math.floor(finalStats.jobs * progress),
        doctors: Math.floor(finalStats.doctors * progress),
      })

      if (currentStep >= steps) {
        clearInterval(timer)
        setAnimatedStats(finalStats)
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [])

  const impactAreas = [
    {
      icon: Users,
      title: "Healthcare Access",
      description: "Bringing quality healthcare to underserved communities",
      stats: [
        { label: "Patients Served", value: "50,000+", color: "text-blue-600" },
        { label: "Consultations", value: "75,000+", color: "text-green-600" },
        { label: "Emergency Cases", value: "2,500+", color: "text-red-600" },
      ],
    },
    {
      icon: MapPin,
      title: "Geographic Reach",
      description: "Expanding healthcare coverage across rural and urban areas",
      stats: [
        { label: "Villages Covered", value: "200+", color: "text-purple-600" },
        { label: "Districts", value: "25+", color: "text-orange-600" },
        { label: "States", value: "5+", color: "text-teal-600" },
      ],
    },
    {
      icon: Briefcase,
      title: "Economic Impact",
      description: "Creating sustainable employment and economic opportunities",
      stats: [
        { label: "Jobs Created", value: "1,000+", color: "text-indigo-600" },
        { label: "Healthcare Workers", value: "500+", color: "text-pink-600" },
        { label: "Local Partners", value: "150+", color: "text-yellow-600" },
      ],
    },
  ]

  const achievements = [
    {
      icon: Award,
      title: "Healthcare Innovation Award 2024",
      description: "Recognized for innovative telemedicine solutions",
    },
    {
      icon: Globe,
      title: "Rural Healthcare Excellence",
      description: "Outstanding contribution to rural healthcare access",
    },
    {
      icon: TrendingUp,
      title: "Fastest Growing Health Platform",
      description: "300% growth in patient registrations this year",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" size="sm" className="mr-4" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Swasthyasathi Impact</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            Making a Difference
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Our Impact on
            <br />
            <span className="text-primary">Healthcare Access</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Transforming lives through accessible, affordable, and quality healthcare services across communities.
          </p>
        </div>
      </section>

      {/* Animated Stats */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">{animatedStats.patients.toLocaleString()}+</div>
              <div className="text-muted-foreground">Patients Served</div>
              <div className="w-full bg-secondary/20 rounded-full h-2 mt-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-100"
                  style={{ width: `${(animatedStats.patients / finalStats.patients) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">{animatedStats.villages}+</div>
              <div className="text-muted-foreground">Villages Covered</div>
              <div className="w-full bg-secondary/20 rounded-full h-2 mt-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-100"
                  style={{ width: `${(animatedStats.villages / finalStats.villages) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">{animatedStats.jobs}+</div>
              <div className="text-muted-foreground">Jobs Created</div>
              <div className="w-full bg-secondary/20 rounded-full h-2 mt-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-100"
                  style={{ width: `${(animatedStats.jobs / finalStats.jobs) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">{animatedStats.doctors}+</div>
              <div className="text-muted-foreground">Doctors Available</div>
              <div className="w-full bg-secondary/20 rounded-full h-2 mt-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-100"
                  style={{ width: `${(animatedStats.doctors / finalStats.doctors) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-16 px-4 bg-card">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Areas of Impact</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {impactAreas.map((area, index) => {
              const Icon = area.icon
              return (
                <Card key={index} className="h-full">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{area.title}</CardTitle>
                    <CardDescription>{area.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {area.stats.map((stat, statIndex) => (
                        <div key={statIndex} className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">{stat.label}</span>
                          <span className={`font-bold ${stat.color}`}>{stat.value}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Recognition & Achievements</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <Card key={index} className="text-center p-6">
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">{achievement.title}</h3>
                  <p className="text-muted-foreground text-sm">{achievement.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-6">Join Us in Making Healthcare Accessible</h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Be part of our mission to bring quality healthcare to every corner of the country.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Partner With Us
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
