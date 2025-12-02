import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Search, ShieldCheck, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

interface Authorization {
  id: string;
  authNumber: string;
  patientName: string;
  provider: string;
  serviceType: string;
  requestDate: string;
  expiryDate: string;
  approvedVisits: number;
  usedVisits: number;
  status: 'pending' | 'approved' | 'denied' | 'expired';
  notes: string;
}

const mockAuthorizations: Authorization[] = [
  {
    id: '1',
    authNumber: 'AUTH-2024-001',
    patientName: 'John Doe',
    provider: 'BlueCross BlueShield',
    serviceType: 'Physical Therapy',
    requestDate: '2024-01-10',
    expiryDate: '2024-04-10',
    approvedVisits: 12,
    usedVisits: 5,
    status: 'approved',
    notes: 'Approved for 12 sessions over 3 months',
  },
  {
    id: '2',
    authNumber: 'AUTH-2024-002',
    patientName: 'Jane Smith',
    provider: 'United Healthcare',
    serviceType: 'MRI Scan',
    requestDate: '2024-01-15',
    expiryDate: '2024-02-15',
    approvedVisits: 1,
    usedVisits: 0,
    status: 'approved',
    notes: 'Single procedure authorization',
  },
  {
    id: '3',
    authNumber: 'AUTH-2024-003',
    patientName: 'Robert Johnson',
    provider: 'Medicare',
    serviceType: 'Home Health Care',
    requestDate: '2024-01-18',
    expiryDate: '2024-01-18',
    approvedVisits: 0,
    usedVisits: 0,
    status: 'pending',
    notes: 'Awaiting approval',
  },
  {
    id: '4',
    authNumber: 'AUTH-2024-004',
    patientName: 'Mary Williams',
    provider: 'Medicaid',
    serviceType: 'Surgery',
    requestDate: '2023-12-20',
    expiryDate: '2024-01-05',
    approvedVisits: 1,
    usedVisits: 1,
    status: 'expired',
    notes: 'Authorization period ended',
  },
];

export default function AuthorizationTracking() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredAuthorizations = mockAuthorizations.filter((auth) => {
    const matchesSearch = 
      auth.authNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      auth.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      auth.serviceType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || auth.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'default';
      case 'pending': return 'secondary';
      case 'denied': return 'destructive';
      case 'expired': return 'outline';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle2 className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'denied': return <AlertCircle className="h-4 w-4" />;
      case 'expired': return <AlertCircle className="h-4 w-4" />;
      default: return <ShieldCheck className="h-4 w-4" />;
    }
  };

  const pendingAuths = mockAuthorizations.filter(a => a.status === 'pending').length;
  const approvedAuths = mockAuthorizations.filter(a => a.status === 'approved').length;
  const expiringSoon = mockAuthorizations.filter(a => {
    const daysUntilExpiry = Math.floor(
      (new Date(a.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    return daysUntilExpiry <= 7 && daysUntilExpiry > 0;
  }).length;
  const activeAuths = mockAuthorizations.filter(a => a.status === 'approved').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Authorization Tracking</h1>
          <p className="text-muted-foreground">
            Track and manage pre-authorizations
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Request Authorization
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Request Pre-Authorization</DialogTitle>
              <DialogDescription>
                Submit a new pre-authorization request
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="patient">Patient</Label>
                  <Select>
                    <SelectTrigger id="patient">
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">John Doe</SelectItem>
                      <SelectItem value="2">Jane Smith</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="provider">Insurance Provider</Label>
                  <Select>
                    <SelectTrigger id="provider">
                      <SelectValue placeholder="Select provider" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bcbs">BlueCross BlueShield</SelectItem>
                      <SelectItem value="uhc">United Healthcare</SelectItem>
                      <SelectItem value="medicare">Medicare</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="service-type">Service Type</Label>
                <Select>
                  <SelectTrigger id="service-type">
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="surgery">Surgery</SelectItem>
                    <SelectItem value="mri">MRI/CT Scan</SelectItem>
                    <SelectItem value="therapy">Physical Therapy</SelectItem>
                    <SelectItem value="home-health">Home Health Care</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="request-date">Request Date</Label>
                  <Input id="request-date" type="date" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="visits">Number of Visits</Label>
                  <Input id="visits" type="number" placeholder="0" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="diagnosis">Diagnosis</Label>
                <Input id="diagnosis" placeholder="ICD-10 codes" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="justification">Medical Justification</Label>
                <Textarea 
                  id="justification" 
                  placeholder="Provide medical necessity justification..."
                  rows={4}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Submit Request</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingAuths}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting approval
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Authorizations</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeAuths}</div>
            <p className="text-xs text-muted-foreground">
              Currently active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expiringSoon}</div>
            <p className="text-xs text-muted-foreground">
              Within 7 days
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Approved</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{approvedAuths}</div>
            <p className="text-xs text-muted-foreground">
              All time approvals
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Authorizations</CardTitle>
          <CardDescription>
            View and track all pre-authorizations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search authorizations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="denied">Denied</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Auth Number</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Service Type</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead>Visits</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAuthorizations.map((auth) => (
                  <TableRow key={auth.id}>
                    <TableCell className="font-medium">
                      {auth.authNumber}
                    </TableCell>
                    <TableCell>{auth.patientName}</TableCell>
                    <TableCell>{auth.serviceType}</TableCell>
                    <TableCell>{auth.provider}</TableCell>
                    <TableCell>
                      {auth.approvedVisits > 0 ? (
                        <div className="space-y-1">
                          <div className="text-sm font-medium">
                            {auth.usedVisits} / {auth.approvedVisits}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {auth.approvedVisits - auth.usedVisits} remaining
                          </div>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">N/A</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="text-sm">{auth.expiryDate}</div>
                        {auth.status === 'approved' && (
                          <div className="text-xs text-muted-foreground">
                            {Math.floor(
                              (new Date(auth.expiryDate).getTime() - new Date().getTime()) / 
                              (1000 * 60 * 60 * 24)
                            )} days left
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(auth.status)} className="gap-1">
                        {getStatusIcon(auth.status)}
                        {auth.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">View</Button>
                      {auth.status === 'approved' && (
                        <Button variant="ghost" size="sm">Extend</Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
