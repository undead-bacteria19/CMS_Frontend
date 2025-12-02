import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AppLayout } from "./components/layouts/AppLayout";

// Auth pages
import Login from "./pages/auth/Login";

// App pages
import Dashboard from "./pages/Dashboard";
import PatientsList from "./pages/patients/PatientsList";
import NewPatient from "./pages/patients/NewPatient";
import PatientDetails from "./pages/patients/PatientDetails";
import PatientEdit from "./pages/patients/PatientEdit";
import PatientHistory from "./pages/patients/PatientHistory";
import AppointmentsList from "./pages/appointments/AppointmentsList";
import EncountersList from "./pages/encounters/EncountersList";
import NewEncounter from "./pages/encounters/NewEncounter";
import EncounterDetails from "./pages/encounters/EncounterDetails";
import EncounterEdit from "./pages/encounters/EncounterEdit";
import PharmacyList from "./pages/pharmacy/PharmacyList";
import LaboratoryList from "./pages/laboratory/LaboratoryList";
import LabResults from "./pages/laboratory/LabResults";
import SampleTracking from "./pages/laboratory/SampleTracking";
import BillingList from "./pages/billing/BillingList";
import PaymentProcessing from "./pages/billing/PaymentProcessing";
import FinancialReports from "./pages/billing/FinancialReports";
import InventoryList from "./pages/inventory/InventoryList";
import SupplierManagement from "./pages/inventory/SupplierManagement";
import ReportsDashboard from "./pages/reports/ReportsDashboard";
import ClinicalReports from "./pages/reports/ClinicalReports";
import InsuranceList from "./pages/insurance/InsuranceList";
import ClaimsProcessing from "./pages/insurance/ClaimsProcessing";
import AuthorizationTracking from "./pages/insurance/AuthorizationTracking";
import ReimbursementWorkflows from "./pages/insurance/ReimbursementWorkflows";
import NotificationsList from "./pages/notifications/NotificationsList";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProfileSettings from "./pages/settings/ProfileSettings";
import SystemSettings from "./pages/settings/SystemSettings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          
          {/* Protected routes */}
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/patients" element={<PatientsList />} />
            <Route path="/patients/new" element={<NewPatient />} />
            <Route path="/patients/:id" element={<PatientDetails />} />
            <Route path="/patients/:id/edit" element={<PatientEdit />} />
            <Route path="/patients/:id/history" element={<PatientHistory />} />
            <Route path="/appointments" element={<AppointmentsList />} />
            <Route path="/encounters" element={<EncountersList />} />
            <Route path="/encounters/new" element={<NewEncounter />} />
            <Route path="/encounters/:id" element={<EncounterDetails />} />
            <Route path="/encounters/:id/edit" element={<EncounterEdit />} />
            <Route path="/pharmacy" element={<PharmacyList />} />
            <Route path="/laboratory" element={<LaboratoryList />} />
            <Route path="/laboratory/results" element={<LabResults />} />
            <Route path="/laboratory/samples" element={<SampleTracking />} />
            <Route path="/billing" element={<BillingList />} />
            <Route path="/billing/payments" element={<PaymentProcessing />} />
            <Route path="/billing/reports" element={<FinancialReports />} />
            <Route path="/inventory" element={<InventoryList />} />
            <Route path="/inventory/suppliers" element={<SupplierManagement />} />
            <Route path="/insurance" element={<InsuranceList />} />
            <Route path="/insurance/claims" element={<ClaimsProcessing />} />
            <Route path="/insurance/authorizations" element={<AuthorizationTracking />} />
            <Route path="/insurance/reimbursements" element={<ReimbursementWorkflows />} />
            <Route path="/notifications" element={<NotificationsList />} />
            <Route path="/reports" element={<ReportsDashboard />} />
            <Route path="/reports/clinical" element={<ClinicalReports />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/profile" element={<ProfileSettings />} />
            <Route path="/settings" element={<SystemSettings />} />
          </Route>
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
