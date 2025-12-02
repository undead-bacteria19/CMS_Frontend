import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CreditCard, Banknote, Building2, CheckCircle, Clock, XCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface Payment {
  id: string;
  date: string;
  invoiceNumber: string;
  patientName: string;
  amount: number;
  method: 'card' | 'cash' | 'bank_transfer' | 'insurance';
  status: 'completed' | 'pending' | 'failed';
  reference?: string;
}

const mockPayments: Payment[] = [
  {
    id: '1',
    date: '2024-01-20T10:30:00',
    invoiceNumber: 'INV-2024-001',
    patientName: 'John Doe',
    amount: 1250.00,
    method: 'card',
    status: 'completed',
    reference: 'TXN-20240120-001'
  },
  {
    id: '2',
    date: '2024-01-20T11:15:00',
    invoiceNumber: 'INV-2024-002',
    patientName: 'Jane Smith',
    amount: 400.00,
    method: 'cash',
    status: 'completed'
  },
  {
    id: '3',
    date: '2024-01-20T14:20:00',
    invoiceNumber: 'INV-2024-003',
    patientName: 'Robert Johnson',
    amount: 2100.00,
    method: 'insurance',
    status: 'pending',
    reference: 'CLM-20240120-003'
  }
];

export default function PaymentProcessing() {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [selectedInvoice, setSelectedInvoice] = useState('');

  const handleProcessPayment = () => {
    toast({
      title: 'Payment Processed',
      description: 'Payment has been successfully recorded.',
    });
  };

  const getStatusIcon = (status: Payment['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-600" />;
    }
  };

  const getStatusBadge = (status: Payment['status']) => {
    const variants = {
      completed: 'default',
      pending: 'secondary',
      failed: 'destructive'
    };
    return <Badge variant={variants[status] as any}>{status.toUpperCase()}</Badge>;
  };

  const getMethodIcon = (method: Payment['method']) => {
    switch (method) {
      case 'card':
        return <CreditCard className="h-4 w-4" />;
      case 'cash':
        return <Banknote className="h-4 w-4" />;
      case 'bank_transfer':
      case 'insurance':
        return <Building2 className="h-4 w-4" />;
    }
  };

  const todayTotal = mockPayments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Payment Processing</h1>
        <p className="text-muted-foreground">Process payments and manage transactions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Today's Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">${todayTotal.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {mockPayments.filter(p => p.status === 'completed').length} transactions
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Card Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$1,650</div>
            <p className="text-xs text-muted-foreground mt-1">45% of total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Cash Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$400</div>
            <p className="text-xs text-muted-foreground mt-1">11% of total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$2,100</div>
            <p className="text-xs text-muted-foreground mt-1">1 transaction</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Process Payment</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="card">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Card
                </TabsTrigger>
                <TabsTrigger value="cash">
                  <Banknote className="h-4 w-4 mr-2" />
                  Cash
                </TabsTrigger>
                <TabsTrigger value="bank">
                  <Building2 className="h-4 w-4 mr-2" />
                  Bank
                </TabsTrigger>
                <TabsTrigger value="insurance">
                  <Building2 className="h-4 w-4 mr-2" />
                  Insurance
                </TabsTrigger>
              </TabsList>

              <div className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label>Select Invoice</Label>
                  <Select value={selectedInvoice} onValueChange={setSelectedInvoice}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select invoice" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="INV-2024-001">INV-2024-001 - John Doe - $1,250.00</SelectItem>
                      <SelectItem value="INV-2024-002">INV-2024-002 - Jane Smith - $450.00</SelectItem>
                      <SelectItem value="INV-2024-003">INV-2024-003 - Robert Johnson - $2,100.00</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Payment Amount</Label>
                  <Input type="number" placeholder="0.00" step="0.01" />
                </div>

                <TabsContent value="card" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Card Number</Label>
                    <Input placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Expiry Date</Label>
                      <Input placeholder="MM/YY" />
                    </div>
                    <div className="space-y-2">
                      <Label>CVV</Label>
                      <Input placeholder="123" type="password" maxLength={3} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Cardholder Name</Label>
                    <Input placeholder="John Doe" />
                  </div>
                </TabsContent>

                <TabsContent value="cash" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Amount Received</Label>
                    <Input type="number" placeholder="0.00" step="0.01" />
                  </div>
                  <div className="space-y-2">
                    <Label>Receipt Number</Label>
                    <Input placeholder="RCP-2024-001" />
                  </div>
                </TabsContent>

                <TabsContent value="bank" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Bank Name</Label>
                    <Input placeholder="Bank name" />
                  </div>
                  <div className="space-y-2">
                    <Label>Transaction Reference</Label>
                    <Input placeholder="TXN-2024-001" />
                  </div>
                  <div className="space-y-2">
                    <Label>Account Number</Label>
                    <Input placeholder="Last 4 digits" maxLength={4} />
                  </div>
                </TabsContent>

                <TabsContent value="insurance" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Insurance Provider</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select provider" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="provider1">Blue Cross Blue Shield</SelectItem>
                        <SelectItem value="provider2">UnitedHealthcare</SelectItem>
                        <SelectItem value="provider3">Aetna</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Claim Number</Label>
                    <Input placeholder="CLM-2024-001" />
                  </div>
                  <div className="space-y-2">
                    <Label>Authorization Code</Label>
                    <Input placeholder="AUTH-123456" />
                  </div>
                </TabsContent>

                <Button className="w-full" onClick={handleProcessPayment}>
                  Process Payment
                </Button>
              </div>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockPayments.map((payment) => (
                <div key={payment.id} className="flex items-start justify-between border-b pb-4 last:border-0">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">{getMethodIcon(payment.method)}</div>
                    <div>
                      <p className="font-medium text-foreground">{payment.patientName}</p>
                      <p className="text-sm text-muted-foreground">{payment.invoiceNumber}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(payment.date).toLocaleString()}
                      </p>
                      {payment.reference && (
                        <p className="text-xs text-muted-foreground">Ref: {payment.reference}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">${payment.amount.toFixed(2)}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {getStatusIcon(payment.status)}
                      <span className="text-xs">{payment.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date & Time</TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reference</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell>{new Date(payment.date).toLocaleString()}</TableCell>
                  <TableCell className="font-medium">{payment.invoiceNumber}</TableCell>
                  <TableCell>{payment.patientName}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getMethodIcon(payment.method)}
                      <span className="capitalize">{payment.method.replace('_', ' ')}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">${payment.amount.toFixed(2)}</TableCell>
                  <TableCell>{getStatusBadge(payment.status)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{payment.reference || '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
