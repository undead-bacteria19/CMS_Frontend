import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, FileText, Pill, Activity, TestTube, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

const mockPatient = {
  name: 'Sarah Johnson',
  mrn: 'MRN001',
};

const mockEncounters = [
  {
    id: '1',
    date: '2024-01-10',
    type: 'Outpatient Visit',
    provider: 'Dr. Smith',
    chiefComplaint: 'Routine check-up',
    diagnosis: 'Hypertension - controlled',
    notes: 'Patient presents for routine follow-up. Blood pressure well controlled on current medication regimen. Continue current treatment plan.',
    vitals: { bp: '120/80', hr: '72', temp: '98.6°F', weight: '150 lbs' },
  },
  {
    id: '2',
    date: '2023-12-05',
    type: 'Consultation',
    provider: 'Dr. Johnson',
    chiefComplaint: 'Elevated blood pressure',
    diagnosis: 'Essential Hypertension',
    notes: 'New diagnosis of hypertension. Patient counseled on lifestyle modifications including diet and exercise. Started on Lisinopril 10mg daily.',
    vitals: { bp: '145/95', hr: '78', temp: '98.4°F', weight: '148 lbs' },
  },
  {
    id: '3',
    date: '2023-10-20',
    type: 'Annual Physical',
    provider: 'Dr. Smith',
    chiefComplaint: 'Annual wellness exam',
    diagnosis: 'Health maintenance',
    notes: 'Comprehensive physical examination. All systems reviewed. Patient in good general health. Recommended routine screenings up to date.',
    vitals: { bp: '138/88', hr: '75', temp: '98.6°F', weight: '147 lbs' },
  },
];

const mockPrescriptions = [
  {
    id: '1',
    date: '2024-01-10',
    medication: 'Lisinopril 10mg',
    prescriber: 'Dr. Smith',
    instructions: 'Take one tablet by mouth once daily',
    quantity: '90 tablets',
    refills: '3',
    status: 'Active',
  },
  {
    id: '2',
    date: '2023-11-15',
    medication: 'Metformin 500mg',
    prescriber: 'Dr. Johnson',
    instructions: 'Take one tablet by mouth twice daily with meals',
    quantity: '180 tablets',
    refills: '5',
    status: 'Active',
  },
  {
    id: '3',
    date: '2023-08-20',
    medication: 'Amoxicillin 500mg',
    prescriber: 'Dr. Smith',
    instructions: 'Take one capsule three times daily for 10 days',
    quantity: '30 capsules',
    refills: '0',
    status: 'Completed',
  },
];

const mockLabResults = [
  {
    id: '1',
    date: '2024-01-10',
    test: 'Complete Blood Count (CBC)',
    orderedBy: 'Dr. Smith',
    status: 'Completed',
    results: [
      { name: 'WBC', value: '7.5', unit: 'K/uL', range: '4.5-11.0', normal: true },
      { name: 'RBC', value: '4.8', unit: 'M/uL', range: '4.5-5.9', normal: true },
      { name: 'Hemoglobin', value: '14.2', unit: 'g/dL', range: '13.5-17.5', normal: true },
      { name: 'Platelets', value: '245', unit: 'K/uL', range: '150-400', normal: true },
    ],
  },
  {
    id: '2',
    date: '2023-12-05',
    test: 'Basic Metabolic Panel',
    orderedBy: 'Dr. Johnson',
    status: 'Completed',
    results: [
      { name: 'Glucose', value: '95', unit: 'mg/dL', range: '70-100', normal: true },
      { name: 'Sodium', value: '140', unit: 'mmol/L', range: '136-145', normal: true },
      { name: 'Potassium', value: '4.2', unit: 'mmol/L', range: '3.5-5.0', normal: true },
      { name: 'Creatinine', value: '1.0', unit: 'mg/dL', range: '0.7-1.3', normal: true },
    ],
  },
];

const mockProcedures = [
  {
    id: '1',
    date: '2023-11-20',
    procedure: 'ECG (Electrocardiogram)',
    provider: 'Dr. Johnson',
    indication: 'Hypertension evaluation',
    findings: 'Normal sinus rhythm. No acute ST-T wave changes.',
    status: 'Completed',
  },
  {
    id: '2',
    date: '2023-10-20',
    procedure: 'Immunization - Influenza Vaccine',
    provider: 'Nurse Williams',
    indication: 'Annual flu prevention',
    findings: 'Vaccine administered without complications. Patient tolerated well.',
    status: 'Completed',
  },
];

const mockAllergies = [
  { allergen: 'Penicillin', reaction: 'Rash, hives', severity: 'Moderate', dateRecorded: '2015-03-10' },
  { allergen: 'Peanuts', reaction: 'Anaphylaxis', severity: 'Severe', dateRecorded: '2010-06-15' },
];

export default function PatientHistory() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(`/patients/${id}`)}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Medical History - {mockPatient.name}</h1>
          <p className="text-muted-foreground">
            MRN: {mockPatient.mrn}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-destructive" />
            Active Allergies
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockAllergies.map((allergy, index) => (
              <div key={index} className="flex items-center justify-between rounded-lg border border-destructive/20 bg-destructive/5 p-3">
                <div>
                  <p className="font-medium text-destructive">{allergy.allergen}</p>
                  <p className="text-sm text-muted-foreground">Reaction: {allergy.reaction}</p>
                </div>
                <Badge variant="destructive">{allergy.severity}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="encounters" className="space-y-6">
        <TabsList>
          <TabsTrigger value="encounters">Encounters</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="lab-results">Lab Results</TabsTrigger>
          <TabsTrigger value="procedures">Procedures</TabsTrigger>
        </TabsList>

        <TabsContent value="encounters" className="space-y-4">
          {mockEncounters.map((encounter) => (
            <Card key={encounter.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      {encounter.date} - {encounter.type}
                    </CardTitle>
                    <CardDescription>Provider: {encounter.provider}</CardDescription>
                  </div>
                  <Badge>{encounter.type}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Chief Complaint</p>
                  <p className="text-sm">{encounter.chiefComplaint}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Diagnosis</p>
                  <p className="text-sm">{encounter.diagnosis}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Vitals</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                    <div className="text-sm">
                      <span className="text-muted-foreground">BP:</span> {encounter.vitals.bp}
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">HR:</span> {encounter.vitals.hr}
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Temp:</span> {encounter.vitals.temp}
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Weight:</span> {encounter.vitals.weight}
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Clinical Notes</p>
                  <p className="text-sm mt-1">{encounter.notes}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-4">
          {mockPrescriptions.map((prescription) => (
            <Card key={prescription.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Pill className="h-5 w-5" />
                      {prescription.medication}
                    </CardTitle>
                    <CardDescription>
                      Prescribed by {prescription.prescriber} on {prescription.date}
                    </CardDescription>
                  </div>
                  <Badge variant={prescription.status === 'Active' ? 'default' : 'secondary'}>
                    {prescription.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Instructions</p>
                    <p className="text-sm">{prescription.instructions}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Quantity</p>
                    <p className="text-sm">{prescription.quantity}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Refills Remaining</p>
                    <p className="text-sm">{prescription.refills}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="lab-results" className="space-y-4">
          {mockLabResults.map((lab) => (
            <Card key={lab.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <TestTube className="h-5 w-5" />
                      {lab.test}
                    </CardTitle>
                    <CardDescription>
                      Ordered by {lab.orderedBy} on {lab.date}
                    </CardDescription>
                  </div>
                  <Badge>{lab.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {lab.results.map((result, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg border p-3">
                      <div className="flex-1">
                        <p className="font-medium">{result.name}</p>
                        <p className="text-sm text-muted-foreground">Reference: {result.range} {result.unit}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{result.value} {result.unit}</span>
                        {result.normal ? (
                          <Badge variant="secondary">Normal</Badge>
                        ) : (
                          <Badge variant="destructive">Abnormal</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="procedures" className="space-y-4">
          {mockProcedures.map((procedure) => (
            <Card key={procedure.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      {procedure.procedure}
                    </CardTitle>
                    <CardDescription>
                      Performed by {procedure.provider} on {procedure.date}
                    </CardDescription>
                  </div>
                  <Badge>{procedure.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Indication</p>
                  <p className="text-sm">{procedure.indication}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Findings</p>
                  <p className="text-sm">{procedure.findings}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
