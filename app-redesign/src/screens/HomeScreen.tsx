import React from 'react';
import { useTheme } from '../theme/ThemeContext';
import { useFapData } from '../context/FapDataContext';
import { Bell, ChevronRight, Calendar, RefreshCw, LogIn, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const { isDarkMode, setActiveTab } = useTheme();
  const {
    student,
    schedule,
    attendance,
    exams,
    isLoggedIn,
    isSyncing,
    syncNow,
    openLoginModal,
    setActiveSubTab,
  } = useFapData();

  // Current date formatted in Vietnamese
  const todayDateStr = new Intl.DateTimeFormat('vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  // Determine today's day name (Monday, Tuesday, etc.)
  const dayIndex = new Date().getDay(); // 0 is Sunday, 1 is Monday...
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayDayName = dayNames[dayIndex];
  const todayIso = new Date().toISOString().split('T')[0];

  // Filter today's classes
  const todaySlots = schedule.filter(
    (s) => s.date === todayIso || s.dayOfWeek.toLowerCase() === todayDayName.toLowerCase()
  );

  // Next slot: find future slot or fallback to first today slot or first overall slot
  const nextSlot =
    todaySlots.find((s) => s.attendance === 'future') || todaySlots[0] || schedule[0];

  // Next exam
  const nextExam = exams[0];

  const handleSyncClick = async () => {
    if (!isLoggedIn) {
      openLoginModal();
    } else {
      await syncNow();
    }
  };

  return (
    <div className="flex-1 px-5 pt-4 pb-6 overflow-y-auto">
      <div>
        {/* Top Student Bar / Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center space-x-3">
            <div
              onClick={openLoginModal}
              className={`w-11 h-11 rounded-2xl flex items-center justify-center cursor-pointer border transition-transform active:scale-95 ${
                isDarkMode
                  ? 'bg-[#1E2025] border-[#2A2D35] text-white'
                  : 'bg-white border-[#EAECF0] text-[#17191C]'
              }`}
            >
              {student?.avatarUrl ? (
                <img
                  src={student.avatarUrl}
                  alt={student.fullName}
                  className="w-full h-full rounded-2xl object-cover"
                />
              ) : (
                <span className="text-[14px] font-bold text-[#F36A21]">
                  {student?.fullName ? student.fullName.slice(0, 2).toUpperCase() : 'FAP'}
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1
                  className={`text-[18px] font-bold tracking-tight leading-tight ${
                    isDarkMode ? 'text-white' : 'text-[#17191C]'
                  }`}
                >
                  {isLoggedIn ? student?.fullName : 'Chào bạn!'}
                </h1>
                {isLoggedIn && student?.rollNumber && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#F36A21]/15 text-[#F36A21]">
                    {student.rollNumber}
                  </span>
                )}
              </div>
              <p
                className={`text-[12px] mt-0.5 capitalize ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                {isLoggedIn
                  ? [student?.campus, student?.currentTerm].filter(Boolean).join(' • ') || 'Đã kết nối FAP'
                  : todayDateStr}
              </p>
            </div>
          </div>

          {/* Sync / Login Action Button */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleSyncClick}
              disabled={isSyncing}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-[#F36A21]/30 bg-[#F36A21]/10 text-[#F36A21] text-[12px] font-bold active:scale-95 transition-all shadow-sm"
              title="Đồng bộ dữ liệu FAP thật"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Đang tải...' : isLoggedIn ? 'Đồng bộ' : 'Đăng nhập'}</span>
            </button>

            <div
              onClick={() => setActiveTab('services')}
              className="relative p-1.5 -mr-1 cursor-pointer"
            >
              <Bell
                className={`w-5 h-5 stroke-[1.8] ${
                  isDarkMode ? 'text-white' : 'text-[#17191C]'
                }`}
              />
              {exams.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#F36A21] rounded-full border border-white dark:border-[#121316]" />
              )}
            </div>
          </div>
        </div>

        {/* Not Logged In Banner */}
        {!isLoggedIn && (
          <div
            onClick={openLoginModal}
            className="mb-5 p-3.5 rounded-2xl bg-gradient-to-r from-[#F36A21]/15 to-amber-500/10 border border-[#F36A21]/30 flex items-center justify-between cursor-pointer active:scale-[0.99] transition-transform"
          >
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#F36A21] text-white flex items-center justify-center shrink-0">
                <LogIn className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-[#F36A21]">Chưa kết nối cổng FAP</h4>
                <p
                  className={`text-[11px] ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  Chạm để đăng nhập tài khoản / cookie lấy dữ liệu thật
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#F36A21]" />
          </div>
        )}

        {/* Lớp tiếp theo Card */}
        <div
          onClick={() => {
            setActiveTab('schedule');
            setActiveSubTab('class');
          }}
          className={`relative overflow-hidden rounded-2xl border transition-colors mb-6 shadow-sm cursor-pointer active:scale-[0.99] ${
            isDarkMode
              ? 'bg-[#1E2025] border-[#2A2D35]'
              : 'bg-white border-[#EAECF0]'
          }`}
        >
          {/* Inset Orange Accent Bar */}
          <div className="absolute left-2.5 top-3.5 bottom-3.5 w-[4px] bg-[#F36A21] rounded-full" />

          <div className="pl-6 pr-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center space-x-3.5">
              <div
                className={`shrink-0 ${
                  isDarkMode ? 'text-white' : 'text-[#17191C]'
                }`}
              >
                <svg
                  className="w-6 h-6 text-[#F36A21]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <span
                  className={`text-[12px] font-medium block ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  {nextSlot ? `Ca học tiếp theo · Slot ${nextSlot.slot}` : 'Ca học tiếp theo'}
                </span>
                <h2
                  className={`text-[16px] font-bold tracking-tight mt-0.5 line-clamp-1 ${
                    isDarkMode ? 'text-white' : 'text-[#17191C]'
                  }`}
                >
                  {nextSlot
                    ? `${nextSlot.subjectCode} - ${nextSlot.subjectName}`
                    : 'Hôm nay không có ca học'}
                </h2>
                <p
                  className={`text-[12px] mt-0.5 ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  {nextSlot
                    ? `${nextSlot.timeRange} · ${nextSlot.room} (GV: ${nextSlot.lecturerCode || 'FPTU'})`
                    : 'Chạm để xem toàn bộ lịch tuần'}
                </p>
              </div>
            </div>
            <ChevronRight
              className={`w-5 h-5 shrink-0 ${
                isDarkMode ? 'text-[#8E95A2]' : 'text-[#A0A5B1]'
              }`}
            />
          </div>
        </div>

        {/* Lịch hôm nay Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3
              className={`text-[17px] font-bold ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            >
              Lịch hôm nay ({todaySlots.length} ca)
            </h3>
            <button
              onClick={() => {
                setActiveTab('schedule');
                setActiveSubTab('class');
              }}
              className={`text-[13px] font-normal flex items-center space-x-0.5 transition-colors hover:text-[#F36A21] ${
                isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
              }`}
            >
              <span>Xem tất cả</span>
              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
          </div>

          {/* Timeline */}
          {todaySlots.length > 0 ? (
            <div className="relative pl-7 space-y-6">
              <div
                className={`absolute left-[5px] top-3 bottom-6 w-[2px] ${
                  isDarkMode ? 'bg-[#2A2D35]' : 'bg-[#EAECF0]'
                }`}
              />

              {todaySlots.map((item, idx) => {
                const isPast = item.attendance === 'present';
                const isAbsent = item.attendance === 'absent';

                return (
                  <div key={item.id || idx} className="relative flex items-start justify-between">
                    {/* Timeline node */}
                    <div className="absolute -left-[27px] top-1">
                      {isPast ? (
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-emerald-500 bg-emerald-500/20" />
                      ) : isAbsent ? (
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-rose-500 bg-rose-500/20" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-[#F36A21] bg-[#F8F9FA] dark:bg-[#121316]" />
                      )}
                    </div>

                    <div className="flex-1 pr-3">
                      <span
                        className={`text-[12px] block ${
                          item.attendance === 'future'
                            ? 'font-bold text-[#17191C] dark:text-white'
                            : isDarkMode
                            ? 'text-[#8E95A2]'
                            : 'text-[#5E646F]'
                        }`}
                      >
                        Slot {item.slot} ({item.timeRange})
                      </span>
                      <h4
                        className={`text-[15px] font-bold mt-0.5 ${
                          isDarkMode ? 'text-white' : 'text-[#17191C]'
                        }`}
                      >
                        {item.subjectCode} - {item.subjectName}
                      </h4>
                      <p
                        className={`text-[13px] mt-0.5 ${
                          isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                        }`}
                      >
                        {item.room} · {item.className} · GV: {item.lecturerCode}
                      </p>
                    </div>

                    {/* Status badge */}
                    <div className="pt-1.5 shrink-0">
                      {item.attendance === 'present' ? (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center space-x-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Có mặt</span>
                        </span>
                      ) : item.attendance === 'absent' ? (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-500 flex items-center space-x-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>Vắng</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-500 flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>Chưa học</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              className={`p-6 rounded-2xl border text-center space-y-2 ${
                isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
              }`}
            >
              <Calendar className="w-8 h-8 text-[#F36A21] mx-auto opacity-70" />
              <p
                className={`text-[14px] font-semibold ${
                  isDarkMode ? 'text-white' : 'text-[#17191C]'
                }`}
              >
                Hôm nay bạn không có ca học nào
              </p>
              <p
                className={`text-[12px] ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                {isLoggedIn
                  ? 'Tận hưởng ngày nghỉ hoặc xem lịch tuần để chuẩn bị bài nhé!'
                  : 'Hãy bấm nút Đồng bộ ở góc trên để kết nối dữ liệu thật từ FAP.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Có lịch thi Notice Card */}
      <div
        onClick={() => {
          setActiveTab('schedule');
          setActiveSubTab('exam');
        }}
        className={`rounded-2xl p-4 flex items-center justify-between cursor-pointer border transition-colors mt-6 active:scale-[0.99] ${
          isDarkMode
            ? 'bg-[#261C18] border-[#3D271E]'
            : 'bg-[#FFF2EB] border-[#FDE5D8]'
        }`}
      >
        <div className="flex items-center space-x-3.5">
          <div className="text-[#F36A21] shrink-0">
            <Calendar className="w-6 h-6 stroke-[1.8]" />
          </div>
          <div>
            <h4
              className={`text-[15px] font-bold ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            >
              {nextExam ? `Lịch thi: ${nextExam.subjectCode}` : 'Lịch thi học kỳ'}
            </h4>
            <p
              className={`text-[13px] mt-0.5 line-clamp-1 ${
                isDarkMode ? 'text-[#E5D2C8]' : 'text-[#5E646F]'
              }`}
            >
              {nextExam
                ? `${nextExam.date} · ${nextExam.subjectName} (${nextExam.room} · SBD: ${nextExam.seatNumber})`
                : 'Chưa có lịch thi mới hoặc nhấn để kiểm tra'}
            </p>
          </div>
        </div>
        <ChevronRight
          className={`w-5 h-5 shrink-0 ${
            isDarkMode ? 'text-[#E5D2C8]' : 'text-[#5E646F]'
          }`}
        />
      </div>
    </div>
  );
};
