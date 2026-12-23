export type CampusCode = 'FU-HL' | 'FU-HCM' | 'FU-DN' | 'FU-CT' | 'FU-QN';

export interface Campus {
  code: CampusCode;
  name: string;
  shortName: string;
  address: string;
  color: string;
}

export interface StudentProfile {
  rollNumber: string; // MSSV (e.g. SE170123)
  memberCode: string; // Email username (e.g. AnNVSE170123)
  fullName: string;
  email: string;
  campus: CampusCode;
  major: string;
  curriculum: string; // e.g. K17 - Software Engineering
  currentTerm: string; // e.g. Spring 2025
  avatarUrl?: string;
  balance: number; // Ví tiền FAP
  gpa: number; // GPA tích lũy
  creditsPassed: number;
  totalCredits: number;
}

export type SlotNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface SlotTimeInfo {
  slot: SlotNumber;
  startTime: string; // "07:30"
  endTime: string;   // "09:00"
  label: string;     // "Slot 1 (07:30 - 09:00)"
}

export type AttendanceStatus = 'present' | 'absent' | 'future';

export interface ScheduleSlot {
  id: string;
  date: string; // YYYY-MM-DD
  dayOfWeek: string; // "Monday", "Tuesday", etc.
  slot: SlotNumber;
  timeRange: string; // "07:30 - 09:00"
  subjectCode: string; // "PRJ301"
  subjectName: string; // "Java Web Application Development"
  className: string;   // "SE1801-NET"
  room: string;        // "BE-302"
  building?: string;   // "Building Beta"
  lecturerCode: string;// "ChiLP"
  lecturerName?: string;// "Lê Phương Chi"
  attendance: AttendanceStatus;
  isExam?: boolean;
  examType?: string;   // "PE" | "FE"
  meetUrl?: string;
  edunextUrl?: string;
  notes?: string;
}

export interface AttendanceSession {
  sessionNo: number;
  date: string;
  slot: SlotNumber;
  room: string;
  lecturer: string;
  group: string;
  status: 'present' | 'absent' | 'future';
  note?: string;
}

export interface CourseAttendance {
  subjectCode: string;
  subjectName: string;
  className: string;
  term: string;
  totalSlots: number;
  absentSlots: number;
  absentPercentage: number; // e.g. 13.33
  maxAllowedAbsent: number; // 20% of totalSlots
  remainingSafeAbsent: number; // maxAllowedAbsent - absentSlots
  warningStatus: 'safe' | 'warning' | 'danger' | 'failed'; // safe (<10%), warning (10-15%), danger (15-20%), failed (>20%)
  sessions: AttendanceSession[];
}

export interface ComponentMark {
  name: string; // e.g. "Quiz 1", "Progress Test 1", "Practical Exam", "Final Exam"
  weight: number; // Percentage, e.g. 10 (%)
  score: number | null; // e.g. 8.5
  maxScore: number; // Usually 10
  comment?: string;
}

export interface SubjectGrade {
  subjectCode: string;
  subjectName: string;
  credits: number;
  term: string;
  status: 'passed' | 'not_passed' | 'in_progress';
  averageScore: number | null;
  components: ComponentMark[];
  retakeCount?: number;
}

export interface ExamItem {
  id: string;
  subjectCode: string;
  subjectName: string;
  date: string; // YYYY-MM-DD
  time: string; // "07:30 - 09:30"
  slot: SlotNumber;
  room: string;
  examType: 'PE' | 'FE' | 'EOS' | 'Oral Exam';
  seatNumber: string;
  proctor?: string; // Giám thị
  status: 'upcoming' | 'ongoing' | 'finished';
  notes?: string;
}

export interface TuitionFeeItem {
  id: string;
  term: string;
  title: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'unpaid' | 'overdue';
  description: string;
}

export interface CampusNews {
  id: string;
  title: string;
  category: 'Đào tạo' | 'Khảo thí' | 'Học phí' | 'Hoạt động';
  date: string;
  summary: string;
  isUrgent?: boolean;
  link?: string;
}
