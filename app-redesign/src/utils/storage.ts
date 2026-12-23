import { 
  StudentProfile, 
  ScheduleSlot, 
  CourseAttendance, 
  SubjectGrade, 
  ExamItem, 
  TuitionFeeItem, 
  CampusNews 
} from '../types/fap';

const STORAGE_KEYS = {
  STUDENT: 'fap_real_student',
  SCHEDULE: 'fap_real_schedule',
  ATTENDANCE: 'fap_real_attendance',
  GRADES: 'fap_real_grades',
  EXAMS: 'fap_real_exams',
  TUITION: 'fap_real_tuition',
  NEWS: 'fap_real_news',
  THEME: 'fap_real_theme',
  ACTIVE_TAB: 'fap_real_active_tab',
};

export const storage = {
  getStudent: (): StudentProfile | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.STUDENT);
      if (data) {
        const parsed = JSON.parse(data);
        if (parsed && parsed.rollNumber && parsed.rollNumber !== 'Chưa kết nối') {
          return parsed;
        }
      }
      return null;
    } catch {
      return null;
    }
  },
  saveStudent: (student: StudentProfile | null) => {
    if (student) {
      localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(student));
    } else {
      localStorage.removeItem(STORAGE_KEYS.STUDENT);
    }
  },

  getSchedule: (): ScheduleSlot[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SCHEDULE);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
      return [];
    } catch {
      return [];
    }
  },
  saveSchedule: (schedule: ScheduleSlot[]) => {
    localStorage.setItem(STORAGE_KEYS.SCHEDULE, JSON.stringify(schedule));
  },

  getAttendance: (): CourseAttendance[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ATTENDANCE);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
      return [];
    } catch {
      return [];
    }
  },
  saveAttendance: (attendance: CourseAttendance[]) => {
    localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendance));
  },

  getGrades: (): SubjectGrade[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.GRADES);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
      return [];
    } catch {
      return [];
    }
  },
  saveGrades: (grades: SubjectGrade[]) => {
    localStorage.setItem(STORAGE_KEYS.GRADES, JSON.stringify(grades));
  },

  getExams: (): ExamItem[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.EXAMS);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
      return [];
    } catch {
      return [];
    }
  },
  saveExams: (exams: ExamItem[]) => {
    localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(exams));
  },

  getTuition: (): TuitionFeeItem[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TUITION);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
      return [];
    } catch {
      return [];
    }
  },
  saveTuition: (tuition: TuitionFeeItem[]) => {
    localStorage.setItem(STORAGE_KEYS.TUITION, JSON.stringify(tuition));
  },

  getNews: (): CampusNews[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.NEWS);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
      return [];
    } catch {
      return [];
    }
  },
  saveNews: (news: CampusNews[]) => {
    localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(news));
  },

  resetAllToDefault: () => {
    localStorage.clear();
  }
};
