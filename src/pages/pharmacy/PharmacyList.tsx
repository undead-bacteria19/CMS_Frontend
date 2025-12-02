import { useState } from 'react';
import { Search, Package, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const mockPrescriptions = [
  {
    id: '1',
    patient: 'Sarah Johnson',
    mrn: 'MRN001',
    provider: 'Dr. Smith',
    date: '2024-01-15',
    medications: 'Amoxicillin 500mg, Paracetamol 500mg',
    status: 'Pending',
  },
  {
    id: '2',
    patient: 'Michael Chen',
    mrn: 'MRN002',
    provider: 'Dr. Williams',
    date: '2024-01-14',
    medications: 'Metformin 500mg',
    status: 'Dispensed',
  },
  {
    id: '3',
    patient: 'Emma Davis',
    mrn: 'MRN003',
    provider: 'Dr. Smith',
    date: '2024-01-14',
    medications: 'Aspirin 100mg, Atorvastatin 20mg',
    status: 'Dispensed',
  },
];

export default function PharmacyList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [prescriptions, setPrescriptions] = useState(mockPrescriptions);
  const { toast } = useToast();

  const handleDispense = (prescriptionId: string) => {
    setPrescriptions(prescriptions.map(p => 
      p.id === prescriptionId 
        ? { ...p, status: 'Dispensed' }
        : p
    ));

    const prescription = prescriptions.find(p => p.id === prescriptionId);
    
    toast({
      title: 'Prescription Dispensed',
      description: `Medications dispensed for ${prescription?.patient}`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pharmacy</h1>
          <p className="text-muted-foreground">
            Manage prescriptions and medication dispensing
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              Awaiting dispensing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dispensed Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground">
              +8 from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
            <Package className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              Requires attention
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="dispensed">Dispensed</TabsTrigger>
            <TabsTrigger value="all">All Prescriptions</TabsTrigger>
          </TabsList>

          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search prescriptions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Prescriptions</CardTitle>
              <CardDescription>
                Prescriptions awaiting dispensing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>MRN</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Medications</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prescriptions
                    .filter((p) => p.status === 'Pending')
                    .map((prescription) => (
                      <TableRow key={prescription.id}>
                        <TableCell className="font-medium">
                          {prescription.date}
                        </TableCell>
                        <TableCell>{prescription.patient}</TableCell>
                        <TableCell>{prescription.mrn}</TableCell>
                        <TableCell>{prescription.provider}</TableCell>
                        <TableCell className="max-w-xs truncate">
                          {prescription.medications}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{prescription.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            size="sm"
                            onClick={() => handleDispense(prescription.id)}
                          >
                            Dispense
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dispensed" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Dispensed Prescriptions</CardTitle>
              <CardDescription>
                Recently dispensed medications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>MRN</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Medications</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prescriptions
                    .filter((p) => p.status === 'Dispensed')
                    .map((prescription) => (
                      <TableRow key={prescription.id}>
                        <TableCell className="font-medium">
                          {prescription.date}
                        </TableCell>
                        <TableCell>{prescription.patient}</TableCell>
                        <TableCell>{prescription.mrn}</TableCell>
                        <TableCell>{prescription.provider}</TableCell>
                        <TableCell className="max-w-xs truncate">
                          {prescription.medications}
                        </TableCell>
                        <TableCell>
                          <Badge>{prescription.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Prescriptions</CardTitle>
              <CardDescription>
                Complete prescription history
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>MRN</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Medications</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prescriptions.map((prescription) => (
                    <TableRow key={prescription.id}>
                      <TableCell className="font-medium">
                        {prescription.date}
                      </TableCell>
                      <TableCell>{prescription.patient}</TableCell>
                      <TableCell>{prescription.mrn}</TableCell>
                      <TableCell>{prescription.provider}</TableCell>
                      <TableCell className="max-w-xs truncate">
                        {prescription.medications}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            prescription.status === 'Dispensed'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {prescription.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
