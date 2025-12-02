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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, DollarSign, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';

interface Reimbursement {
  id: string;
  claimNumber: string;
  patientName: string;
  provider: string;
  claimAmount: number;
  approvedAmount: number;
  paidAmount: number;
  submitDate: string;
  approvalDate: string;
  paymentDate: string;
  status: 'submitted' | 'approved' | 'partially-paid' | 'paid' | 'denied';
  paymentMethod: string;
}

const mockReimbursements: Reimbursement[] = [
  {
    id: '1',
    claimNumber: 'CLM-2024-001',
    patientName: 'John Doe',
    provider: 'BlueCross BlueShield',
    claimAmount: 2500,
    approvedAmount: 2300,
    paidAmount: 2300,
    submitDate: '2024-01-16',
    approvalDate: '2024-01-20',
    paymentDate: '2024-01-25',
    status: 'paid',
    paymentMethod: 'EFT',
  },
  {
    id: '2',
    claimNumber: 'CLM-2024-002',
    patientName: 'Jane Smith',
    provider: 'United Healthcare',
    claimAmount: 1800,
    approvedAmount: 1650,
    paidAmount: 1000,
    submitDate: '2024-01-19',
    approvalDate: '2024-01-22',
    paymentDate: '2024-01-26',
    status: 'partially-paid',
    paymentMethod: 'Check',
  },
  {
    id: '3',
    claimNumber: 'CLM-2023-045',
    patientName: 'Robert Johnson',
    provider: 'Medicare',
    claimAmount: 3200,
    approvedAmount: 3000,
    paidAmount: 0,
    submitDate: '2023-12-15',
    approvalDate: '2023-12-20',
    paymentDate: '',
    status: 'approved',
    paymentMethod: 'EFT',
  },
  {
    id: '4',
    claimNumber: 'CLM-2024-005',
    patientName: 'Mary Williams',
    provider: 'Medicaid',
    claimAmount: 1500,
    approvedAmount: 1500,
    paidAmount: 1500,
    submitDate: '2024-01-10',
    approvalDate: '2024-01-12',
    paymentDate: '2024-01-18',
    status: 'paid',
    paymentMethod: 'EFT',
  },
];

export default function ReimbursementWorkflows() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredReimbursements = mockReimbursements.filter((reimb) => {
    const matchesSearch = 
      reimb.claimNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reimb.patientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || reimb.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'default';
      case 'approved': return 'secondary';
      case 'partially-paid': return 'outline';
      case 'submitted': return 'secondary';
      case 'denied': return 'destructive';
      default: return 'secondary';
    }
  };

  const getPaymentProgress = (reimb: Reimbursement) => {
    if (reimb.approvedAmount === 0) return 0;
    return (reimb.paidAmount / reimb.approvedAmount) * 100;
  };

  const totalClaimed = mockReimbursements.reduce((sum, r) => sum + r.claimAmount, 0);
  const totalApproved = mockReimbursements.reduce((sum, r) => sum + r.approvedAmount, 0);
  const totalPaid = mockReimbursements.reduce((sum, r) => sum + r.paidAmount, 0);
  const pendingPayment = totalApproved - totalPaid;
  const approvalRate = totalClaimed > 0 ? (totalApproved / totalClaimed) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reimbursement Workflows</h1>
          <p className="text-muted-foreground">
            Track and manage insurance reimbursements
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPaid.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Received reimbursements
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payment</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${pendingPayment.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting reimbursement
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approval Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{approvalRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              Of claimed amount
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Payment Rate</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalApproved > 0 ? ((totalPaid / totalApproved) * 100).toFixed(1) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              Of approved amount
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Claimed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${totalClaimed.toLocaleString()}</div>
            <Progress value={100} className="mt-2" />
            <p className="mt-2 text-xs text-muted-foreground">
              Base claim amount
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${totalApproved.toLocaleString()}</div>
            <Progress value={approvalRate} className="mt-2" />
            <p className="mt-2 text-xs text-muted-foreground">
              {approvalRate.toFixed(1)}% of claimed
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${totalPaid.toLocaleString()}</div>
            <Progress value={(totalPaid / totalApproved) * 100} className="mt-2" />
            <p className="mt-2 text-xs text-muted-foreground">
              {totalApproved > 0 ? ((totalPaid / totalApproved) * 100).toFixed(1) : 0}% of approved
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Reimbursements</CardTitle>
          <CardDescription>
            Track payment status and workflows
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
              <TabsTrigger value="partially-paid">Partially Paid</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search reimbursements..."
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
                    <SelectItem value="submitted">Submitted</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="partially-paid">Partially Paid</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Claim Number</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Provider</TableHead>
                      <TableHead>Amounts</TableHead>
                      <TableHead>Payment Progress</TableHead>
                      <TableHead>Payment Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReimbursements.map((reimb) => (
                      <TableRow key={reimb.id}>
                        <TableCell className="font-medium">
                          {reimb.claimNumber}
                        </TableCell>
                        <TableCell>{reimb.patientName}</TableCell>
                        <TableCell>{reimb.provider}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">
                              Claimed: <span className="font-medium">${reimb.claimAmount.toLocaleString()}</span>
                            </div>
                            <div className="text-sm">
                              Approved: <span className="font-medium">${reimb.approvedAmount.toLocaleString()}</span>
                            </div>
                            <div className="text-sm">
                              Paid: <span className="font-medium">${reimb.paidAmount.toLocaleString()}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            <Progress value={getPaymentProgress(reimb)} className="h-2" />
                            <div className="text-xs text-muted-foreground">
                              {getPaymentProgress(reimb).toFixed(0)}% paid
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {reimb.paymentDate || (
                            <span className="text-muted-foreground">Pending</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(reimb.status)}>
                            {reimb.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">View</Button>
                          {reimb.status !== 'paid' && (
                            <Button variant="ghost" size="sm">Follow Up</Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
