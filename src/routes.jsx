import { Routes, Route, Navigate } from "react-router-dom";
import ExpensesPage from "./components/ExpensesPage";
import AnalysisPage from "./components/AnalysisPage";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";

// Компонент-обертка для защиты приватных страниц
function ProtectedRoute({ user, children }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function AppRoutes({ user, login }) {
  return (
    <Routes>
      {/* Публичные страницы для входа и регистрации */}
      <Route path="/login" element={<LoginPage login={login} user={user} />} />
      <Route
        path="/register"
        element={<RegisterPage login={login} user={user} />}
      />

      {/* Защищенные страницы приложения */}
      <Route
        path="/"
        element={
          <ProtectedRoute user={user}>
            <ExpensesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analysis"
        element={
          <ProtectedRoute user={user}>
            <AnalysisPage />
          </ProtectedRoute>
        }
      />

      {/* Редирект для всех остальных ссылок */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
