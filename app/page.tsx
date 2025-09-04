"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Stethoscope, Truck, Pill, Heart, Calendar, Phone, Menu, X, Activity, Shield, Users } from "lucide-react"

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const mainFeatures = [
    {
      icon: Stethoscope,
      title: "Book Doctor",
      description: "Connect with qualified doctors instantly",
      href: "/teleconsultation",
      color: "bg-primary",
    },
    {
      icon: Truck,
      title: "Health Van",
      description: "Track mobile health services near you",
      href: "/health-van",
      color: "bg-secondary",
    },
    {
      icon: Pill,
      title: "Order Medicine",
      description: "Get prescribed medicines delivered",
      href: "/medicine",
      color: "bg-primary",
    },
  ]

  const quickActions = [
    { icon: Calendar, title: "My Appointments", href: "/appointments" },
    { icon: Activity, title: "Health Monitor", href: "/ai-monitoring" },
    { icon: Shield, title: "Health Records", href: "/records" },
    { icon: Users, title: "Family Plans", href: "/subscription" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Swasthyasathi</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="/teleconsultation" className="text-muted-foreground hover:text-primary transition-colors">
                Teleconsultation
              </a>
              <a href="/health-van" className="text-muted-foreground hover:text-primary transition-colors">
                Health Van
              </a>
              <a href="/medicine" className="text-muted-foreground hover:text-primary transition-colors">
                Medicine
              </a>
              <a href="/records" className="text-muted-foreground hover:text-primary transition-colors">
                Records
              </a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Phone className="w-4 h-4 mr-2" />
                Emergency
              </Button>
              <Button size="sm">Sign In</Button>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="px-4 py-2 space-y-2">
              <a href="#" className="block py-2 text-foreground">
                Home
              </a>
              <a href="/teleconsultation" className="block py-2 text-muted-foreground">
                Teleconsultation
              </a>
              <a href="/health-van" className="block py-2 text-muted-foreground">
                Health Van
              </a>
              <a href="/medicine" className="block py-2 text-muted-foreground">
                Medicine
              </a>
              <a href="/records" className="block py-2 text-muted-foreground">
                Records
              </a>
              <div className="pt-2 border-t border-border">
                <Button variant="outline" size="sm" className="w-full mb-2 bg-transparent">
                  <Phone className="w-4 h-4 mr-2" />
                  Emergency
                </Button>
                <Button size="sm" className="w-full">
                  Sign In
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            Trusted by 50,000+ patients
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Affordable Healthcare
            <br />
            <span className="text-primary">Anytime, Anywhere</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with doctors, track health vans, monitor your health with AI, and get medicines delivered to your
            doorstep.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Get Started Free
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              <Phone className="w-5 h-5 mr-2" />
              Emergency Call
            </Button>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Choose Your Healthcare Service</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {mainFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <a key={index} href={feature.href} className="block">
                  <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20 h-full">
                    <CardHeader className="text-center pb-4">
                      <div
                        className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription className="text-base">{feature.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <Button className="w-full" size="lg">
                        Get Started
                      </Button>
                    </CardContent>
                  </Card>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="bg-card py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <a key={index} href={action.href} className="block">
                  <Card className="group hover:shadow-md transition-all duration-300 cursor-pointer text-center p-6 h-full">
                    <Icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="font-semibold text-sm">{action.title}</h3>
                  </Card>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-12">Making Healthcare Accessible</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">Patients Served</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">200+</div>
              <div className="text-muted-foreground">Villages Covered</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Doctors Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">1000+</div>
              <div className="text-muted-foreground">Jobs Created</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">Swasthyasathi</span>
              </div>
              <p className="text-muted-foreground">Making quality healthcare accessible to everyone, everywhere.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="/teleconsultation" className="hover:text-primary">
                    Teleconsultation
                  </a>
                </li>
                <li>
                  <a href="/health-van" className="hover:text-primary">
                    Health Van
                  </a>
                </li>
                <li>
                  <a href="/medicine" className="hover:text-primary">
                    Medicine Delivery
                  </a>
                </li>
                <li>
                  <a href="/ai-monitoring" className="hover:text-primary">
                    AI Health Monitor
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary">
                    Emergency
                  </a>
                </li>
                <li>
                  <a href="/subscription" className="hover:text-primary">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Emergency</h3>
              <Button className="w-full mb-4">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
              <p className="text-sm text-muted-foreground">24/7 emergency support available</p>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Swasthyasathi. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="grid grid-cols-5 gap-1">
          <a href="/" className="flex flex-col items-center py-2 px-1 text-primary">
            <Heart className="w-5 h-5" />
            <span className="text-xs mt-1">Home</span>
          </a>
          <a href="/teleconsultation" className="flex flex-col items-center py-2 px-1 text-muted-foreground">
            <Stethoscope className="w-5 h-5" />
            <span className="text-xs mt-1">Doctor</span>
          </a>
          <a href="/health-van" className="flex flex-col items-center py-2 px-1 text-muted-foreground">
            <Truck className="w-5 h-5" />
            <span className="text-xs mt-1">Health Van</span>
          </a>
          <a href="/medicine" className="flex flex-col items-center py-2 px-1 text-muted-foreground">
            <Pill className="w-5 h-5" />
            <span className="text-xs mt-1">Medicine</span>
          </a>
          <a href="/records" className="flex flex-col items-center py-2 px-1 text-muted-foreground">
            <Shield className="w-5 h-5" />
            <span className="text-xs mt-1">Records</span>
          </a>
        </div>
      </div>
    </div>
  )
}
