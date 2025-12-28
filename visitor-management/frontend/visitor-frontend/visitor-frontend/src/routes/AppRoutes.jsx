import { BrowserRouter, Routes, Route } from "react-router-dom";

import RegisterPage from "../pages/RegisterPage";
import HomePage from "../pages/HomePage";
import VerifyOtpPage from "../pages/VerifyotpPage";
import VisitorStatus from "../components/visitor/VisitorStatus";
import ReceptionDashboard from "../components/reception/ReceptionDashboard";
import GateEntry from "../pages/gate/GateEntry";
import GateSuccess from "../pages/gate/GateSuccess";
import GateExitSuccess from "../pages/gate/GateExitSuccess";
import GateExit from "../pages/gate/GateExit";
import GateScanner from "../pages/gate/GateScanner";
import VisitorQrPage from "../pages/VisitorQrPage";
import GateLogsDashboard from "../pages/gate/GateLogsDashboard";



export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-otp" element={<VerifyOtpPage />} />
        <Route path="/status" element={<VisitorStatus />} />
        <Route path="/reception" element={<ReceptionDashboard />} />
        <Route path="/gate" element={<GateEntry />} />
        <Route path="/gate-success" element={<GateSuccess />} />
        <Route path="/gate-exit" element={<GateExit />} />
        <Route path="/gate-exit-success" element={<GateExitSuccess />} />
        <Route path="/gate-scanner" element={<GateScanner />} />
        <Route path="/qr/:visitId" element={<VisitorQrPage />} />
        <Route path="/gate-logs" element={<GateLogsDashboard />} />
        


      </Routes>
    </BrowserRouter>
  );
}
