import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorAppointments from "./pages/DoctorAppointments";
import DoctorChat from "./pages/DoctorChat";
import DoctorProfile from "./pages/DoctorProfile";
import DoctorRecords from "./pages/DoctorRecords";
import DoctorUpload from "./pages/DoctorUpload";
import DoctorVideo from "./pages/DoctorVideo";
import DoctorAvailability from "./pages/DoctorAvailability";
import PatientAppointments from "./pages/PatientAppointments";
import PatientMedicalCamps from "./pages/PatientMedicalCamps";
import PatientHospitals from "./pages/PatientHospitals";
import PatientVoiceAssistant from "./pages/PatientVoiceAssistant";
import PatientReminders from "./pages/PatientReminders";
import PatientHealthRecords from "./pages/PatientHealthRecords";
import PatientHealthTips from "./pages/PatientHealthTips";
import PatientEmergency from "./pages/PatientEmergency";
import PatientProfile from "./pages/PatientProfile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/patient" element={<PatientDashboard />} />
            <Route path="/doctor" element={<DoctorDashboard />} />
            <Route path="/doctor/appointments" element={<DoctorAppointments />} />
            <Route path="/doctor/chat" element={<DoctorChat />} />
            <Route path="/doctor/profile" element={<DoctorProfile />} />
            <Route path="/doctor/records" element={<DoctorRecords />} />
            <Route path="/doctor/upload" element={<DoctorUpload />} />
            <Route path="/doctor/video" element={<DoctorVideo />} />
            <Route path="/doctor/availability" element={<DoctorAvailability />} />
            <Route path="/patient/appointments" element={<PatientAppointments />} />
            <Route path="/patient/camps" element={<PatientMedicalCamps />} />
            <Route path="/patient/hospitals" element={<PatientHospitals />} />
            <Route path="/patient/voice" element={<PatientVoiceAssistant />} />
            <Route path="/patient/reminders" element={<PatientReminders />} />
            <Route path="/patient/records" element={<PatientHealthRecords />} />
            <Route path="/patient/tips" element={<PatientHealthTips />} />
          <Route path="/patient/emergency" element={<PatientEmergency />} />
          <Route path="/patient/profile" element={<PatientProfile />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
