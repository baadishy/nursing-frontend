import axios from "axios";

const baseURL = import.meta?.env?.VITE_API_URL || "http://localhost:3000/api";

export const api = axios.create({
  baseURL,
  withCredentials: true,
});

const TOKEN_COOKIE = "token";

const readTokenCookie = () => {
  if (typeof document === "undefined") return "";
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${TOKEN_COOKIE}=`));
  return match ? decodeURIComponent(match.split("=")[1]) : "";
};

export type UserRole = "student" | "admin";

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    role: UserRole;
    isApproved: boolean;
  };
}

export interface Section {
  _id: string;
  name: string;
  nameAr?: string;
  description?: string;
  descriptionAr?: string;
  order?: number;
  grade: "1" | "2" | "3";
}

export interface Category {
  _id: string;
  name: string;
  nameAr?: string;
  description?: string;
  descriptionAr?: string;
  order?: number;
  sectionId: string;
}

export interface Subject {
  _id: string;
  name: string;
  nameAr?: string;
  description?: string;
  descriptionAr?: string;
  categoryIds: string[];
}

export interface LessonPart {
  _id: string;
  title: string;
  titleAr?: string;
  text?: string;
  textAr?: string;
  videos?: string[];
  images?: string[];
  files?: string[];
}

export interface Lesson {
  _id: string;
  title: string;
  titleAr?: string;
  subjectId: string;
  importance?: string;
  importanceAr?: string;
  parts: LessonPart[];
}

export interface QuizQuestion {
  _id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Quiz {
  _id: string;
  lessonId: string;
  title: string;
  questions: QuizQuestion[];
}

export const setAuthToken = (token?: string) => {
  if (typeof document === "undefined") return;

  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    document.cookie = `${TOKEN_COOKIE}=${encodeURIComponent(
      token,
    )}; path=/; SameSite=Lax`;
  } else {
    delete api.defaults.headers.common.Authorization;
    document.cookie = `${TOKEN_COOKIE}=; path=/; Max-Age=0; path=/; SameSite=Lax`;
  }
};

export const loadStoredToken = () => {
  const token = readTokenCookie();
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
  return token;
};

// --------- Auth endpoints ------------ //
export const login = (payload: { id: string; name: string }) =>
  api.post<AuthResponse>("/auth/login", payload);

export const signup = (payload: {
  name: string;
  grade: number | string;
  governorate: string;
  classNumber: string;
  schoolName: string;
}) => api.post<AuthResponse>("/auth/signup", payload);

// --------- Content endpoints ---------- //
export const fetchSections = () => api.get<Section[]>("/sections");
export const fetchCategoriesBySection = (sectionId: string) =>
  api.get<Category[]>(`/categories/${sectionId}`);
export const fetchSubjects = () => api.get<Subject[]>("/subjects");
export const fetchSubjectsByCategory = (categoryId: string) =>
  api.get<Subject[]>(`/subjects/${categoryId}`);
export const fetchLessonsBySubject = (subjectId: string) =>
  api.get<Lesson[]>(`/lessons/${subjectId}`);
export const fetchLesson = (lessonId: string) =>
  api.get<Lesson>(`/lesson/${lessonId}`);
export const fetchQuizByLesson = (lessonId: string) =>
  api.get<Quiz>(`/quiz/${lessonId}`);

// --------- Quiz attempts -------------- //
export const submitQuiz = (payload: {
  quizId: string;
  answers: { questionId: string; selectedAnswer: number }[];
}) => api.post("/quiz/submit", payload);
