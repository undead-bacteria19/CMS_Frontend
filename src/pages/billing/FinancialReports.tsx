import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, TrendingUp, TrendingDown, DollarSign, CreditCard, Users } from 'lucide-react';

interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

interface DepartmentRevenue {
  department: string;
  revenue: number;
  patients: number;
  avgPerPatient: number;
}

const mockRevenueData: RevenueData[] = [
  { month: 'Jan 2024', revenue: 125000, expenses: 45000, profit: 80000 },
  { month: 'Feb 2024', revenue: 138000, expenses: 48000, profit: 90000 },
  { month: 'Mar 2024', revenue: 142000, expenses: 52000, profit: 90000 },
  { month: 'Apr 2024', revenue: 135000, expenses: 49000, profit: 86000 },
  { month: 'May 2024', revenue: 155000, expenses: 51000, profit: 104000 },
  { month: 'Jun 2024', revenue: 168000, expenses: 54000, profit: 114000 },
];

const mockDepartmentData: DepartmentRevenue[] = [
  { department: 'General Medicine', revenue: 85000, patients: 250, avgPerPatient: 340 },
  { department: 'Surgery', revenue: 125000, patients: 45, avgPerPatient: 2778 },
  { department: 'Laboratory', revenue: 35000, patients: 180, avgPerPatient: 194 },
  { department: 'Radiology', revenue: 48000, patients: 120, avgPerPatient: 400 },
  { department: 'Pharmacy', revenue: 65000, patients: 320, avgPerPatient: 203 },
  { department: 'Emergency', revenue: 95000, patients: 150, avgPerPatient: 633 },
];

export default function FinancialReports() {
  const totalRevenue = mockRevenueData.reduce((sum, d) => sum + d.revenue, 0);
  const totalExpenses = mockRevenueData.reduce((sum, d) => sum + d.expenses, 0);
  const totalProfit = totalRevenue - totalExpenses;
  const profitMargin = ((totalProfit / totalRevenue) * 100).toFixed(1);

  const currentMonth = mockRevenueData[mockRevenueData.length - 1];
  const previousMonth = mockRevenueData[mockRevenueData.length - 2];
  const revenueGrowth = (((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Financial Reports</h1>
          <p className="text-muted-foreground">Comprehensive financial analytics and insights</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="ytd">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mtd">Month to Date</SelectItem>
              <SelectItem value="qtd">Quarter to Date</SelectItem>
              <SelectItem value="ytd">Year to Date</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              ${(totalRevenue / 1000).toFixed(0)}K
            </div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <p className="text-xs text-green-600">+{revenueGrowth}% from last month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Total Expenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              ${(totalExpenses / 1000).toFixed(0)}K
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {((totalExpenses / totalRevenue) * 100).toFixed(1)}% of revenue
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Net Profit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${(totalProfit / 1000).toFixed(0)}K
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {profitMargin}% profit margin
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Avg Revenue/Patient
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$485</div>
            <p className="text-xs text-muted-foreground mt-1">Based on 1,065 patients</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="departments">By Department</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue vs Expenses (6 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRevenueData.map((data, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{data.month}</span>
                      <div className="flex gap-4">
                        <span className="text-green-600">Revenue: ${(data.revenue / 1000).toFixed(0)}K</span>
                        <span className="text-red-600">Expenses: ${(data.expenses / 1000).toFixed(0)}K</span>
                        <span className="font-bold">Profit: ${(data.profit / 1000).toFixed(0)}K</span>
                      </div>
                    </div>
                    <div className="relative h-8 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="absolute h-full bg-green-500 opacity-50"
                        style={{ width: `${(data.revenue / 200000) * 100}%` }}
                      />
                      <div 
                        className="absolute h-full bg-red-500 opacity-50"
                        style={{ width: `${(data.expenses / 200000) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Credit/Debit Card</span>
                      <span className="font-medium">45%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: '45%' }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Insurance</span>
                      <span className="font-medium">35%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: '35%' }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Cash</span>
                      <span className="font-medium">12%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: '12%' }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Bank Transfer</span>
                      <span className="font-medium">8%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: '8%' }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Outstanding Invoices</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Current (0-30 days)</span>
                    <span className="font-bold text-foreground">$12,500</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">31-60 days</span>
                    <span className="font-bold text-yellow-600">$8,200</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">61-90 days</span>
                    <span className="font-bold text-orange-600">$3,450</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">90+ days</span>
                    <span className="font-bold text-red-600">$1,150</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between items-center">
                    <span className="font-semibold">Total Outstanding</span>
                    <span className="text-xl font-bold text-foreground">$25,300</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="departments">
          <Card>
            <CardHeader>
              <CardTitle>Revenue by Department</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead className="text-right">Revenue</TableHead>
                    <TableHead className="text-right">Patients</TableHead>
                    <TableHead className="text-right">Avg per Patient</TableHead>
                    <TableHead className="text-right">% of Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockDepartmentData.map((dept) => {
                    const totalDeptRevenue = mockDepartmentData.reduce((sum, d) => sum + d.revenue, 0);
                    const percentage = ((dept.revenue / totalDeptRevenue) * 100).toFixed(1);
                    return (
                      <TableRow key={dept.department}>
                        <TableCell className="font-medium">{dept.department}</TableCell>
                        <TableCell className="text-right font-bold">
                          ${dept.revenue.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">{dept.patients}</TableCell>
                        <TableCell className="text-right">
                          ${dept.avgPerPatient.toFixed(0)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant="outline">{percentage}%</Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Growth Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Revenue Growth</span>
                      <span className="text-sm font-bold text-green-600">+{revenueGrowth}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="text-xs text-muted-foreground">Month over month</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Patient Volume</span>
                      <span className="text-sm font-bold text-green-600">+8.5%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="text-xs text-muted-foreground">Compared to last month</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Collection Rate</span>
                      <span className="text-sm font-bold text-yellow-600">-2.1%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingDown className="h-4 w-4 text-yellow-600" />
                      <span className="text-xs text-muted-foreground">Needs attention</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-600 mt-1.5" />
                    <p className="text-sm">
                      Surgery department showing highest revenue per patient at $2,778
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-600 mt-1.5" />
                    <p className="text-sm">
                      Credit card payments increased by 15% this quarter
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-2 w-2 rounded-full bg-yellow-600 mt-1.5" />
                    <p className="text-sm">
                      Outstanding invoices over 90 days require follow-up
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-2 w-2 rounded-full bg-purple-600 mt-1.5" />
                    <p className="text-sm">
                      Pharmacy revenue shows consistent growth month over month
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
