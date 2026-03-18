import { createBrowserRouter } from "react-router";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { SignUpPage } from "@/pages/SignUpPage";
import { SectionPage } from "@/pages/SectionPage";
import { SubjectPage } from "@/pages/SubjectPage";
import { LessonPage } from "@/pages/LessonPage";
import { QuizPage } from "@/pages/QuizPage";
import { LandingPage } from "@/pages/LandingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/home",
    Component: HomePage,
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
    path: "/sections/:id",
    Component: SectionPage,
  },
  {
    path: "/subjects/:id",
    Component: SubjectPage,
  },
  {
    path: "/lessons/:id",
    Component: LessonPage,
  },
  {
    path: "/quiz/:id",
    Component: QuizPage,
  },
  {
    path: "*",
    element: (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">404</h1>
          <p className="text-gray-600">الصفحة غير موجودة</p>
        </div>
      </div>
    ),
  },
]);
