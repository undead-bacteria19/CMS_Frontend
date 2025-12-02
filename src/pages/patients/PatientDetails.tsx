import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Edit, FileText, User, Phone, Mail, MapPin, Calendar, Droplet, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

// Mock patient data
const mockPatient = {
  id: '1',
  mrn: 'MRN001',
  firstName: 'Sarah',
  lastName: 'Johnson',
  dateOfBirth: '1985-03-15',
  gender: 'Female',
  phone: '+1234567890',
  email: 'sarah.johnson@email.com',
  address: '123 Main Street',
  city: 'New York',
  state: 'NY',
  zipCode: '10001',
  status: 'Active',
  bloodGroup: 'O+',
  allergies: 'Penicillin, Peanuts',
  emergencyContactName: 'John Johnson',
  emergencyContactPhone: '+1234567891',
  emergencyContactRelation: 'Spouse',
  insuranceProvider: 'Blue Cross Blue Shield',
  insurancePolicyNumber: 'BCBS-123456',
  lastVisit: '2024-01-10',
  registrationDate: '2020-05-15',
};

const mockVitals = [
  { date: '2024-01-10', bloodPressure: '120/80', heartRate: '72', temperature: '98.6°F', weight: '150 lbs', height: '5\'6"' },
  { date: '2023-12-05', bloodPressure: '118/78', heartRate: '70', temperature: '98.4°F', weight: '148 lbs', height: '5\'6"' },
];

const mockAppointments = [
  { id: '1', date: '2024-01-15', time: '10:00 AM', type: 'Follow-up', doctor: 'Dr. Smith', status: 'Scheduled' },
  { id: '2', date: '2024-01-10', time: '2:30 PM', type: 'Check-up', doctor: 'Dr. Johnson', status: 'Completed' },
];

const mockPrescriptions = [
  { id: '1', medication: 'Lisinopril 10mg', prescribedBy: 'Dr. Smith', date: '2024-01-10', instructions: 'Once daily', status: 'Active' },
  { id: '2', medication: 'Metformin 500mg', prescribedBy: 'Dr. Johnson', date: '2023-11-15', instructions: 'Twice daily with meals', status: 'Active' },
];

export default function PatientDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/patients')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{mockPatient.firstName} {mockPatient.lastName}</h1>
            <p className="text-muted-foreground">
              MRN: {mockPatient.mrn} • {mockPatient.gender} • {mockPatient.dateOfBirth}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate(`/patients/${id}/history`)}>
            <FileText className="mr-2 h-4 w-4" />
            Medical History
          </Button>
          <Button onClick={() => navigate(`/patients/${id}/edit`)}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Patient
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant={mockPatient.status === 'Active' ? 'default' : 'secondary'}>
              {mockPatient.status}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Last Visit</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{mockPatient.lastVisit}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Blood Group</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Droplet className="h-5 w-5 text-destructive" />
              <p className="text-2xl font-bold">{mockPatient.bloodGroup}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="vitals">Vitals</TabsTrigger>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Full Name:</span>
                  <span className="font-medium">{mockPatient.firstName} {mockPatient.lastName}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date of Birth:</span>
                  <span className="font-medium">{mockPatient.dateOfBirth}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gender:</span>
                  <span className="font-medium">{mockPatient.gender}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Registration Date:</span>
                  <span className="font-medium">{mockPatient.registrationDate}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-medium text-right">{mockPatient.phone}</span>
                </div>
                <Separator />
                <div className="flex items-start justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium text-right break-all">{mockPatient.email}</span>
                </div>
                <Separator />
                <div className="flex items-start justify-between">
                  <span className="text-muted-foreground">Address:</span>
                  <span className="font-medium text-right">
                    {mockPatient.address}<br />
                    {mockPatient.city}, {mockPatient.state} {mockPatient.zipCode}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Emergency Contact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">{mockPatient.emergencyContactName}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Relation:</span>
                  <span className="font-medium">{mockPatient.emergencyContactRelation}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-medium">{mockPatient.emergencyContactPhone}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Medical Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Blood Group:</span>
                  <span className="font-medium">{mockPatient.bloodGroup}</span>
                </div>
                <Separator />
                <div className="flex items-start justify-between">
                  <span className="text-muted-foreground">Allergies:</span>
                  <span className="font-medium text-right text-destructive">{mockPatient.allergies}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Insurance:</span>
                  <span className="font-medium text-right">{mockPatient.insuranceProvider}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Policy Number:</span>
                  <span className="font-medium">{mockPatient.insurancePolicyNumber}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="vitals">
          <Card>
            <CardHeader>
              <CardTitle>Vital Signs History</CardTitle>
              <CardDescription>Recent vital measurements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockVitals.map((vital, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{vital.date}</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">BP:</span>
                        <p className="font-medium">{vital.bloodPressure}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">HR:</span>
                        <p className="font-medium">{vital.heartRate} bpm</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Temp:</span>
                        <p className="font-medium">{vital.temperature}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Weight:</span>
                        <p className="font-medium">{vital.weight}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Height:</span>
                        <p className="font-medium">{vital.height}</p>
                      </div>
                    </div>
                    {index < mockVitals.length - 1 && <Separator className="mt-4" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appointments">
          <Card>
            <CardHeader>
              <CardTitle>Appointment History</CardTitle>
              <CardDescription>Past and upcoming appointments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{appointment.date} at {appointment.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {appointment.type} with {appointment.doctor}
                      </p>
                    </div>
                    <Badge variant={appointment.status === 'Completed' ? 'secondary' : 'default'}>
                      {appointment.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prescriptions">
          <Card>
            <CardHeader>
              <CardTitle>Active Prescriptions</CardTitle>
              <CardDescription>Current medications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPrescriptions.map((prescription) => (
                  <div key={prescription.id}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="space-y-1">
                        <p className="font-medium">{prescription.medication}</p>
                        <p className="text-sm text-muted-foreground">
                          Prescribed by {prescription.prescribedBy} on {prescription.date}
                        </p>
                        <p className="text-sm">{prescription.instructions}</p>
                      </div>
                      <Badge>{prescription.status}</Badge>
                    </div>
                    <Separator />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
