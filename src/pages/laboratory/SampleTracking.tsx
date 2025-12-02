import { useState } from 'react';
import { Search, Filter, MapPin, Clock, CheckCircle, AlertCircle, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const mockSamples = [
  {
    id: 'S-001',
    orderId: 'LAB-001',
    patientName: 'John Doe',
    patientId: 'P-12345',
    sampleType: 'Blood',
    collectionDate: '2024-01-15 09:30',
    collectedBy: 'Nurse Williams',
    status: 'processing',
    location: 'Hematology Lab',
    barcode: 'BC-2024-001',
    priority: 'urgent',
    testType: 'Complete Blood Count',
  },
  {
    id: 'S-002',
    orderId: 'LAB-002',
    patientName: 'Jane Smith',
    patientId: 'P-12346',
    sampleType: 'Blood',
    collectionDate: '2024-01-14 14:20',
    collectedBy: 'Nurse Johnson',
    status: 'completed',
    location: 'Archive',
    barcode: 'BC-2024-002',
    priority: 'routine',
    testType: 'Lipid Panel',
  },
  {
    id: 'S-003',
    orderId: 'LAB-003',
    patientName: 'Mike Wilson',
    patientId: 'P-12347',
    sampleType: 'Urine',
    collectionDate: '2024-01-15 11:00',
    collectedBy: 'Nurse Brown',
    status: 'received',
    location: 'Receiving',
    barcode: 'BC-2024-003',
    priority: 'routine',
    testType: 'Urinalysis',
  },
  {
    id: 'S-004',
    orderId: 'LAB-004',
    patientName: 'Sarah Davis',
    patientId: 'P-12348',
    sampleType: 'Blood',
    collectionDate: '2024-01-13 08:15',
    collectedBy: 'Nurse Taylor',
    status: 'rejected',
    location: 'Waste',
    barcode: 'BC-2024-004',
    priority: 'urgent',
    testType: 'Blood Glucose',
  },
];

const sampleTimeline = [
  { stage: 'Collected', time: '09:30 AM', status: 'completed', icon: Package },
  { stage: 'Received in Lab', time: '10:15 AM', status: 'completed', icon: CheckCircle },
  { stage: 'Processing', time: '10:45 AM', status: 'current', icon: Clock },
  { stage: 'Analysis Complete', time: '-', status: 'pending', icon: CheckCircle },
  { stage: 'Results Released', time: '-', status: 'pending', icon: CheckCircle },
];

export default function SampleTracking() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedSample, setSelectedSample] = useState(mockSamples[0]);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline', icon: any }> = {
      'received': { variant: 'outline', icon: Package },
      'processing': { variant: 'default', icon: Clock },
      'completed': { variant: 'secondary', icon: CheckCircle },
      'rejected': { variant: 'destructive', icon: AlertCircle },
    };
    const config = variants[status] || variants['received'];
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {status}
      </Badge>
    );
  };

  const filteredSamples = mockSamples.filter(sample => {
    const matchesSearch = sample.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sample.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sample.barcode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || sample.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sample Tracking</h1>
          <p className="text-muted-foreground">Track lab samples and specimens</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Samples</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockSamples.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">In Transit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {mockSamples.filter(s => s.status === 'received').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Processing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {mockSamples.filter(s => s.status === 'processing').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {mockSamples.filter(s => s.status === 'completed').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <CardTitle>Sample Inventory</CardTitle>
              <div className="flex flex-col gap-2 md:flex-row md:items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search samples..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 md:w-64"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="md:w-40">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="received">Received</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sample ID</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Collected</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSamples.map((sample) => (
                  <TableRow
                    key={sample.id}
                    onClick={() => setSelectedSample(sample)}
                    className={`cursor-pointer ${selectedSample.id === sample.id ? 'bg-accent' : ''}`}
                  >
                    <TableCell className="font-medium">
                      <div className="flex flex-col">
                        <span>{sample.id}</span>
                        <span className="text-xs text-muted-foreground">{sample.barcode}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{sample.patientName}</span>
                        <span className="text-sm text-muted-foreground">{sample.patientId}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{sample.sampleType}</Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(sample.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        {sample.location}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{sample.collectionDate}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">Track</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Sample Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Sample ID</p>
                <p className="font-medium">{selectedSample.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Barcode</p>
                <p className="font-mono text-sm">{selectedSample.barcode}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Patient</p>
                <p className="font-medium">{selectedSample.patientName}</p>
                <p className="text-sm text-muted-foreground">{selectedSample.patientId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Test Type</p>
                <p className="font-medium">{selectedSample.testType}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sample Type</p>
                <Badge variant="outline">{selectedSample.sampleType}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Priority</p>
                <Badge variant={selectedSample.priority === 'urgent' ? 'destructive' : 'outline'}>
                  {selectedSample.priority}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Collected By</p>
                <p className="font-medium">{selectedSample.collectedBy}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Collection Time</p>
                <p className="font-medium">{selectedSample.collectionDate}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold">Tracking Timeline</h4>
              <div className="space-y-4">
                {sampleTimeline.map((stage, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`mt-1 rounded-full p-1 ${
                      stage.status === 'completed' ? 'bg-green-100 text-green-600' :
                      stage.status === 'current' ? 'bg-blue-100 text-blue-600' :
                      'bg-gray-100 text-gray-400'
                    }`}>
                      <stage.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${
                        stage.status === 'pending' ? 'text-muted-foreground' : ''
                      }`}>
                        {stage.stage}
                      </p>
                      <p className="text-xs text-muted-foreground">{stage.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
