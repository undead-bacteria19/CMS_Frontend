import { useState } from 'react';
import { Search, Filter, Download, AlertTriangle, CheckCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const mockLabResults = [
  {
    id: 'LAB-001',
    patientName: 'John Doe',
    patientId: 'P-12345',
    testType: 'Complete Blood Count',
    orderedDate: '2024-01-15',
    completedDate: '2024-01-16',
    results: [
      { parameter: 'Hemoglobin', value: '14.5', unit: 'g/dL', referenceRange: '13.5-17.5', status: 'normal' },
      { parameter: 'WBC Count', value: '12.5', unit: '10^3/μL', referenceRange: '4.5-11.0', status: 'high' },
      { parameter: 'Platelets', value: '250', unit: '10^3/μL', referenceRange: '150-400', status: 'normal' },
      { parameter: 'RBC Count', value: '4.8', unit: '10^6/μL', referenceRange: '4.5-5.5', status: 'normal' },
    ],
  },
  {
    id: 'LAB-002',
    patientName: 'Jane Smith',
    patientId: 'P-12346',
    testType: 'Lipid Panel',
    orderedDate: '2024-01-14',
    completedDate: '2024-01-15',
    results: [
      { parameter: 'Total Cholesterol', value: '220', unit: 'mg/dL', referenceRange: '<200', status: 'high' },
      { parameter: 'LDL Cholesterol', value: '140', unit: 'mg/dL', referenceRange: '<100', status: 'high' },
      { parameter: 'HDL Cholesterol', value: '45', unit: 'mg/dL', referenceRange: '>40', status: 'normal' },
      { parameter: 'Triglycerides', value: '175', unit: 'mg/dL', referenceRange: '<150', status: 'high' },
    ],
  },
];

export default function LabResults() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedResult, setSelectedResult] = useState(mockLabResults[0]);

  const getStatusBadge = (status: string) => {
    const config = {
      normal: { variant: 'secondary' as const, icon: CheckCircle, text: 'Normal' },
      high: { variant: 'destructive' as const, icon: TrendingUp, text: 'High' },
      low: { variant: 'destructive' as const, icon: TrendingDown, text: 'Low' },
      critical: { variant: 'destructive' as const, icon: AlertTriangle, text: 'Critical' },
    };
    const { variant, icon: Icon, text } = config[status as keyof typeof config] || config.normal;
    return (
      <Badge variant={variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {text}
      </Badge>
    );
  };

  const hasAbnormalResults = (results: typeof mockLabResults[0]['results']) => {
    return results.some(r => r.status !== 'normal');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Lab Results</h1>
          <p className="text-muted-foreground">View and analyze test results</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export Results
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockLabResults.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Abnormal Findings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {mockLabResults.filter(r => hasAbnormalResults(r.results)).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Critical Values</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">0</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">0</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Recent Results</CardTitle>
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search results..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {mockLabResults.map((result) => (
              <div
                key={result.id}
                onClick={() => setSelectedResult(result)}
                className={`cursor-pointer rounded-lg border p-3 transition-colors hover:bg-accent ${
                  selectedResult.id === result.id ? 'border-primary bg-accent' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="font-medium">{result.testType}</p>
                    <p className="text-sm text-muted-foreground">{result.patientName}</p>
                    <p className="text-xs text-muted-foreground">{result.completedDate}</p>
                  </div>
                  {hasAbnormalResults(result.results) && (
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>{selectedResult.testType}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Patient: {selectedResult.patientName} ({selectedResult.patientId})
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="font-medium">{selectedResult.completedDate}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="results">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="results">Results</TabsTrigger>
                <TabsTrigger value="interpretation">Interpretation</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>

              <TabsContent value="results" className="space-y-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Parameter</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Unit</TableHead>
                      <TableHead>Reference Range</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedResult.results.map((result, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{result.parameter}</TableCell>
                        <TableCell className={result.status !== 'normal' ? 'font-bold' : ''}>
                          {result.value}
                        </TableCell>
                        <TableCell>{result.unit}</TableCell>
                        <TableCell className="text-muted-foreground">{result.referenceRange}</TableCell>
                        <TableCell>{getStatusBadge(result.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <div className="flex gap-2">
                  <Button className="gap-2">
                    <Download className="h-4 w-4" />
                    Download Report
                  </Button>
                  <Button variant="outline">Email to Patient</Button>
                  <Button variant="outline">Add to EMR</Button>
                </div>
              </TabsContent>

              <TabsContent value="interpretation" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Clinical Interpretation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <h4 className="font-medium mb-2">Abnormal Findings:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        {selectedResult.results
                          .filter(r => r.status !== 'normal')
                          .map((r, i) => (
                            <li key={i}>
                              {r.parameter}: {r.value} {r.unit} (Reference: {r.referenceRange})
                            </li>
                          ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Recommendations:</h4>
                      <p className="text-sm text-muted-foreground">
                        Follow-up consultation recommended for elevated values. Consider dietary modifications and repeat testing in 3 months.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Previous Results</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">No previous results available for this test type.</p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
