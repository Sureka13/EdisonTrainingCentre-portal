import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import LandingLogin from '../pages/LandingLogin.jsx';
import StudentDashboard from '../pages/StudentDashboard.jsx';
import CoursesPage from '../pages/CoursesPage.jsx';
import NotesMaterialsPage from '../pages/NotesMaterialsPage.jsx';
import TeacherAdminDashboard from '../pages/TeacherAdminDashboard.jsx';
import ClassroomView from '../pages/ClassroomView.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingLogin />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/notes" element={<NotesMaterialsPage />} />
          <Route path="/classroom" element={<ClassroomView />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute roles={['teacher']} />}>
        <Route element={<AppLayout />}>
          <Route path="/teacher" element={<TeacherAdminDashboard />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
