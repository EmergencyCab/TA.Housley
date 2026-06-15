import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "sonner";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import PageNotFound from "./lib/PageNotFound";
import { AuthProvider, useAuth } from "@/lib/AuthContext";
import UserNotRegisteredError from "@/components/UserNotRegisteredError";
import { RoleProvider, useRole } from "@/context/RoleContext";

// Pages
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import GuestView from "@/pages/GuestView";
import Dashboard from "@/pages/Dashboard";
import MyBlog from "@/pages/student/MyBlog";
import Paperwork from "@/pages/student/Paperwork";
import StudentAttendance from "@/pages/student/StudentAttendance";
import Profile from "@/pages/Profile";
import RollCall from "@/pages/ta/RollCall";
import Submissions from "@/pages/ta/Submissions";
import Roster from "@/pages/ta/Roster";
import PeopleTAView from "@/pages/ta/People";
import AdminCourses from "@/pages/admin/AdminCourses";
import AdminPeople from "@/pages/admin/AdminPeople";
import PendingApprovals from "@/pages/admin/PendingApprovals";
import Editor from "@/pages/Editor";

// Layout
import AppShell from "@/components/layout/AppShell";

const RoleRouter = () => {
  const { currentRole, isGuest } = useRole();

  // Guest/unauthenticated routes
  if (isGuest) {
    return <Navigate to="/" replace />;
  }

  // Redirect admin to admin dashboard
  if (currentRole === "admin") {
    return <Navigate to="/admin/courses" replace />;
  }

  return <Navigate to="/dashboard" replace />;
};

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } =
    useAuth();

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/guest" element={<GuestView />} />
      <Route path="/home" element={<RoleRouter />} />

      {/* Editor (standalone layout) */}
      <Route path="/editor/:id" element={<Editor />} />

      {/* App shell with sidebar */}
      <Route element={<AppShell />}>
        {/* Student routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/blog" element={<MyBlog />} />
        <Route path="/paperwork" element={<Paperwork />} />
        <Route path="/attendance" element={<StudentAttendance />} />
        <Route path="/profile" element={<Profile />} />

        {/* TA/Professor routes */}
        <Route path="/ta/attendance" element={<RollCall />} />
        <Route path="/ta/submissions" element={<Submissions />} />
        <Route path="/ta/roster" element={<Roster />} />
        <Route path="/ta/people" element={<PeopleTAView />} />

        {/* Admin routes */}
        <Route path="/admin/courses" element={<AdminCourses />} />
        <Route path="/admin/people" element={<AdminPeople />} />
        <Route path="/admin/approvals" element={<PendingApprovals />} />
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <RoleProvider>
          <Router>
            <AuthenticatedApp />
          </Router>
          <Toaster />
          <Sonner position="top-right" richColors />
        </RoleProvider>
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;
