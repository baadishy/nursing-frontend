import { createBrowserRouter, Navigate } from "react-router";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { SignUpPage } from "@/pages/SignUpPage";
import { SectionPage } from "@/pages/SectionPage";
import { SubjectPage } from "@/pages/SubjectPage";
import { LessonPage } from "@/pages/LessonPage";
import { QuizPage } from "@/pages/QuizPage";
import { LandingPage } from "@/pages/LandingPage";
import { loadStoredToken } from "@/services/api";

const hasToken = () => Boolean(loadStoredToken());

const withAuth =
  (Page: () => JSX.Element) =>
  () =>
    hasToken() ? <Page /> : <Navigate to="/login" replace />;

export const router = createBrowserRouter([
  {
    path: "/",
    element: hasToken() ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />,
  },
  {
    path: "/home",
    Component: withAuth(HomePage),
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignUpPage,
  },
  {
    path: "/landing",
    Component: withAuth(LandingPage),
  },
  {
    path: "/sections/:id",
    Component: withAuth(SectionPage),
  },
  {
    path: "/subjects/:id",
    Component: withAuth(SubjectPage),
  },
  {
    path: "/lessons/:id",
    Component: withAuth(LessonPage),
  },
  {
    path: "/quiz/:id",
    Component: withAuth(QuizPage),
  },
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);
