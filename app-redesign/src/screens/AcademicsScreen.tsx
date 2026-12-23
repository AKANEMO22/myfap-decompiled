import React, { useState, useEffect } from 'react';
import { useTheme } from '../theme/ThemeContext';
import { useFapData } from '../context/FapDataContext';
import { ChevronRight, ArrowLeft, ShieldCheck, AlertTriangle, CheckCircle2, XCircle, GraduationCap } from 'lucide-react';

type AcademicSection = 'overview' | 'grades' | 'attendance' | 'progress';

export const AcademicsScreen: React.FC = () => {
  const { isDarkMode } = useTheme();
  const { student, grades, attendance, activeSubTab, setActiveSubTab } = useFapData();

  const [section, setSection] = useState<AcademicSection>('overview');

  useEffect(() => {
    if (activeSubTab === 'grades') {
      setSection('grades');
    } else if (activeSubTab === 'attendance') {
      setSection('attendance');
    }
  }, [activeSubTab]);

  // Compute real GPA & Credits
  const earnedCredits = student?.creditsPassed || 0;
  const totalCredits = student?.totalCredits || 0;
  const progressPercent = totalCredits > 0 ? Math.min(100, Math.round((earnedCredits / totalCredits) * 100)) : 0;
  const gpa = student?.gpa || 0;

  return (
    <div className="flex-1 px-5 pt-4 pb-6 overflow-y-auto">
      {/* Title / Back Header */}
      <div className="mb-5 flex items-center justify-between">
        {section === 'overview' ? (
          <div>
            <h1
              className={`text-[26px] font-bold tracking-tight leading-tight ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            >
              Học tập
            </h1>
            <p
              className={`text-[12px] mt-0.5 ${
                isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
              }`}
            >
              {student ? `${student.major} · ${student.curriculum}` : 'Chưa đăng nhập'}
            </p>
          </div>
        ) : (
          <button
            onClick={() => {
              setSection('overview');
              setActiveSubTab(null);
            }}
            className="flex items-center space-x-2 text-[#F36A21] font-bold text-[15px] active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>
              {section === 'grades'
                ? 'Bảng điểm'
                : section === 'attendance'
                ? 'Điểm danh & Chuyên cần'
                : 'Tiến độ học tập'}
            </span>
          </button>
        )}
      </div>

      {section === 'overview' && (
        <>
          {/* GPA & Credits Summary Panel */}
          <div
            className={`p-5 rounded-2xl border mb-6 shadow-sm transition-colors ${
              isDarkMode
                ? 'bg-[#1E2025] border-[#2A2D35]'
                : 'bg-white border-[#EAECF0]'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <span
                  className={`text-[13px] font-medium block ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  GPA tích lũy
                </span>
                <div className="flex items-baseline space-x-1 mt-1">
                  <span className="text-[32px] font-bold text-[#F36A21] leading-none tracking-tight">
                    {gpa.toFixed(2)}
                  </span>
                  <span
                    className={`text-[14px] font-normal ${
                      isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                    }`}
                  >
                    / 10.0 (Hệ 10)
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span
                  className={`text-[13px] font-medium block ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  Tín chỉ tích lũy
                </span>
                <div className="flex items-baseline justify-end space-x-1 mt-1">
                  <span
                    className={`text-[18px] font-bold leading-none ${
                      isDarkMode ? 'text-white' : 'text-[#17191C]'
                    }`}
                  >
                    {earnedCredits}
                  </span>
                  <span
                    className={`text-[15px] font-normal ${
                      isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                    }`}
                  >
                    / {totalCredits} TC
                  </span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center space-x-3">
              <div
                className={`flex-1 h-2 rounded-full overflow-hidden ${
                  isDarkMode ? 'bg-[#2A2D35]' : 'bg-[#F2F4F7]'
                }`}
              >
                <div
                  className="h-full bg-[#F36A21] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span
                className={`text-[13px] font-semibold shrink-0 ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                {progressPercent}%
              </span>
            </div>
          </div>

          {/* 4 Interactive Menu Rows */}
          <div className="space-y-3">
            {/* Row 1: Bảng điểm */}
            <div
              onClick={() => setSection('grades')}
              className={`p-4 rounded-2xl border transition-colors flex items-center justify-between cursor-pointer active:scale-[0.99] shadow-sm ${
                isDarkMode
                  ? 'bg-[#1E2025] border-[#2A2D35]'
                  : 'bg-white border-[#EAECF0]'
              }`}
            >
              <div className="flex items-center space-x-3.5">
                <svg
                  className="w-5 h-5 shrink-0 text-[#F36A21]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
                <div>
                  <span
                    className={`text-[15px] font-bold block ${
                      isDarkMode ? 'text-white' : 'text-[#17191C]'
                    }`}
                  >
                    Bảng điểm học kỳ
                  </span>
                  <span
                    className={`text-[12px] ${
                      isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                    }`}
                  >
                    {grades.length > 0 ? `${grades.length} môn học đã có điểm` : 'Xem chi tiết điểm thành phần'}
                  </span>
                </div>
              </div>
              <ChevronRight
                className={`w-5 h-5 shrink-0 ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#A0A5B1]'
                }`}
              />
            </div>

            {/* Row 2: Chuyên cần */}
            <div
              onClick={() => setSection('attendance')}
              className={`p-4 rounded-2xl border transition-colors flex items-center justify-between cursor-pointer active:scale-[0.99] shadow-sm ${
                isDarkMode
                  ? 'bg-[#1E2025] border-[#2A2D35]'
                  : 'bg-white border-[#EAECF0]'
              }`}
            >
              <div className="flex items-center space-x-3.5">
                <svg
                  className="w-5 h-5 shrink-0 text-[#F36A21]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <rect x="8" y="2" width="8" height="4" rx="1" />
                  <path d="m9 14 2 2 4-4" />
                </svg>
                <div>
                  <span
                    className={`text-[15px] font-bold block ${
                      isDarkMode ? 'text-white' : 'text-[#17191C]'
                    }`}
                  >
                    Điểm danh & Chuyên cần
                  </span>
                  <span
                    className={`text-[12px] ${
                      isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                    }`}
                  >
                    {attendance.length > 0 ? `${attendance.length} môn học kỳ này` : 'Kiểm tra tỷ lệ vắng'}
                  </span>
                </div>
              </div>
              <ChevronRight
                className={`w-5 h-5 shrink-0 ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#A0A5B1]'
                }`}
              />
            </div>

            {/* Row 3: Tiến độ học tập */}
            <div
              onClick={() => setSection('progress')}
              className={`p-4 rounded-2xl border transition-colors flex items-center justify-between cursor-pointer active:scale-[0.99] shadow-sm ${
                isDarkMode
                  ? 'bg-[#1E2025] border-[#2A2D35]'
                  : 'bg-white border-[#EAECF0]'
              }`}
            >
              <div className="flex items-center space-x-3.5">
                <svg
                  className="w-5 h-5 shrink-0 text-[#F36A21]"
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
                <div>
                  <span
                    className={`text-[15px] font-bold block ${
                      isDarkMode ? 'text-white' : 'text-[#17191C]'
                    }`}
                  >
                    Tiến độ khung chương trình
                  </span>
                  <span
                    className={`text-[12px] ${
                      isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                    }`}
                  >
                    Đã hoàn thành {earnedCredits}/{totalCredits} tín chỉ
                  </span>
                </div>
              </div>
              <ChevronRight
                className={`w-5 h-5 shrink-0 ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#A0A5B1]'
                }`}
              />
            </div>
          </div>
        </>
      )}

      {/* SECTION: BẢNG ĐIỂM */}
      {section === 'grades' && (
        <div className="space-y-3">
          {grades.length > 0 ? (
            grades.map((g, idx) => (
              <div
                key={g.subjectCode || idx}
                className={`p-4 rounded-2xl border transition-colors shadow-sm ${
                  isDarkMode
                    ? 'bg-[#1E2025] border-[#2A2D35]'
                    : 'bg-white border-[#EAECF0]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[12px] font-bold text-[#F36A21]">
                      {g.subjectCode} · {g.credits} tín chỉ
                    </span>
                    <h3
                      className={`text-[16px] font-bold mt-0.5 ${
                        isDarkMode ? 'text-white' : 'text-[#17191C]'
                      }`}
                    >
                      {g.subjectName}
                    </h3>
                  </div>

                  {/* Status Badge */}
                  <div className="text-right">
                    {g.averageScore !== null && (
                      <span className="text-[18px] font-bold text-[#F36A21] block">
                        {g.averageScore.toFixed(1)}
                      </span>
                    )}
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full inline-block mt-0.5 ${
                        g.status === 'passed'
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : g.status === 'not_passed'
                          ? 'bg-rose-500/15 text-rose-500'
                          : 'bg-amber-500/15 text-amber-500'
                      }`}
                    >
                      {g.status === 'passed'
                        ? 'Đạt (Passed)'
                        : g.status === 'not_passed'
                        ? 'Chưa đạt'
                        : 'Đang học'}
                    </span>
                  </div>
                </div>

                {/* Component marks if available */}
                {g.components && g.components.length > 0 && (
                  <div
                    className={`mt-3 pt-3 border-t text-[12px] space-y-1.5 ${
                      isDarkMode ? 'border-[#2A2D35]' : 'border-[#F2F4F7]'
                    }`}
                  >
                    {g.components.map((c, cIdx) => (
                      <div key={cIdx} className="flex justify-between items-center">
                        <span
                          className={
                            isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                          }
                        >
                          {c.name} ({c.weight}%)
                        </span>
                        <span
                          className={`font-bold ${
                            isDarkMode ? 'text-white' : 'text-[#17191C]'
                          }`}
                        >
                          {c.score !== null ? c.score : '—'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className={`p-8 rounded-2xl border text-center space-y-2 ${
                isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
              }`}
            >
              <GraduationCap className="w-8 h-8 text-[#F36A21] mx-auto opacity-70" />
              <p
                className={`text-[15px] font-bold ${
                  isDarkMode ? 'text-white' : 'text-[#17191C]'
                }`}
              >
                Chưa có dữ liệu bảng điểm
              </p>
              <p
                className={`text-[12px] ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                Vào tab Hôm nay bấm Đồng bộ FAP để tải điểm từ cổng trường.
              </p>
            </div>
          )}
        </div>
      )}

      {/* SECTION: CHUYÊN CẦN */}
      {section === 'attendance' && (
        <div className="space-y-3">
          {attendance.length > 0 ? (
            attendance.map((att, idx) => {
              const absentPct = att.absentPercentage || 0;
              const isDanger = absentPct >= 15;
              const isWarning = absentPct >= 10 && absentPct < 15;

              return (
                <div
                  key={att.subjectCode || idx}
                  className={`p-4 rounded-2xl border transition-colors shadow-sm ${
                    isDarkMode
                      ? 'bg-[#1E2025] border-[#2A2D35]'
                      : 'bg-white border-[#EAECF0]'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-[12px] font-bold text-[#F36A21]">
                        {att.subjectCode} · {att.className}
                      </span>
                      <h3
                        className={`text-[16px] font-bold mt-0.5 ${
                          isDarkMode ? 'text-white' : 'text-[#17191C]'
                        }`}
                      >
                        {att.subjectName}
                      </h3>
                    </div>

                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        isDanger
                          ? 'bg-rose-500/15 text-rose-500'
                          : isWarning
                          ? 'bg-amber-500/15 text-amber-500'
                          : 'bg-emerald-500/15 text-emerald-500'
                      }`}
                    >
                      {isDanger ? 'Báo động' : isWarning ? 'Cảnh báo' : 'An toàn'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[13px] mb-2">
                    <span
                      className={
                        isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                      }
                    >
                      Số buổi vắng:{' '}
                      <strong
                        className={
                          isDanger
                            ? 'text-rose-500 font-bold'
                            : isWarning
                            ? 'text-amber-500 font-bold'
                            : isDarkMode
                            ? 'text-white'
                            : 'text-[#17191C]'
                        }
                      >
                        {att.absentSlots} / {att.totalSlots}
                      </strong>
                    </span>
                    <span
                      className={`font-bold ${
                        isDanger
                          ? 'text-rose-500'
                          : isWarning
                          ? 'text-amber-500'
                          : 'text-emerald-500'
                      }`}
                    >
                      {absentPct.toFixed(1)}% (Tối đa 20%)
                    </span>
                  </div>

                  {/* Visual Attendance Bar */}
                  <div
                    className={`h-2 rounded-full overflow-hidden ${
                      isDarkMode ? 'bg-[#2A2D35]' : 'bg-[#F2F4F7]'
                    }`}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isDanger
                          ? 'bg-rose-500'
                          : isWarning
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.min(100, (absentPct / 20) * 100)}%` }}
                    />
                  </div>
                </div>
              );
            })
          ) : (
            <div
              className={`p-8 rounded-2xl border text-center space-y-2 ${
                isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
              }`}
            >
              <ShieldCheck className="w-8 h-8 text-[#F36A21] mx-auto opacity-70" />
              <p
                className={`text-[15px] font-bold ${
                  isDarkMode ? 'text-white' : 'text-[#17191C]'
                }`}
              >
                Chưa có dữ liệu chuyên cần
              </p>
              <p
                className={`text-[12px] ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                Bấm Đồng bộ để tải lịch sử điểm danh của từng môn học.
              </p>
            </div>
          )}
        </div>
      )}

      {/* SECTION: TIẾN ĐỘ */}
      {section === 'progress' && (
        <div
          className={`p-5 rounded-2xl border space-y-4 ${
            isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
          }`}
        >
          <div>
            <span
              className={`text-[12px] font-medium block ${
                isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
              }`}
            >
              Chuyên ngành đào tạo
            </span>
            <h3
              className={`text-[17px] font-bold mt-0.5 ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            >
              {student?.major || 'Chưa có thông tin'}
            </h3>
            <p
              className={`text-[13px] mt-0.5 ${
                isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
              }`}
            >
              Khung chương trình: {student?.curriculum || 'Chưa cập nhật'}
            </p>
          </div>

          <div
            className={`pt-3 border-t grid grid-cols-2 gap-4 ${
              isDarkMode ? 'border-[#2A2D35]' : 'border-[#F2F4F7]'
            }`}
          >
            <div>
              <span
                className={`text-[12px] block ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                Tín chỉ hoàn thành
              </span>
              <span className="text-[20px] font-bold text-[#F36A21]">
                {earnedCredits} / {totalCredits}
              </span>
            </div>
            <div>
              <span
                className={`text-[12px] block ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                Xếp loại học lực
              </span>
              <span
                className={`text-[18px] font-bold ${
                  gpa >= 8.0
                    ? 'text-emerald-500'
                    : gpa >= 7.0
                    ? 'text-blue-500'
                    : 'text-amber-500'
                }`}
              >
                {gpa >= 8.0 ? 'Giỏi' : gpa >= 7.0 ? 'Khá' : 'Trung bình'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
