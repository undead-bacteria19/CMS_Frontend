import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Eye } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { STORAGE_KEYS } from '@/lib/localStorage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const mockEncounters = [
  {
    id: '1',
    patient: 'Sarah Johnson',
    mrn: 'MRN001',
    provider: 'Dr. Smith',
    date: '2024-01-15',
    type: 'Outpatient',
    status: 'In Progress',
    chiefComplaint: 'Fever and cough',
  },
  {
    id: '2',
    patient: 'Michael Chen',
    mrn: 'MRN002',
    provider: 'Dr. Williams',
    date: '2024-01-14',
    type: 'Follow-up',
    status: 'Completed',
    chiefComplaint: 'Diabetes follow-up',
  },
  {
    id: '3',
    patient: 'Emma Davis',
    mrn: 'MRN003',
    provider: 'Dr. Smith',
    date: '2024-01-14',
    type: 'Consultation',
    status: 'Completed',
    chiefComplaint: 'Chest pain',
  },
];

export default function EncountersList() {
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);
  const [encounters] = useLocalStorage(STORAGE_KEYS.ENCOUNTERS, mockEncounters);

  const filteredEncounters = useMemo(() => {
    if (!debouncedSearch) return encounters;
    
    const query = debouncedSearch.toLowerCase();
    return encounters.filter(enc =>
      enc.patient.toLowerCase().includes(query) ||
      enc.mrn.toLowerCase().includes(query) ||
      enc.provider.toLowerCase().includes(query) ||
      enc.chiefComplaint.toLowerCase().includes(query)
    );
  }, [encounters, debouncedSearch]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Encounters & EMR</h1>
          <p className="text-muted-foreground">
            Patient encounters and electronic medical records
          </p>
        </div>
        <Link to="/encounters/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Encounter
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Recent Encounters</CardTitle>
              <CardDescription>
                {mockEncounters.length} encounters in the system
              </CardDescription>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search encounters..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>MRN</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Chief Complaint</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEncounters.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-muted-foreground h-24">
                    No encounters found
                  </TableCell>
                </TableRow>
              ) : (
                filteredEncounters.map((encounter) => (
                <TableRow key={encounter.id}>
                  <TableCell className="font-medium">{encounter.date}</TableCell>
                  <TableCell>{encounter.patient}</TableCell>
                  <TableCell>{encounter.mrn}</TableCell>
                  <TableCell>{encounter.provider}</TableCell>
                  <TableCell>{encounter.type}</TableCell>
                  <TableCell className="max-w-xs truncate">
                    {encounter.chiefComplaint}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        encounter.status === 'Completed' ? 'default' : 'secondary'
                      }
                    >
                      {encounter.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Link to={`/encounters/${encounter.id}`}>
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
