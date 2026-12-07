import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PublicLayout from './layouts/PublicLayout';
import AppLayout from './layouts/AppLayout';
import AdminLayout from './layouts/AdminLayout';
import AuthGuard from './components/AuthGuard';
import PublicRoute from './components/PublicRoute';
import Landing from './pages/public/Landing';
import Browse from './pages/public/Browse';
import QuestionDetail from './pages/public/QuestionDetail';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/app/Dashboard';
import Practice from './pages/app/Practice';
import QuizSetup from './pages/app/QuizSetup';
import QuizSession from './pages/app/QuizSession';
import QuizResults from './pages/app/QuizResults';
import Favorites from './pages/app/Favorites';
import QuizHistory from './pages/app/QuizHistory';
import AiCoach from './pages/app/AiCoach';
import AdminOverview from './pages/admin/AdminOverview';
import AdminQuestions from './pages/admin/AdminQuestions';
import AdminUsers from './pages/admin/AdminUsers';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<Landing />} />
            <Route path="browse" element={<Browse />} />
            <Route path="browse/:id" element={<QuestionDetail />} />
            <Route path="login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="register" element={<PublicRoute><Register /></PublicRoute>} />
          </Route>

          <Route
            path="app"
            element={
              <AuthGuard role="user">
                <AppLayout />
              </AuthGuard>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="practice" element={<Practice />} />
            <Route path="quiz" element={<QuizSetup />} />
            <Route path="quiz/session" element={<QuizSession />} />
            <Route path="quiz/results/:attemptId" element={<QuizResults />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="history" element={<QuizHistory />} />
            <Route path="coach" element={<AiCoach />} />
          </Route>

          <Route
            path="admin"
            element={
              <AuthGuard role="admin">
                <AdminLayout />
              </AuthGuard>
            }
          >
            <Route index element={<AdminOverview />} />
            <Route path="questions" element={<AdminQuestions />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
