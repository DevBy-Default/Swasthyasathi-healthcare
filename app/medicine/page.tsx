"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  ShoppingCart,
  Truck,
  MapPin,
  Clock,
  CheckCircle,
  Package,
  Heart,
  ArrowLeft,
  Plus,
  Minus,
  Star,
  Filter,
  Phone,
  CreditCard,
  FileText,
} from "lucide-react"

interface Medicine {
  id: string
  name: string
  genericName: string
  price: number
  originalPrice?: number
  category: string
  manufacturer: string
  description: string
  dosage: string
  prescriptionRequired: boolean
  inStock: boolean
  rating: number
  reviews: number
  image: string
}

interface CartItem extends Medicine {
  quantity: number
}

interface Order {
  id: string
  status: "confirmed" | "preparing" | "shipped" | "out-for-delivery" | "delivered"
  items: CartItem[]
  total: number
  orderDate: string
  estimatedDelivery: string
  trackingId: string
  deliveryAddress: string
  currentLocation?: string
}

export default function MedicineDeliveryPage() {
  const [activeTab, setActiveTab] = useState("browse")
  const [searchQuery, setSearchQuery] = useState("")
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState("all")

  const medicines: Medicine[] = [
    {
      id: "med-1",
      name: "Paracetamol 500mg",
      genericName: "Acetaminophen",
      price: 25,
      originalPrice: 30,
      category: "Pain Relief",
      manufacturer: "HealthCorp",
      description: "Effective pain relief and fever reducer",
      dosage: "1-2 tablets every 4-6 hours",
      prescriptionRequired: false,
      inStock: true,
      rating: 4.5,
      reviews: 234,
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: "med-2",
      name: "Amoxicillin 250mg",
      genericName: "Amoxicillin",
      price: 120,
      category: "Antibiotics",
      manufacturer: "MediPharm",
      description: "Broad-spectrum antibiotic for bacterial infections",
      dosage: "As prescribed by doctor",
      prescriptionRequired: true,
      inStock: true,
      rating: 4.8,
      reviews: 156,
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: "med-3",
      name: "Vitamin D3 1000 IU",
      genericName: "Cholecalciferol",
      price: 180,
      originalPrice: 220,
      category: "Vitamins",
      manufacturer: "NutriHealth",
      description: "Essential vitamin for bone health and immunity",
      dosage: "1 tablet daily with food",
      prescriptionRequired: false,
      inStock: true,
      rating: 4.3,
      reviews: 89,
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: "med-4",
      name: "Metformin 500mg",
      genericName: "Metformin HCl",
      price: 85,
      category: "Diabetes",
      manufacturer: "DiabetCare",
      description: "Blood sugar control medication for Type 2 diabetes",
      dosage: "As prescribed by doctor",
      prescriptionRequired: true,
      inStock: false,
      rating: 4.6,
      reviews: 312,
      image: "/placeholder.svg?height=100&width=100",
    },
  ]

  const currentOrder: Order = {
    id: "ORD-2024-001",
    status: "out-for-delivery",
    items: [
      { ...medicines[0], quantity: 2 },
      { ...medicines[2], quantity: 1 },
    ],
    total: 230,
    orderDate: "Dec 18, 2024",
    estimatedDelivery: "Today, 6:00 PM",
    trackingId: "TRK123456789",
    deliveryAddress: "123 Health Street, Medical District, City - 110001",
    currentLocation: "Out for delivery - Last mile hub",
  }

  const categories = ["all", "Pain Relief", "Antibiotics", "Vitamins", "Diabetes", "Heart Care"]

  const filteredMedicines = medicines.filter((medicine) => {
    const matchesSearch =
      medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      medicine.genericName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || medicine.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (medicine: Medicine) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === medicine.id)
      if (existing) {
        return prev.map((item) => (item.id === medicine.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...medicine, quantity: 1 }]
    })
  }

  const updateQuantity = (id: string, change: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, item.quantity + change) } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const getOrderStatusProgress = (status: string) => {
    const statusMap = {
      confirmed: 20,
      preparing: 40,
      shipped: 60,
      "out-for-delivery": 80,
      delivered: 100,
    }
    return statusMap[status as keyof typeof statusMap] || 0
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "text-green-600 bg-green-50"
      case "out-for-delivery":
        return "text-blue-600 bg-blue-50"
      case "shipped":
        return "text-purple-600 bg-purple-50"
      default:
        return "text-yellow-600 bg-yellow-50"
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
            <Badge variant="secondary">Medicine Delivery</Badge>
            <Button variant="outline" size="sm" className="relative bg-transparent">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart
              {cartItemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 rounded-full p-0 flex items-center justify-center text-xs">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Medicine Delivery</h1>
          <p className="text-muted-foreground">Order prescribed medicines and track delivery</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="browse">Browse Medicines</TabsTrigger>
            <TabsTrigger value="prescriptions">My Prescriptions</TabsTrigger>
            <TabsTrigger value="track">Track Order</TabsTrigger>
          </TabsList>

          {/* Browse Medicines Tab */}
          <TabsContent value="browse" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search medicines..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-border rounded-md bg-background"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMedicines.map((medicine) => (
                <Card key={medicine.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">{medicine.name}</CardTitle>
                        <CardDescription className="text-sm">{medicine.genericName}</CardDescription>
                      </div>
                      <img
                        src={medicine.image || "/placeholder.svg"}
                        alt={medicine.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-bold text-primary">₹{medicine.price}</span>
                          {medicine.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              ₹{medicine.originalPrice}
                            </span>
                          )}
                        </div>
                        <Badge variant="outline">{medicine.category}</Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{medicine.rating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">({medicine.reviews} reviews)</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <p className="text-muted-foreground">{medicine.description}</p>
                      <p>
                        <span className="font-medium">Dosage:</span> {medicine.dosage}
                      </p>
                      <p>
                        <span className="font-medium">Manufacturer:</span> {medicine.manufacturer}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {medicine.prescriptionRequired && (
                          <Badge variant="secondary" className="text-xs">
                            <FileText className="w-3 h-3 mr-1" />
                            Rx Required
                          </Badge>
                        )}
                        {!medicine.inStock && (
                          <Badge variant="destructive" className="text-xs">
                            Out of Stock
                          </Badge>
                        )}
                      </div>
                      <Button
                        size="sm"
                        onClick={() => addToCart(medicine)}
                        disabled={!medicine.inStock}
                        className="flex items-center space-x-1"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <Card className="fixed bottom-4 right-4 w-80 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <ShoppingCart className="w-5 h-5" />
                    <span>Cart ({cartItemCount} items)</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="max-h-32 overflow-y-auto space-y-2">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-sm">
                        <span className="flex-1 truncate">{item.name}</span>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-6 h-6 p-0 bg-transparent"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-6 h-6 p-0 bg-transparent"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between font-semibold">
                      <span>Total: ₹{cartTotal}</span>
                    </div>
                    <Button className="w-full mt-2">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Checkout
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Prescriptions Tab */}
          <TabsContent value="prescriptions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Prescriptions</CardTitle>
                <CardDescription>Upload and manage your prescriptions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Upload Prescription</h3>
                  <p className="text-muted-foreground mb-4">Upload a photo of your prescription to order medicines</p>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Upload Prescription
                  </Button>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Recent Prescriptions</h4>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-medium">Dr. Priya Sharma</h5>
                          <p className="text-sm text-muted-foreground">Uploaded on Dec 15, 2024</p>
                          <p className="text-sm">3 medicines prescribed</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Verified</Badge>
                          <Button size="sm">Order Now</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Track Order Tab */}
          <TabsContent value="track" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="w-5 h-5" />
                  <span>Order Tracking</span>
                </CardTitle>
                <CardDescription>Track your medicine delivery in real-time</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Order Summary */}
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">Order #{currentOrder.id}</h3>
                      <p className="text-sm text-muted-foreground">Placed on {currentOrder.orderDate}</p>
                    </div>
                    <Badge className={getStatusColor(currentOrder.status)}>
                      {currentOrder.status.replace("-", " ").toUpperCase()}
                    </Badge>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p>
                        <span className="font-medium">Tracking ID:</span> {currentOrder.trackingId}
                      </p>
                      <p>
                        <span className="font-medium">Estimated Delivery:</span> {currentOrder.estimatedDelivery}
                      </p>
                    </div>
                    <div>
                      <p>
                        <span className="font-medium">Total Amount:</span> ₹{currentOrder.total}
                      </p>
                      <p>
                        <span className="font-medium">Items:</span> {currentOrder.items.length} medicines
                      </p>
                    </div>
                  </div>
                </div>

                {/* Delivery Progress */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">Delivery Progress</h4>
                    <span className="text-sm text-muted-foreground">
                      {getOrderStatusProgress(currentOrder.status)}% Complete
                    </span>
                  </div>
                  <Progress value={getOrderStatusProgress(currentOrder.status)} className="h-3" />

                  <div className="space-y-4">
                    {[
                      { status: "confirmed", label: "Order Confirmed", time: "Dec 18, 10:30 AM", completed: true },
                      { status: "preparing", label: "Preparing Order", time: "Dec 18, 11:15 AM", completed: true },
                      { status: "shipped", label: "Order Shipped", time: "Dec 18, 2:45 PM", completed: true },
                      {
                        status: "out-for-delivery",
                        label: "Out for Delivery",
                        time: "Dec 18, 4:30 PM",
                        completed: true,
                        current: true,
                      },
                      { status: "delivered", label: "Delivered", time: "Expected by 6:00 PM", completed: false },
                    ].map((step, index) => (
                      <div key={index} className="flex items-center space-x-4">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            step.completed ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                          } ${step.current ? "ring-2 ring-primary ring-offset-2" : ""}`}
                        >
                          {step.completed ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                        </div>
                        <div className="flex-1">
                          <h5 className={`font-medium ${step.current ? "text-primary" : ""}`}>{step.label}</h5>
                          <p className="text-sm text-muted-foreground">{step.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Current Location */}
                {currentOrder.currentLocation && (
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Truck className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h5 className="font-medium">Current Location</h5>
                          <p className="text-sm text-muted-foreground">{currentOrder.currentLocation}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Delivery Address */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <h5 className="font-medium mb-1">Delivery Address</h5>
                        <p className="text-sm text-muted-foreground">{currentOrder.deliveryAddress}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Options */}
                <div className="flex space-x-4">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Delivery Partner
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <MapPin className="w-4 h-4 mr-2" />
                    Track on Map
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
