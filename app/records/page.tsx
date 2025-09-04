"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  ArrowLeft,
  Download,
  Share2,
  Calendar,
  FileText,
  Activity,
  Pill,
  TestTube,
  Stethoscope,
  Shield,
  QrCode,
  Phone,
  Mail,
  MapPin,
  User,
  CreditCard,
  Eye,
  Plus,
  Filter,
} from "lucide-react"

interface MedicalRecord {
  id: string
  type: "consultation" | "prescription" | "test" | "vaccination" | "surgery" | "checkup"
  title: string
  description: string
  doctor: string
  hospital: string
  date: string
  status: "completed" | "pending" | "scheduled"
  documents?: string[]
  results?: any
}

interface PatientInfo {
  id: string
  name: string
  dateOfBirth: string
  gender: string
  bloodGroup: string
  phone: string
  email: string
  address: string
  emergencyContact: {
    name: string
    relation: string
    phone: string
  }
  insuranceId: string
  allergies: string[]
  chronicConditions: string[]
  avatar: string
}

export default function PatientRecordsPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedRecordType, setSelectedRecordType] = useState("all")

  const patientInfo: PatientInfo = {
    id: "SWS-2024-001234",
    name: "Rajesh Kumar",
    dateOfBirth: "March 15, 1985",
    gender: "Male",
    bloodGroup: "B+",
    phone: "+91 98765 43210",
    email: "rajesh.kumar@email.com",
    address: "123 Health Street, Medical District, New Delhi - 110001",
    emergencyContact: {
      name: "Priya Kumar",
      relation: "Spouse",
      phone: "+91 98765 43211",
    },
    insuranceId: "INS-789456123",
    allergies: ["Penicillin", "Peanuts"],
    chronicConditions: ["Hypertension", "Type 2 Diabetes"],
    avatar: "/placeholder.svg?height=150&width=150",
  }

  const medicalRecords: MedicalRecord[] = [
    {
      id: "rec-1",
      type: "consultation",
      title: "General Checkup",
      description: "Routine health checkup with blood pressure and diabetes monitoring",
      doctor: "Dr. Priya Sharma",
      hospital: "Swasthyasathi Health Center",
      date: "Dec 15, 2024",
      status: "completed",
      documents: ["Consultation Report", "Prescription"],
      results: {
        bloodPressure: "142/90 mmHg",
        bloodSugar: "145 mg/dL",
        weight: "75 kg",
        recommendations: ["Continue medication", "Regular exercise", "Diet control"],
      },
    },
    {
      id: "rec-2",
      type: "test",
      title: "Blood Test - Complete Panel",
      description: "Comprehensive blood work including CBC, lipid profile, and HbA1c",
      doctor: "Dr. Amit Patel",
      hospital: "City Diagnostic Center",
      date: "Dec 10, 2024",
      status: "completed",
      documents: ["Lab Report"],
      results: {
        hemoglobin: "13.5 g/dL",
        cholesterol: "220 mg/dL",
        hba1c: "7.2%",
        status: "Some values elevated",
      },
    },
    {
      id: "rec-3",
      type: "prescription",
      title: "Diabetes Medication Refill",
      description: "Monthly prescription refill for diabetes management",
      doctor: "Dr. Priya Sharma",
      hospital: "Swasthyasathi Health Center",
      date: "Dec 8, 2024",
      status: "completed",
      documents: ["Prescription"],
      results: {
        medications: ["Metformin 500mg - 2x daily", "Glimepiride 2mg - 1x daily"],
        duration: "30 days",
        nextRefill: "Jan 8, 2025",
      },
    },
    {
      id: "rec-4",
      type: "vaccination",
      title: "Annual Flu Vaccination",
      description: "Seasonal influenza vaccine administration",
      doctor: "Dr. Sunita Gupta",
      hospital: "Community Health Center",
      date: "Nov 20, 2024",
      status: "completed",
      documents: ["Vaccination Certificate"],
    },
    {
      id: "rec-5",
      type: "checkup",
      title: "Cardiology Consultation",
      description: "Follow-up for hypertension management",
      doctor: "Dr. Rajesh Cardio",
      hospital: "Heart Care Clinic",
      date: "Dec 25, 2024",
      status: "scheduled",
      documents: [],
    },
  ]

  const getRecordIcon = (type: string) => {
    switch (type) {
      case "consultation":
        return <Stethoscope className="w-5 h-5" />
      case "prescription":
        return <Pill className="w-5 h-5" />
      case "test":
        return <TestTube className="w-5 h-5" />
      case "vaccination":
        return <Shield className="w-5 h-5" />
      case "surgery":
        return <Activity className="w-5 h-5" />
      case "checkup":
        return <Heart className="w-5 h-5" />
      default:
        return <FileText className="w-5 h-5" />
    }
  }

  const getRecordColor = (type: string) => {
    switch (type) {
      case "consultation":
        return "text-blue-600 bg-blue-50"
      case "prescription":
        return "text-green-600 bg-green-50"
      case "test":
        return "text-purple-600 bg-purple-50"
      case "vaccination":
        return "text-yellow-600 bg-yellow-50"
      case "surgery":
        return "text-red-600 bg-red-50"
      case "checkup":
        return "text-pink-600 bg-pink-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Scheduled</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const filteredRecords = medicalRecords.filter((record) =>
    selectedRecordType === "all" ? true : record.type === selectedRecordType,
  )

  const recordTypes = ["all", "consultation", "prescription", "test", "vaccination", "checkup"]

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
            <Badge variant="secondary">Health Records</Badge>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Health Records</h1>
          <p className="text-muted-foreground">Secure access to your complete medical history</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="timeline">Medical Timeline</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="emergency">Emergency Info</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Digital Health ID Card */}
              <div className="lg:col-span-1">
                <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Heart className="w-6 h-6" />
                        <span className="font-bold">Swasthyasathi</span>
                      </div>
                      <QrCode className="w-8 h-8" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-20 h-20 border-4 border-primary-foreground/20">
                        <AvatarImage src={patientInfo.avatar || "/placeholder.svg"} alt={patientInfo.name} />
                        <AvatarFallback className="text-primary text-lg">
                          {patientInfo.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-bold">{patientInfo.name}</h3>
                        <p className="text-primary-foreground/80">Patient ID: {patientInfo.id}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-primary-foreground/80">Date of Birth</p>
                        <p className="font-semibold">{patientInfo.dateOfBirth}</p>
                      </div>
                      <div>
                        <p className="text-primary-foreground/80">Blood Group</p>
                        <p className="font-semibold">{patientInfo.bloodGroup}</p>
                      </div>
                      <div>
                        <p className="text-primary-foreground/80">Gender</p>
                        <p className="font-semibold">{patientInfo.gender}</p>
                      </div>
                      <div>
                        <p className="text-primary-foreground/80">Insurance</p>
                        <p className="font-semibold">{patientInfo.insuranceId}</p>
                      </div>
                    </div>

                    <div className="flex space-x-2 pt-2">
                      <Button variant="secondary" size="sm" className="flex-1">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button variant="secondary" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        View QR
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Health Summary */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Health Summary</CardTitle>
                    <CardDescription>Current health status and key metrics</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-sm">Chronic Conditions</h4>
                        <div className="space-y-2">
                          {patientInfo.chronicConditions.map((condition, index) => (
                            <Badge key={index} variant="outline" className="mr-2">
                              {condition}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-semibold text-sm">Allergies</h4>
                        <div className="space-y-2">
                          {patientInfo.allergies.map((allergy, index) => (
                            <Badge key={index} variant="destructive" className="mr-2">
                              {allergy}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Stethoscope className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">12</div>
                      <div className="text-sm text-muted-foreground">Total Consultations</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <TestTube className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">8</div>
                      <div className="text-sm text-muted-foreground">Lab Tests</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Pill className="w-8 h-8 text-green-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">15</div>
                      <div className="text-sm text-muted-foreground">Prescriptions</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Medical Timeline Tab */}
          <TabsContent value="timeline" className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Medical Timeline</h2>
                <p className="text-muted-foreground">Chronological view of your medical history</p>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <select
                  value={selectedRecordType}
                  onChange={(e) => setSelectedRecordType(e.target.value)}
                  className="px-3 py-2 border border-border rounded-md bg-background"
                >
                  {recordTypes.map((type) => (
                    <option key={type} value={type}>
                      {type === "all" ? "All Records" : type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-6">
              {filteredRecords.map((record, index) => (
                <div key={record.id} className="flex items-start space-x-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${getRecordColor(record.type)}`}
                    >
                      {getRecordIcon(record.type)}
                    </div>
                    {index < filteredRecords.length - 1 && <div className="w-0.5 h-16 bg-border mt-4"></div>}
                  </div>

                  <Card className="flex-1">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold mb-1">{record.title}</h3>
                          <p className="text-muted-foreground mb-2">{record.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <User className="w-4 h-4" />
                              <span>{record.doctor}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-4 h-4" />
                              <span>{record.hospital}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{record.date}</span>
                            </div>
                          </div>
                        </div>
                        {getStatusBadge(record.status)}
                      </div>

                      {record.results && (
                        <div className="bg-muted/50 rounded-lg p-4 mb-4">
                          <h4 className="font-semibold mb-2">Results & Details</h4>
                          <div className="grid md:grid-cols-2 gap-4 text-sm">
                            {Object.entries(record.results).map(([key, value]) => (
                              <div key={key}>
                                <span className="font-medium capitalize">{key.replace(/([A-Z])/g, " $1").trim()}:</span>
                                <span className="ml-2">{Array.isArray(value) ? value.join(", ") : String(value)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {record.documents && record.documents.length > 0 && (
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Documents:</span>
                          {record.documents.map((doc, docIndex) => (
                            <Button key={docIndex} variant="link" size="sm" className="h-auto p-0 text-primary">
                              {doc}
                            </Button>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Medical Documents</h2>
                <p className="text-muted-foreground">All your health-related documents in one place</p>
              </div>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Upload Document
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: "Blood Test Report", date: "Dec 10, 2024", type: "Lab Report", size: "2.3 MB" },
                { name: "Prescription", date: "Dec 8, 2024", type: "Prescription", size: "1.1 MB" },
                { name: "Vaccination Certificate", date: "Nov 20, 2024", type: "Certificate", size: "0.8 MB" },
                { name: "Consultation Report", date: "Dec 15, 2024", type: "Report", size: "1.5 MB" },
                { name: "Insurance Card", date: "Jan 1, 2024", type: "Insurance", size: "0.5 MB" },
                { name: "Medical History", date: "Dec 1, 2024", type: "Summary", size: "3.2 MB" },
              ].map((doc, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{doc.name}</h3>
                        <p className="text-xs text-muted-foreground">{doc.type}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-muted-foreground">{doc.date}</span>
                          <span className="text-xs text-muted-foreground">{doc.size}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2 mt-3">
                      <Button variant="outline" size="sm" className="flex-1 text-xs bg-transparent">
                        <Eye className="w-3 h-3 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 text-xs bg-transparent">
                        <Download className="w-3 h-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Emergency Info Tab */}
          <TabsContent value="emergency" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Emergency Information</h2>
              <p className="text-muted-foreground">Critical information for emergency situations</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-red-200 bg-red-50/50">
                <CardHeader>
                  <CardTitle className="text-red-700 flex items-center space-x-2">
                    <Shield className="w-5 h-5" />
                    <span>Emergency Contact</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Name</p>
                      <p className="font-semibold">{patientInfo.emergencyContact.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Relation</p>
                      <p className="font-semibold">{patientInfo.emergencyContact.relation}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-semibold">{patientInfo.emergencyContact.phone}</p>
                    </div>
                  </div>
                  <Button className="w-full bg-red-600 hover:bg-red-700">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Emergency Contact
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Medical Alerts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Allergies</h4>
                    <div className="space-y-1">
                      {patientInfo.allergies.map((allergy, index) => (
                        <Badge key={index} variant="destructive" className="mr-2">
                          {allergy}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Chronic Conditions</h4>
                    <div className="space-y-1">
                      {patientInfo.chronicConditions.map((condition, index) => (
                        <Badge key={index} variant="outline" className="mr-2">
                          {condition}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Blood Group</h4>
                    <Badge className="bg-red-100 text-red-800 hover:bg-red-100 text-lg px-4 py-2">
                      {patientInfo.bloodGroup}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-semibold">{patientInfo.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-semibold">{patientInfo.email}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Address</p>
                      <p className="font-semibold">{patientInfo.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Insurance ID</p>
                      <p className="font-semibold">{patientInfo.insuranceId}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
