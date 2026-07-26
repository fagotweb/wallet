import { Routes, Route, Navigate } from 'react-router-dom';
import ExpensesPage from './components/ExpensesPage';
import AnalysisPage from './components/AnalysisPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/expenses" element={<ExpensesPage />} />
      <Route path="/analysis" element={<AnalysisPage />} />      
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}