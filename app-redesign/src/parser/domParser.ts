import { 
  ScheduleSlot, 
  SlotNumber, 
  CourseAttendance, 
  AttendanceSession, 
  SubjectGrade, 
  ComponentMark, 
  ExamItem, 
  StudentProfile 
} from '../types/fap';

// Slot standard mapping for FPT University
export const FPT_SLOT_TIMES: Record<SlotNumber, { start: string; end: string; range: string }> = {
  1: { start: '07:30', end: '09:00', range: '07:30 - 09:00' },
  2: { start: '09:10', end: '10:40', range: '09:10 - 10:40' },
  3: { start: '10:50', end: '12:20', range: '10:50 - 12:20' },
  4: { start: '12:50', end: '14:20', range: '12:50 - 14:20' },
  5: { start: '14:30', end: '16:00', range: '14:30 - 16:00' },
  6: { start: '16:10', end: '17:40', range: '16:10 - 17:40' },
  7: { start: '17:50', end: '19:20', range: '17:50 - 19:20' },
  8: { start: '19:30', end: '21:00', range: '19:30 - 21:00' },
};

/**
 * Parses raw HTML of FAP Schedule of Week (ScheduleOfWeek.aspx)
 */
export function parseFapScheduleHtml(htmlString: string): { slots: ScheduleSlot[]; weekDates: string[] } {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  const slots: ScheduleSlot[] = [];
  const weekDates: string[] = [];

  // Look for the schedule table
  const table = doc.querySelector('table.table, #ctl00_mainContent_Table1, table[border="1"]') || doc.querySelector('table');
  if (!table) {
    return { slots, weekDates };
  }

  const rows = Array.from(table.querySelectorAll('tr'));
  if (rows.length < 2) return { slots, weekDates };

  // Parse header row for days of the week & dates (e.g. "Monday 17/02", "Tuesday 18/02", ...)
  const headerRow = rows[0];
  const headerCells = Array.from(headerRow.querySelectorAll('th, td'));
  
  // Format dates from headers
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const datesPerCol: { dayOfWeek: string; dateStr: string }[] = [];

  // Skip column 0 (Slot label column)
  for (let i = 1; i < headerCells.length && i <= 7; i++) {
    const text = headerCells[i].textContent?.trim() || '';
    // Extract date pattern dd/MM or dd/MM/yyyy
    const dateMatch = text.match(/(\d{1,2}\/\d{1,2}(?:\/\d{4})?)/);
    const dayName = dayNames[i - 1] || `Day ${i}`;
    let dateStr = '';

    if (dateMatch) {
      const parts = dateMatch[1].split('/');
      const currentYear = new Date().getFullYear();
      const day = parts[0].padStart(2, '0');
      const month = parts[1].padStart(2, '0');
      const year = parts[2] || `${currentYear}`;
      dateStr = `${year}-${month}-${day}`;
    } else {
      dateStr = new Date().toISOString().split('T')[0];
    }
    
    datesPerCol.push({ dayOfWeek: dayName, dateStr });
    weekDates.push(dateStr);
  }

  // Parse slot rows (usually rows 1 to 8)
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const cells = Array.from(row.querySelectorAll('td'));
    if (cells.length === 0) continue;

    // First cell is slot number or time
    const slotText = cells[0].textContent?.trim() || '';
    const slotMatch = slotText.match(/(?:Slot\s*)?([1-8])/i);
    const slotNum = (slotMatch ? parseInt(slotMatch[1], 10) : r) as SlotNumber;
    const timeInfo = FPT_SLOT_TIMES[slotNum] || FPT_SLOT_TIMES[1];

    // Other cells are days
    for (let c = 1; c < cells.length && c - 1 < datesPerCol.length; c++) {
      const cell = cells[c];
      const cellText = cell.textContent?.trim() || '';
      
      // If cell is empty or "-", skip
      if (!cellText || cellText === '-' || cellText.length < 3) continue;

      const { dayOfWeek, dateStr } = datesPerCol[c - 1];

      // Extract subject code: first link or uppercase word pattern
      let subjectCode = '';
      const subjectLink = cell.querySelector('a');
      if (subjectLink) {
        subjectCode = subjectLink.textContent?.trim() || '';
      } else {
        const words = cellText.split(/\s+/);
        subjectCode = words[0] || 'SUB101';
      }

      // Extract Room (e.g. BE-302, AL-R401, P301)
      let room = 'Online';
      const roomMatch = cellText.match(/at\s+([A-Za-z0-9_-]+)/i) || 
                         cellText.match(/([A-Z]{1,3}-[A-Z0-9]+)/) ||
                         cellText.match(/Room:\s*([A-Za-z0-9_-]+)/i);
      if (roomMatch) {
        room = roomMatch[1];
      }

      // Extract Class (e.g. SE1801, IA1702, GD1603)
      let className = 'Class';
      const classMatch = cellText.match(/([A-Z]{2,4}\d{4}[A-Za-z0-9_-]*)/);
      if (classMatch) {
        className = classMatch[1];
      }

      // Extract Lecturer
      let lecturerCode = 'GV';
      const lecturerMatch = cellText.match(/by\s+([A-Za-z0-9]+)/i) || 
                            cellText.match(/GV:\s*([A-Za-z0-9]+)/i);
      if (lecturerMatch) {
        lecturerCode = lecturerMatch[1];
      }

      // Determine Attendance status
      let attendance: 'present' | 'absent' | 'future' = 'future';
      const lowerCell = cellText.toLowerCase();
      if (lowerCell.includes('attended') || lowerCell.includes('present') || cell.querySelector('.label-success') || cell.innerHTML.includes('green')) {
        attendance = 'present';
      } else if (lowerCell.includes('absent') || cell.querySelector('.label-danger') || cell.innerHTML.includes('red')) {
        attendance = 'absent';
      }

      // Check online links
      const meetLink = cell.querySelector('a[href*="meet.google.com"], a[href*="edunext"]')?.getAttribute('href') || undefined;

      // Subject names dictionary helper
      const subjectName = getSubjectName(subjectCode);

      slots.push({
        id: `slot-${dateStr}-${slotNum}-${subjectCode}`,
        date: dateStr,
        dayOfWeek,
        slot: slotNum,
        timeRange: timeInfo.range,
        subjectCode,
        subjectName,
        className,
        room,
        lecturerCode,
        attendance,
        meetUrl: meetLink,
      });
    }
  }

  return { slots, weekDates };
}

/**
 * Parses raw HTML of FAP Student Attendance Report (StudentAttendance.aspx)
 */
export function parseFapAttendanceHtml(htmlString: string): CourseAttendance[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  const results: CourseAttendance[] = [];

  const tables = Array.from(doc.querySelectorAll('table'));
  if (tables.length === 0) return results;

  // Search through all tables to find the attendance summary table
  for (const table of tables) {
    const rows = Array.from(table.querySelectorAll('tr'));
    if (rows.length < 2) continue;

    for (let i = 1; i < rows.length; i++) {
      const cells = Array.from(rows[i].querySelectorAll('td'));
      if (cells.length < 6) continue;

      const subjectCode = cells[1]?.textContent?.trim() || '';
      const subjectName = cells[2]?.textContent?.trim() || getSubjectName(subjectCode);
      const totalSlots = parseInt(cells[3]?.textContent?.trim() || '30', 10);
      const absentSlots = parseInt(cells[4]?.textContent?.trim() || '0', 10);
      
      if (!subjectCode || isNaN(totalSlots)) continue;

      const absentPercentage = Number(((absentSlots / totalSlots) * 100).toFixed(1));
      const maxAllowedAbsent = Math.floor(totalSlots * 0.2); // FPT 20% limit
      const remainingSafeAbsent = Math.max(0, maxAllowedAbsent - absentSlots);

      let warningStatus: CourseAttendance['warningStatus'] = 'safe';
      if (absentPercentage > 20) {
        warningStatus = 'failed';
      } else if (absentPercentage >= 15) {
        warningStatus = 'danger';
      } else if (absentPercentage >= 10) {
        warningStatus = 'warning';
      }

      results.push({
        subjectCode,
        subjectName,
        className: 'SE1801',
        term: 'Spring 2025',
        totalSlots,
        absentSlots,
        absentPercentage,
        maxAllowedAbsent,
        remainingSafeAbsent,
        warningStatus,
        sessions: [],
      });
    }
  }

  return results;
}

/**
 * Parses raw HTML of Student Grade Report (StudentGrade.aspx)
 */
export function parseFapGradeHtml(htmlString: string): SubjectGrade[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  const results: SubjectGrade[] = [];

  const tables = Array.from(doc.querySelectorAll('table'));
  for (const table of tables) {
    const rows = Array.from(table.querySelectorAll('tr'));
    if (rows.length < 2) continue;

    for (let r = 1; r < rows.length; r++) {
      const cells = Array.from(rows[r].querySelectorAll('td'));
      if (cells.length < 5) continue;

      const subjectCode = cells[0]?.textContent?.trim() || cells[1]?.textContent?.trim() || '';
      if (!subjectCode || subjectCode.length > 10) continue;

      const subjectName = cells[2]?.textContent?.trim() || getSubjectName(subjectCode);
      const averageText = cells[cells.length - 2]?.textContent?.trim();
      const averageScore = averageText && !isNaN(parseFloat(averageText)) ? parseFloat(averageText) : null;
      
      const statusText = cells[cells.length - 1]?.textContent?.trim().toLowerCase() || '';
      let status: SubjectGrade['status'] = 'in_progress';
      if (statusText.includes('pass') && !statusText.includes('not')) {
        status = 'passed';
      } else if (statusText.includes('not') || statusText.includes('fail')) {
        status = 'not_passed';
      }

      results.push({
        subjectCode,
        subjectName,
        credits: 3,
        term: 'Spring 2025',
        status,
        averageScore,
        components: averageScore !== null ? [
          { name: 'Average / Final Mark', weight: 100, score: averageScore, maxScore: 10 }
        ] : [],
      });
    }
  }

  return results;
}

/**
 * Parses raw HTML of Student Exam Schedule (ScheduleExams.aspx)
 */
export function parseFapExamHtml(htmlString: string): ExamItem[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  const results: ExamItem[] = [];

  const table = doc.querySelector('table');
  if (!table) return results;

  const rows = Array.from(table.querySelectorAll('tr'));
  for (let r = 1; r < rows.length; r++) {
    const cells = Array.from(rows[r].querySelectorAll('td'));
    if (cells.length < 6) continue;

    const subjectCode = cells[1]?.textContent?.trim() || '';
    const subjectName = cells[2]?.textContent?.trim() || getSubjectName(subjectCode);
    const date = cells[3]?.textContent?.trim() || '';
    const time = cells[4]?.textContent?.trim() || '';
    const room = cells[5]?.textContent?.trim() || '';
    const examTypeRaw = cells[6]?.textContent?.trim() || 'FE';
    const seatNumber = cells[7]?.textContent?.trim() || '';

    if (!subjectCode) continue;

    results.push({
      id: `exam-${subjectCode}-${r}`,
      subjectCode,
      subjectName,
      date: normalizeDate(date),
      time,
      slot: 1,
      room,
      examType: examTypeRaw.includes('PE') ? 'PE' : 'FE',
      seatNumber,
      status: 'upcoming',
      notes: 'Mang theo CCCD / Thẻ sinh viên và bút viết.',
    });
  }

  return results;
}

/**
 * Helper to normalize date string to YYYY-MM-DD
 */
function normalizeDate(rawDate: string): string {
  const parts = rawDate.split(/[-/]/);
  if (parts.length === 3) {
    if (parts[0].length === 4) {
      return `${parts[0]}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`;
    }
    const year = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
    return `${year}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
  }
  return new Date().toISOString().split('T')[0];
}

/**
 * Dictionary of popular FPT University subject names
 */
export function getSubjectName(code: string): string {
  const cleanCode = code.toUpperCase().trim();
  const dict: Record<string, string> = {
    'PRJ301': 'Java Web Application Development',
    'SWP391': 'Software Development Project',
    'PRN211': 'Basic Cross-Platform (.NET/C#)',
    'PRN221': 'Advanced Cross-Platform Application',
    'PRN231': 'Building Web API with ASP.NET Core',
    'IOT102': 'Internet of Things (IoT)',
    'MAS291': 'Applied Statistics for Computing',
    'LAB211': 'OOP with Java Lab',
    'SWE201': 'Introduction to Software Engineering',
    'DBI202': 'Database Systems',
    'CSD201': 'Data Structures and Algorithms',
    'MAD101': 'Discrete Mathematics',
    'CEA201': 'Computer Organization and Architecture',
    'NWC203': 'Computer Networking',
    'OSG202': 'Operating Systems',
    'SWT301': 'Software Testing',
    'WBP201': 'Web-Based Programming',
    'EXE101': 'Experiential Entrepreneurship 1',
    'EXE201': 'Experiential Entrepreneurship 2',
    'OJT': 'On-the-Job Training (Thực tập)',
    'SEP490': 'Software Engineering Capstone Project',
    'VOV124': 'Vovinam 2',
    'VOV134': 'Vovinam 3',
  };
  return dict[cleanCode] || `${cleanCode} - Course`;
}
