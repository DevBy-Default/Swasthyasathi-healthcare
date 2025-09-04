"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Heart, ArrowLeft, Check, X, Star, Users, Phone, CreditCard, Gift, Zap, Crown } from "lucide-react"

interface PlanFeature {
  name: string
  basic: boolean | string
  family: boolean | string
  premium: boolean | string
}

interface Plan {
  id: string
  name: string
  description: string
  monthlyPrice: number
  yearlyPrice: number
  originalMonthlyPrice?: number
  originalYearlyPrice?: number
  popular?: boolean
  icon: any
  color: string
  features: string[]
  limitations?: string[]
}

export default function SubscriptionPage() {
  const [isYearly, setIsYearly] = useState(false)

  const plans: Plan[] = [
    {
      id: "basic",
      name: "Basic",
      description: "Essential healthcare for individuals",
      monthlyPrice: 299,
      yearlyPrice: 2990,
      originalMonthlyPrice: 399,
      originalYearlyPrice: 3990,
      icon: Heart,
      color: "text-blue-600",
      features: [
        "2 Teleconsultations per month",
        "Basic health monitoring",
        "Medicine delivery (standard)",
        "Digital health records",
        "Emergency support (24/7)",
        "Health van notifications",
      ],
      limitations: ["No family coverage", "Limited AI insights", "Standard delivery only"],
    },
    {
      id: "family",
      name: "Family",
      description: "Complete healthcare for your family",
      monthlyPrice: 799,
      yearlyPrice: 7990,
      originalMonthlyPrice: 999,
      originalYearlyPrice: 9990,
      popular: true,
      icon: Users,
      color: "text-green-600",
      features: [
        "Unlimited teleconsultations",
        "Coverage for up to 6 family members",
        "Advanced AI health monitoring",
        "Priority medicine delivery",
        "Family health dashboard",
        "Preventive care reminders",
        "Health van priority booking",
        "Annual health checkups",
      ],
    },
    {
      id: "premium",
      name: "Premium",
      description: "VIP healthcare with exclusive benefits",
      monthlyPrice: 1499,
      yearlyPrice: 14990,
      originalMonthlyPrice: 1799,
      originalYearlyPrice: 17990,
      icon: Crown,
      color: "text-purple-600",
      features: [
        "Everything in Family plan",
        "Dedicated health manager",
        "Same-day medicine delivery",
        "Home visit consultations",
        "Specialist consultations included",
        "Advanced diagnostics coverage",
        "International telemedicine",
        "Concierge health services",
        "Health insurance assistance",
      ],
    },
  ]

  const planFeatures: PlanFeature[] = [
    { name: "Teleconsultations", basic: "2 per month", family: "Unlimited", premium: "Unlimited + Specialists" },
    { name: "Family Members", basic: "1", family: "Up to 6", premium: "Up to 6" },
    { name: "AI Health Monitoring", basic: "Basic", family: "Advanced", premium: "Premium + Predictive" },
    { name: "Medicine Delivery", basic: "Standard (2-3 days)", family: "Priority (1-2 days)", premium: "Same day" },
    { name: "Health Records", basic: true, family: true, premium: true },
    { name: "Emergency Support", basic: true, family: true, premium: true },
    { name: "Health Van Access", basic: "Notifications only", family: "Priority booking", premium: "VIP access" },
    { name: "Annual Checkups", basic: false, family: "1 per member", premium: "2 per member" },
    { name: "Home Visits", basic: false, family: false, premium: true },
    { name: "Dedicated Manager", basic: false, family: false, premium: true },
    { name: "International Support", basic: false, family: false, premium: true },
  ]

  const getPrice = (plan: Plan) => (isYearly ? plan.yearlyPrice : plan.monthlyPrice)
  const getOriginalPrice = (plan: Plan) => (isYearly ? plan.originalYearlyPrice : plan.originalMonthlyPrice)

  const getSavings = (plan: Plan) => {
    if (!isYearly) return 0
    const monthlyTotal = plan.monthlyPrice * 12
    return monthlyTotal - plan.yearlyPrice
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
          <Badge variant="secondary">Subscription Plans</Badge>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Choose Your Healthcare Plan</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Affordable healthcare plans designed for individuals and families. Get the care you deserve.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className={`text-sm ${!isYearly ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
              Monthly
            </span>
            <Switch checked={isYearly} onCheckedChange={setIsYearly} />
            <span className={`text-sm ${isYearly ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
              Yearly
            </span>
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100 ml-2">
              <Gift className="w-3 h-3 mr-1" />
              Save up to 25%
            </Badge>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => {
            const Icon = plan.icon
            const price = getPrice(plan)
            const originalPrice = getOriginalPrice(plan)
            const savings = getSavings(plan)

            return (
              <Card
                key={plan.id}
                className={`relative hover:shadow-lg transition-all duration-300 ${
                  plan.popular ? "border-2 border-primary scale-105" : "border border-border"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      <Star className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 ${plan.color} bg-current/10 rounded-2xl flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className={`w-8 h-8 ${plan.color}`} />
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Pricing */}
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <span className="text-4xl font-bold text-foreground">₹{price}</span>
                      <span className="text-muted-foreground">/{isYearly ? "year" : "month"}</span>
                    </div>
                    {originalPrice && (
                      <div className="flex items-center justify-center space-x-2">
                        <span className="text-lg text-muted-foreground line-through">₹{originalPrice}</span>
                        {savings > 0 && (
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Save ₹{savings}</Badge>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                    {plan.limitations?.map((limitation, index) => (
                      <div key={index} className="flex items-start space-x-3 opacity-60">
                        <X className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{limitation}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-primary hover:bg-primary/90"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                    size="lg"
                  >
                    {plan.popular ? (
                      <>
                        <Zap className="w-4 h-4 mr-2" />
                        Get Started
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-4 h-4 mr-2" />
                        Choose Plan
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    {isYearly ? "Billed annually" : "Billed monthly"} • Cancel anytime
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Feature Comparison Table */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">Compare Plans</h2>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 font-semibold">Features</th>
                      <th className="text-center p-4 font-semibold">Basic</th>
                      <th className="text-center p-4 font-semibold bg-primary/5">
                        Family
                        <Badge className="ml-2 bg-primary text-primary-foreground">Popular</Badge>
                      </th>
                      <th className="text-center p-4 font-semibold">Premium</th>
                    </tr>
                  </thead>
                  <tbody>
                    {planFeatures.map((feature, index) => (
                      <tr key={index} className="border-b border-border last:border-b-0">
                        <td className="p-4 font-medium">{feature.name}</td>
                        <td className="p-4 text-center">
                          {typeof feature.basic === "boolean" ? (
                            feature.basic ? (
                              <Check className="w-5 h-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-500 mx-auto" />
                            )
                          ) : (
                            <span className="text-sm">{feature.basic}</span>
                          )}
                        </td>
                        <td className="p-4 text-center bg-primary/5">
                          {typeof feature.family === "boolean" ? (
                            feature.family ? (
                              <Check className="w-5 h-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-500 mx-auto" />
                            )
                          ) : (
                            <span className="text-sm font-medium">{feature.family}</span>
                          )}
                        </td>
                        <td className="p-4 text-center">
                          {typeof feature.premium === "boolean" ? (
                            feature.premium ? (
                              <Check className="w-5 h-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-500 mx-auto" />
                            )
                          ) : (
                            <span className="text-sm">{feature.premium}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: "Can I change my plan anytime?",
                answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.",
              },
              {
                question: "Is there a free trial available?",
                answer: "We offer a 7-day free trial for all plans. No credit card required to start.",
              },
              {
                question: "What happens if I cancel?",
                answer: "You can cancel anytime. Your plan remains active until the end of your billing period.",
              },
              {
                question: "Are there any hidden fees?",
                answer: "No hidden fees. The price you see is what you pay. All features are included in your plan.",
              },
              {
                question: "How does family coverage work?",
                answer: "Family plans cover up to 6 members. Each member gets their own health profile and access.",
              },
              {
                question: "Is my health data secure?",
                answer: "Yes, we use bank-level encryption and comply with all healthcare data protection standards.",
              },
            ].map((faq, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of families who trust Swasthyasathi for their healthcare needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              <Zap className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              <Phone className="w-5 h-5 mr-2" />
              Talk to Expert
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            No credit card required • 7-day free trial • Cancel anytime
          </p>
        </div>
      </div>
    </div>
  )
}
