import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  StudentProfile,
  ScheduleSlot,
  CourseAttendance,
  SubjectGrade,
  ExamItem,
  TuitionFeeItem,
  CampusNews,
  CampusCode,
} from '../types/fap';
import { storage } from '../utils/storage';
import { fapApi } from '../api/fapApi';

interface FapDataContextType {
  student: StudentProfile | null;
  schedule: ScheduleSlot[];
  attendance: CourseAttendance[];
  grades: SubjectGrade[];
  exams: ExamItem[];
  tuition: TuitionFeeItem[];
  news: CampusNews[];
  isLoggedIn: boolean;
  isSyncing: boolean;
  lastSyncTime: string | null;
  syncError: string | null;
  isLoginModalOpen: boolean;
  activeSubTab: string | null;
  setActiveSubTab: (sub: string | null) => void;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  syncNow: () => Promise<boolean>;
  logout: () => void;
  setStudentData: (data: {
    student?: StudentProfile;
    schedule?: ScheduleSlot[];
    attendance?: CourseAttendance[];
    exams?: ExamItem[];
    grades?: SubjectGrade[];
  }) => void;
  selectCampus: (campus: CampusCode) => void;
}

const FapDataContext = createContext<FapDataContextType | undefined>(undefined);

export const FapDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [student, setStudent] = useState<StudentProfile | null>(() => storage.getStudent());
  const [schedule, setSchedule] = useState<ScheduleSlot[]>(() => storage.getSchedule());
  const [attendance, setAttendance] = useState<CourseAttendance[]>(() => storage.getAttendance());
  const [grades, setGrades] = useState<SubjectGrade[]>(() => storage.getGrades());
  const [exams, setExams] = useState<ExamItem[]>(() => storage.getExams());
  const [tuition, setTuition] = useState<TuitionFeeItem[]>(() => storage.getTuition());
  const [news, setNews] = useState<CampusNews[]>(() => storage.getNews());

  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<string | null>(null);

  const isLoggedIn = !!(student && student.rollNumber && student.rollNumber !== 'Chưa kết nối');

  // Check URL hash for session returning from Google / FAP
  useEffect(() => {
    const handleHashSession = async () => {
      const hash = window.location.hash;
      if (hash && hash.includes('session=')) {
        try {
          const raw = hash.split('session=')[1];
          const cookies = decodeURIComponent(raw);
          window.history.replaceState(null, '', window.location.pathname);
          const res = await fapApi.loginWithCookie(cookies);
          if (res.success && res.student) {
            try {
              const syncRes = await fapApi.syncAll();
              if (syncRes.success && syncRes.data) {
                setStudentData(syncRes.data);
              } else {
                setStudentData({ student: res.student });
              }
            } catch {
              setStudentData({ student: res.student });
            }
          }
        } catch (e) {
          console.error('Failed to parse session cookie from hash:', e);
        }
      }
    };

    handleHashSession();
    window.addEventListener('hashchange', handleHashSession);
    return () => window.removeEventListener('hashchange', handleHashSession);
  }, []);

  // Check backend session on mount
  useEffect(() => {
    let isMounted = true;

    async function checkBackendStatus() {
      try {
        const status = await fapApi.getStatus();
        if (isMounted && status.isLoggedIn && status.session) {
          // If backend has active session but local has no student, sync automatically
          if (!student) {
            syncNow();
          }
        }
      } catch {
        // Backend not reached or offline
      }
    }

    checkBackendStatus();
    return () => {
      isMounted = false;
    };
  }, []);

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const setStudentData = useCallback(
    (data: {
      student?: StudentProfile;
      schedule?: ScheduleSlot[];
      attendance?: CourseAttendance[];
      exams?: ExamItem[];
      grades?: SubjectGrade[];
    }) => {
      if (data.student) {
        setStudent(data.student);
        storage.saveStudent(data.student);
      }
      if (data.schedule) {
        setSchedule(data.schedule);
        storage.saveSchedule(data.schedule);
      }
      if (data.attendance) {
        setAttendance(data.attendance);
        storage.saveAttendance(data.attendance);
      }
      if (data.exams) {
        setExams(data.exams);
        storage.saveExams(data.exams);
      }
      if (data.grades) {
        setGrades(data.grades);
        storage.saveGrades(data.grades);
      }
      setLastSyncTime(new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }));
      setSyncError(null);
    },
    []
  );

  const syncNow = useCallback(async (): Promise<boolean> => {
    setIsSyncing(true);
    setSyncError(null);
    try {
      const res = await fapApi.syncAll();
      if (res.success && res.data) {
        setStudentData(res.data);
        setIsSyncing(false);
        return true;
      } else {
        setSyncError(res.message || 'Không thể đồng bộ dữ liệu FAP.');
        setIsSyncing(false);
        return false;
      }
    } catch (err: any) {
      console.warn('Sync failed:', err);
      setSyncError(err.message || 'Không thể kết nối đến máy chủ FAP.');
      setIsSyncing(false);
      return false;
    }
  }, [setStudentData]);

  const logout = useCallback(() => {
    storage.resetAllToDefault();
    setStudent(null);
    setSchedule([]);
    setAttendance([]);
    setGrades([]);
    setExams([]);
    setTuition([]);
    setNews([]);
    setLastSyncTime(null);
    setSyncError(null);
  }, []);

  const selectCampus = useCallback(
    (campus: CampusCode) => {
      if (student) {
        const updated = { ...student, campus };
        setStudent(updated);
        storage.saveStudent(updated);
      }
    },
    [student]
  );

  return (
    <FapDataContext.Provider
      value={{
        student,
        schedule,
        attendance,
        grades,
        exams,
        tuition,
        news,
        isLoggedIn,
        isSyncing,
        lastSyncTime,
        syncError,
        isLoginModalOpen,
        activeSubTab,
        setActiveSubTab,
        openLoginModal,
        closeLoginModal,
        syncNow,
        logout,
        setStudentData,
        selectCampus,
      }}
    >
      {children}
    </FapDataContext.Provider>
  );
};

export const useFapData = () => {
  const context = useContext(FapDataContext);
  if (!context) {
    throw new Error('useFapData must be used within a FapDataProvider');
  }
  return context;
};
