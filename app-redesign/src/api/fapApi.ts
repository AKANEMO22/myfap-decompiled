import {
  StudentProfile,
  ScheduleSlot,
  CourseAttendance,
  SubjectGrade,
  ExamItem,
  TuitionFeeItem,
  CampusNews
} from '../types/fap';

let cachedBaseUrl: string | null = null;

export async function getApiBaseUrl(): Promise<string> {
  if (cachedBaseUrl) return cachedBaseUrl;

  const candidates = [
    'http://10.0.2.2:3001',
    'http://localhost:3001',
    'http://127.0.0.1:3001',
    'http://192.168.3.176:3001',
  ];

  for (const url of candidates) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1200);
      const res = await fetch(`${url}/api/health`, {
        signal: controller.signal,
        mode: 'cors',
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        cachedBaseUrl = url;
        console.log(`[fapApi] Connected to backend at: ${url}`);
        return url;
      }
    } catch {
      // try next candidate
    }
  }

  // Fallback default
  return 'http://10.0.2.2:3001';
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const baseUrl = await getApiBaseUrl();
  const url = `${baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || errorBody.error || `HTTP error ${response.status}`);
  }

  return response.json();
}

export const fapApi = {
  getApiBaseUrl,

  async checkHealth(): Promise<boolean> {
    try {
      const res = await request<{ status: string }>('/api/health');
      return res.status === 'ok';
    } catch {
      return false;
    }
  },

  async getStatus(): Promise<{ isLoggedIn: boolean; session?: any }> {
    return request<{ isLoggedIn: boolean; session?: any }>('/api/fap/status');
  },

  async getLoginPage(): Promise<{
    viewState: string;
    viewStateGenerator: string;
    eventValidation: string;
    captchaBase64: string | null;
  }> {
    return request('/api/fap/login-page');
  },

  async loginWithCredentials(params: {
    campusId: string;
    username: string;
    password: string;
    captchaCode: string;
    viewState: string;
    viewStateGenerator: string;
    eventValidation: string;
  }): Promise<{ success: boolean; message?: string; student?: StudentProfile }> {
    return request('/api/fap/login', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  },

  async loginWithCookie(cookies: string): Promise<{
    success: boolean;
    message?: string;
    student?: StudentProfile;
  }> {
    return request('/api/fap/login-cookie', {
      method: 'POST',
      body: JSON.stringify({ cookies }),
    });
  },

  async syncAll(): Promise<{
    success: boolean;
    data?: {
      student: StudentProfile;
      schedule: ScheduleSlot[];
      attendance: CourseAttendance[];
      exams: ExamItem[];
      grades?: SubjectGrade[];
    };
    message?: string;
  }> {
    return request('/api/fap/sync-all');
  },

  async getSchedule(): Promise<{ success: boolean; schedule: ScheduleSlot[] }> {
    return request('/api/fap/schedule');
  },

  async getAttendance(): Promise<{ success: boolean; attendance: CourseAttendance[] }> {
    return request('/api/fap/attendance');
  },

  async getExams(): Promise<{ success: boolean; exams: ExamItem[] }> {
    return request('/api/fap/exams');
  },

  async getGrades(): Promise<{ success: boolean; grades: SubjectGrade[] }> {
    return request('/api/fap/grades');
  },
};
