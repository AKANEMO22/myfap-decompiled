import React, { useState, useEffect } from 'react';
import { useTheme } from '../theme/ThemeContext';
import { useFapData } from '../context/FapDataContext';
import { CheckCircle2, Clock, AlertCircle, Calendar, RefreshCw } from 'lucide-react';

export const ScheduleScreen: React.FC = () => {
  const { isDarkMode } = useTheme();
  const { schedule, exams, student, activeSubTab, setActiveSubTab, isSyncing, syncNow, openLoginModal, isLoggedIn } = useFapData();

  const [scheduleType, setScheduleType] = useState<'class' | 'exam'>('class');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  useEffect(() => {
    if (activeSubTab === 'exam') {
      setScheduleType('exam');
    } else if (activeSubTab === 'class') {
      setScheduleType('class');
    }
  }, [activeSubTab]);

  // Dynamically calculate the 7 days of the current week (T2 to CN)
  const today = new Date();
  const currentDayOfWeek = today.getDay(); // 0 is Sunday, 1 is Monday...
  const mondayOffset = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;
  const mondayDate = new Date(today);
  mondayDate.setDate(today.getDate() + mondayOffset);

  const dayLabels = [
    { label: 'T2', engName: 'Monday', fullLabel: 'Thứ Hai' },
    { label: 'T3', engName: 'Tuesday', fullLabel: 'Thứ Ba' },
    { label: 'T4', engName: 'Wednesday', fullLabel: 'Thứ Tư' },
    { label: 'T5', engName: 'Thursday', fullLabel: 'Thứ Năm' },
    { label: 'T6', engName: 'Friday', fullLabel: 'Thứ Sáu' },
    { label: 'T7', engName: 'Saturday', fullLabel: 'Thứ Bảy' },
    { label: 'CN', engName: 'Sunday', fullLabel: 'Chủ Nhật' },
  ];

  const weekDays = dayLabels.map((d, index) => {
    const targetDate = new Date(mondayDate);
    targetDate.setDate(mondayDate.getDate() + index);
    const dayNumber = targetDate.getDate().toString();
    const isoDate = targetDate.toISOString().split('T')[0];
    const isToday = targetDate.toDateString() === today.toDateString();
    const fullDate = `${d.fullLabel}, ${targetDate.getDate().toString().padStart(2, '0')}/${(
      targetDate.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')}`;

    return {
      dayOfWeek: d.label,
      dayNumber,
      fullDate,
      isToday,
      isoDate,
      engName: d.engName,
    };
  });

  // Set default selected day to today on mount
  useEffect(() => {
    const todayIndex = weekDays.findIndex((w) => w.isToday);
    if (todayIndex >= 0) {
      setSelectedDayIndex(todayIndex);
    }
  }, []);

  const selectedDay = weekDays[selectedDayIndex] || weekDays[0];

  // Filter slots for selected day: match by isoDate or by dayOfWeek name
  const daySlots = schedule.filter((s) => {
    if (s.date && s.date === selectedDay.isoDate) return true;
    if (s.dayOfWeek && s.dayOfWeek.toLowerCase() === selectedDay.engName.toLowerCase()) return true;
    return false;
  });

  return (
    <div className="flex-1 px-5 pt-4 pb-6 overflow-y-auto">
      {/* Screen Title & Quick Sync */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1
            className={`text-[26px] font-bold tracking-tight leading-tight ${
              isDarkMode ? 'text-white' : 'text-[#17191C]'
            }`}
          >
            Lịch
          </h1>
          <p
            className={`text-[12px] mt-0.5 ${
              isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
            }`}
          >
            {student?.currentTerm || 'Lịch biểu FAP'}
          </p>
        </div>

        <button
          onClick={() => (isLoggedIn ? syncNow() : openLoginModal())}
          disabled={isSyncing}
          className="p-2 rounded-xl border border-[#F36A21]/30 text-[#F36A21] bg-[#F36A21]/10 active:scale-95 transition-transform"
          title="Làm mới lịch"
        >
          <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Underline Selector: Lịch học / Lịch thi */}
      <div className="flex border-b border-[#EAECF0] dark:border-[#2A2D35] mb-5">
        <button
          onClick={() => {
            setScheduleType('class');
            setActiveSubTab('class');
          }}
          className={`flex-1 pb-3 text-[15px] font-semibold text-center transition-colors relative ${
            scheduleType === 'class'
              ? 'text-[#F36A21]'
              : isDarkMode
              ? 'text-[#8E95A2]'
              : 'text-[#5E646F]'
          }`}
        >
          Lịch học ({schedule.length})
          {scheduleType === 'class' && (
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F36A21] rounded-full" />
          )}
        </button>
        <button
          onClick={() => {
            setScheduleType('exam');
            setActiveSubTab('exam');
          }}
          className={`flex-1 pb-3 text-[15px] font-semibold text-center transition-colors relative ${
            scheduleType === 'exam'
              ? 'text-[#F36A21]'
              : isDarkMode
              ? 'text-[#8E95A2]'
              : 'text-[#5E646F]'
          }`}
        >
          Lịch thi ({exams.length})
          {scheduleType === 'exam' && (
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F36A21] rounded-full" />
          )}
        </button>
      </div>

      {scheduleType === 'class' ? (
        <>
          {/* Weekday Strip: T2 - CN */}
          <div className="flex justify-between items-center mb-6">
            {weekDays.map((day, idx) => {
              const isSelected = selectedDayIndex === idx;
              return (
                <button
                  key={day.dayOfWeek}
                  onClick={() => setSelectedDayIndex(idx)}
                  className={`flex flex-col items-center justify-center transition-all ${
                    isSelected
                      ? 'w-11 py-2 bg-[#F36A21] text-white rounded-xl shadow-sm'
                      : 'w-10 py-2 text-[#5E646F] dark:text-[#8E95A2]'
                  }`}
                >
                  <span
                    className={`text-[12px] font-semibold ${
                      isSelected ? 'text-white' : ''
                    }`}
                  >
                    {day.dayOfWeek}
                  </span>
                  <span
                    className={`text-[15px] font-bold mt-0.5 ${
                      isSelected
                        ? 'text-white'
                        : isDarkMode
                        ? 'text-white'
                        : 'text-[#17191C]'
                    }`}
                  >
                    {day.dayNumber}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Day Heading */}
          <div className="mb-3.5 flex items-center justify-between">
            <h2
              className={`text-[17px] font-bold ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            >
              {selectedDay.fullDate}
            </h2>
            <span
              className={`text-[12px] font-semibold px-2 py-0.5 rounded-full ${
                daySlots.length > 0
                  ? 'bg-[#F36A21]/15 text-[#F36A21]'
                  : isDarkMode
                  ? 'bg-[#2A2D35] text-[#8E95A2]'
                  : 'bg-[#F2F4F7] text-[#5E646F]'
              }`}
            >
              {daySlots.length} ca học
            </span>
          </div>

          {/* Schedule List */}
          {daySlots.length > 0 ? (
            <div
              className={`rounded-2xl border transition-colors shadow-sm divide-y overflow-hidden ${
                isDarkMode
                  ? 'bg-[#1E2025] border-[#2A2D35] divide-[#2A2D35]'
                  : 'bg-white border-[#EAECF0] divide-[#F0F2F5]'
              }`}
            >
              {daySlots.map((item, idx) => (
                <div key={item.id || idx} className="p-4 flex items-center justify-between">
                  <div className="flex-1 pr-3">
                    <span
                      className={`text-[12px] block ${
                        item.attendance === 'future'
                          ? 'font-bold text-[#F36A21]'
                          : isDarkMode
                          ? 'text-[#8E95A2]'
                          : 'text-[#5E646F]'
                      }`}
                    >
                      Slot {item.slot} ({item.timeRange})
                    </span>
                    <h3
                      className={`text-[15px] font-bold mt-0.5 ${
                        isDarkMode ? 'text-white' : 'text-[#17191C]'
                      }`}
                    >
                      {item.subjectCode} - {item.subjectName}
                    </h3>
                    <p
                      className={`text-[13px] mt-0.5 ${
                        isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                      }`}
                    >
                      Phòng: <strong className="text-[#F36A21]">{item.room}</strong> · {item.className} · GV: {item.lecturerCode}
                    </p>
                  </div>

                  {/* Right Status Indicator */}
                  <div className="shrink-0">
                    {item.attendance === 'present' ? (
                      <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Có mặt</span>
                      </span>
                    ) : item.attendance === 'absent' ? (
                      <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-rose-500/15 text-rose-500 flex items-center space-x-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>Vắng</span>
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-amber-500/15 text-amber-500 flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Chưa học</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              className={`p-8 rounded-2xl border text-center space-y-2 ${
                isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
              }`}
            >
              <Calendar className="w-8 h-8 text-[#F36A21] mx-auto opacity-70" />
              <p
                className={`text-[15px] font-bold ${
                  isDarkMode ? 'text-white' : 'text-[#17191C]'
                }`}
              >
                Không có ca học vào ngày này
              </p>
              <p
                className={`text-[12px] ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                Chọn ngày khác trên thanh thứ trong tuần để xem lịch.
              </p>
            </div>
          )}
        </>
      ) : (
        /* Lịch thi List */
        <div className="space-y-4">
          <div className="mb-2">
            <h2
              className={`text-[17px] font-bold ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            >
              Lịch thi {student?.currentTerm ? `học kỳ ${student.currentTerm}` : ''}
            </h2>
          </div>

          {exams.length > 0 ? (
            exams.map((exam, idx) => (
              <div
                key={exam.id || idx}
                className={`p-4 rounded-2xl border transition-colors shadow-sm ${
                  isDarkMode
                    ? 'bg-[#1E2025] border-[#2A2D35]'
                    : 'bg-white border-[#EAECF0]'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[13px] font-bold text-[#F36A21]">
                    {exam.date} · {exam.time}
                  </span>
                  <span
                    className={`text-[12px] font-semibold px-2 py-0.5 rounded-md ${
                      isDarkMode
                        ? 'bg-[#2A2D35] text-white'
                        : 'bg-[#F8F9FA] text-[#17191C]'
                    }`}
                  >
                    Ghế (SBD): {exam.seatNumber}
                  </span>
                </div>
                <h3
                  className={`text-[16px] font-bold ${
                    isDarkMode ? 'text-white' : 'text-[#17191C]'
                  }`}
                >
                  {exam.subjectCode} - {exam.subjectName}
                </h3>
                <p
                  className={`text-[13px] mt-1 ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  Phòng thi: <strong className="text-[#F36A21]">{exam.room}</strong> · Hình thức:{' '}
                  {exam.examType || 'FE (Tập trung)'}
                </p>
              </div>
            ))
          ) : (
            <div
              className={`p-8 rounded-2xl border text-center space-y-2 ${
                isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
              }`}
            >
              <Calendar className="w-8 h-8 text-[#F36A21] mx-auto opacity-70" />
              <p
                className={`text-[15px] font-bold ${
                  isDarkMode ? 'text-white' : 'text-[#17191C]'
                }`}
              >
                Chưa có lịch thi chính thức
              </p>
              <p
                className={`text-[12px] ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                Lịch thi sẽ được cập nhật khi phòng Khảo thí công bố.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
