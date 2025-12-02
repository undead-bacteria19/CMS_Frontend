import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Calendar, User, Stethoscope, FileText, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

const mockEncounter = {
  id: '1',
  patient: {
    name: 'Sarah Johnson',
    mrn: 'MRN001',
    dob: '1985-03-15',
    age: 39,
  },
  provider: 'Dr. Smith',
  date: '2024-01-15',
  time: '10:30 AM',
  type: 'Outpatient',
  status: 'In Progress',
  chiefComplaint: 'Fever and cough for 3 days',
  vitals: {
    temperature: '101.2°F',
    bloodPressure: '125/82 mmHg',
    heartRate: '88 bpm',
    respiratoryRate: '18 bpm',
    oxygenSaturation: '97%',
    weight: '145 lbs',
    height: '65 in',
  },
  assessment: {
    subjective: 'Patient reports fever up to 101.2°F for the past 3 days, accompanied by productive cough with yellowish sputum. Denies chest pain, shortness of breath, or wheezing. No recent travel or sick contacts.',
    objective: 'Patient appears mildly ill but in no acute distress. Lungs: Decreased breath sounds in left lower lobe with crackles. Heart: Regular rate and rhythm, no murmurs. No lymphadenopathy.',
    assessment: 'Community-acquired pneumonia, left lower lobe',
    plan: 'Start antibiotic therapy with Azithromycin 500mg PO daily for 5 days. Increase fluid intake. Return if symptoms worsen or new symptoms develop. Follow-up in 1 week.',
  },
  prescriptions: [
    {
      medication: 'Azithromycin',
      dosage: '500mg',
      frequency: 'Once daily',
      duration: '5 days',
      instructions: 'Take with or without food',
    },
    {
      medication: 'Guaifenesin',
      dosage: '400mg',
      frequency: 'Every 4 hours as needed',
      duration: '7 days',
      instructions: 'Take with plenty of water',
    },
  ],
  labOrders: [
    {
      test: 'Complete Blood Count (CBC)',
      status: 'Pending',
      orderedDate: '2024-01-15',
    },
    {
      test: 'Chest X-Ray',
      status: 'Completed',
      orderedDate: '2024-01-15',
      results: 'Left lower lobe infiltrate consistent with pneumonia',
    },
  ],
};

export default function EncounterDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/encounters')}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Encounter Details</h1>
            <p className="text-muted-foreground">
              {mockEncounter.patient.name} - {mockEncounter.date}
            </p>
          </div>
        </div>
        <Button onClick={() => navigate(`/encounters/${id}/edit`)}>
          <Edit className="mr-2 h-4 w-4" />
          Edit Encounter
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center space-y-0 pb-2">
            <User className="h-4 w-4 text-muted-foreground mr-2" />
            <CardTitle className="text-sm font-medium">Patient</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockEncounter.patient.name}</div>
            <p className="text-xs text-muted-foreground">
              MRN: {mockEncounter.patient.mrn} | Age: {mockEncounter.patient.age}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center space-y-0 pb-2">
            <Stethoscope className="h-4 w-4 text-muted-foreground mr-2" />
            <CardTitle className="text-sm font-medium">Provider</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockEncounter.provider}</div>
            <p className="text-xs text-muted-foreground">{mockEncounter.type}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center space-y-0 pb-2">
            <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
            <CardTitle className="text-sm font-medium">Date & Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockEncounter.date}</div>
            <p className="text-xs text-muted-foreground">{mockEncounter.time}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Chief Complaint</CardTitle>
              <CardDescription>Primary reason for visit</CardDescription>
            </div>
            <Badge variant={mockEncounter.status === 'Completed' ? 'default' : 'secondary'}>
              {mockEncounter.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-foreground">{mockEncounter.chiefComplaint}</p>
        </CardContent>
      </Card>

      <Tabs defaultValue="vitals" className="space-y-4">
        <TabsList>
          <TabsTrigger value="vitals">
            <Activity className="mr-2 h-4 w-4" />
            Vital Signs
          </TabsTrigger>
          <TabsTrigger value="soap">
            <FileText className="mr-2 h-4 w-4" />
            SOAP Notes
          </TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="labs">Lab Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="vitals">
          <Card>
            <CardHeader>
              <CardTitle>Vital Signs</CardTitle>
              <CardDescription>Current vital signs measurements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Temperature</p>
                  <p className="text-2xl font-bold">{mockEncounter.vitals.temperature}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Blood Pressure</p>
                  <p className="text-2xl font-bold">{mockEncounter.vitals.bloodPressure}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Heart Rate</p>
                  <p className="text-2xl font-bold">{mockEncounter.vitals.heartRate}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Respiratory Rate</p>
                  <p className="text-2xl font-bold">{mockEncounter.vitals.respiratoryRate}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">O2 Saturation</p>
                  <p className="text-2xl font-bold">{mockEncounter.vitals.oxygenSaturation}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Weight</p>
                  <p className="text-2xl font-bold">{mockEncounter.vitals.weight}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Height</p>
                  <p className="text-2xl font-bold">{mockEncounter.vitals.height}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="soap">
          <Card>
            <CardHeader>
              <CardTitle>SOAP Notes</CardTitle>
              <CardDescription>Subjective, Objective, Assessment, and Plan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Subjective</h3>
                <p className="text-muted-foreground">{mockEncounter.assessment.subjective}</p>
              </div>
              <Separator />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Objective</h3>
                <p className="text-muted-foreground">{mockEncounter.assessment.objective}</p>
              </div>
              <Separator />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Assessment</h3>
                <p className="text-muted-foreground">{mockEncounter.assessment.assessment}</p>
              </div>
              <Separator />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Plan</h3>
                <p className="text-muted-foreground">{mockEncounter.assessment.plan}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prescriptions">
          <Card>
            <CardHeader>
              <CardTitle>Prescriptions</CardTitle>
              <CardDescription>Medications prescribed during this encounter</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockEncounter.prescriptions.map((prescription, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{prescription.medication}</h4>
                      <Badge variant="outline">{prescription.duration}</Badge>
                    </div>
                    <div className="grid gap-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Dosage:</span>
                        <span className="font-medium">{prescription.dosage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Frequency:</span>
                        <span className="font-medium">{prescription.frequency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Instructions:</span>
                        <span className="font-medium">{prescription.instructions}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="labs">
          <Card>
            <CardHeader>
              <CardTitle>Lab Orders</CardTitle>
              <CardDescription>Laboratory tests ordered during this encounter</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockEncounter.labOrders.map((lab, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{lab.test}</h4>
                      <Badge variant={lab.status === 'Completed' ? 'default' : 'secondary'}>
                        {lab.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Ordered: {lab.orderedDate}
                    </p>
                    {lab.results && (
                      <div className="mt-2 pt-2 border-t">
                        <p className="text-sm font-medium">Results:</p>
                        <p className="text-sm text-muted-foreground">{lab.results}</p>
                      </div>
                    )}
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
