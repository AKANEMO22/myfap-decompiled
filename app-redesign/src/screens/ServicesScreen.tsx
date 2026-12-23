import React, { useState } from 'react';
import { useTheme } from '../theme/ThemeContext';
import { useFapData } from '../context/FapDataContext';
import { ChevronRight, ArrowLeft, CreditCard, FileText, MessageSquare, Bell, Grid, CheckCircle2, Phone, Mail } from 'lucide-react';

type ServiceSection = 'overview' | 'tuition' | 'documents' | 'support' | 'news';

export const ServicesScreen: React.FC = () => {
  const { isDarkMode } = useTheme();
  const { student } = useFapData();

  const [section, setSection] = useState<ServiceSection>('overview');

  return (
    <div className="flex-1 px-5 pt-4 pb-6 overflow-y-auto">
      {/* Title / Back Header */}
      <div className="mb-6 flex items-center justify-between">
        {section === 'overview' ? (
          <div>
            <h1
              className={`text-[26px] font-bold tracking-tight leading-tight ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            >
              Dịch vụ
            </h1>
            <p
              className={`text-[12px] mt-0.5 ${
                isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
              }`}
            >
              Cổng dịch vụ một cửa FPT University
            </p>
          </div>
        ) : (
          <button
            onClick={() => setSection('overview')}
            className="flex items-center space-x-2 text-[#F36A21] font-bold text-[15px] active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>
              {section === 'tuition'
                ? 'Học phí & thanh toán'
                : section === 'documents'
                ? 'Đơn từ & thủ tục'
                : section === 'support'
                ? 'Liên hệ & hỗ trợ'
                : 'Thông báo & tin tức'}
            </span>
          </button>
        )}
      </div>

      {section === 'overview' && (
        <div className="space-y-3">
          {/* Row 1: Học phí & thanh toán */}
          <div
            onClick={() => setSection('tuition')}
            className={`p-4 rounded-2xl border transition-colors flex items-center justify-between cursor-pointer active:scale-[0.99] shadow-sm ${
              isDarkMode
                ? 'bg-[#1E2025] border-[#2A2D35]'
                : 'bg-white border-[#EAECF0]'
            }`}
          >
            <div className="flex items-center space-x-3.5">
              <CreditCard className="w-5 h-5 shrink-0 text-[#F36A21]" />
              <div>
                <span
                  className={`text-[15px] font-bold block ${
                    isDarkMode ? 'text-white' : 'text-[#17191C]'
                  }`}
                >
                  Học phí & thanh toán
                </span>
                <span
                  className={`text-[12px] ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  Số dư ví FAP: {student?.balance ? `${student.balance.toLocaleString('vi-VN')} VNĐ` : '0 VNĐ'}
                </span>
              </div>
            </div>
            <ChevronRight
              className={`w-5 h-5 shrink-0 ${
                isDarkMode ? 'text-[#8E95A2]' : 'text-[#A0A5B1]'
              }`}
            />
          </div>

          {/* Row 2: Đơn từ & thủ tục */}
          <div
            onClick={() => setSection('documents')}
            className={`p-4 rounded-2xl border transition-colors flex items-center justify-between cursor-pointer active:scale-[0.99] shadow-sm ${
              isDarkMode
                ? 'bg-[#1E2025] border-[#2A2D35]'
                : 'bg-white border-[#EAECF0]'
            }`}
          >
            <div className="flex items-center space-x-3.5">
              <FileText className="w-5 h-5 shrink-0 text-[#F36A21]" />
              <div>
                <span
                  className={`text-[15px] font-bold block ${
                    isDarkMode ? 'text-white' : 'text-[#17191C]'
                  }`}
                >
                  Đơn từ & thủ tục điện tử
                </span>
                <span
                  className={`text-[12px] ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  Xin nghỉ phép, phúc khảo, xin cấp giấy tờ
                </span>
              </div>
            </div>
            <ChevronRight
              className={`w-5 h-5 shrink-0 ${
                isDarkMode ? 'text-[#8E95A2]' : 'text-[#A0A5B1]'
              }`}
            />
          </div>

          {/* Row 3: Tin nhắn & hỗ trợ */}
          <div
            onClick={() => setSection('support')}
            className={`p-4 rounded-2xl border transition-colors flex items-center justify-between cursor-pointer active:scale-[0.99] shadow-sm ${
              isDarkMode
                ? 'bg-[#1E2025] border-[#2A2D35]'
                : 'bg-white border-[#EAECF0]'
            }`}
          >
            <div className="flex items-center space-x-3.5">
              <MessageSquare className="w-5 h-5 shrink-0 text-[#F36A21]" />
              <div>
                <span
                  className={`text-[15px] font-bold block ${
                    isDarkMode ? 'text-white' : 'text-[#17191C]'
                  }`}
                >
                  Liên hệ & hỗ trợ sinh viên
                </span>
                <span
                  className={`text-[12px] ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  Phòng CTSV, Khảo thí, Đào tạo
                </span>
              </div>
            </div>
            <ChevronRight
              className={`w-5 h-5 shrink-0 ${
                isDarkMode ? 'text-[#8E95A2]' : 'text-[#A0A5B1]'
              }`}
            />
          </div>

          {/* Row 4: Thông báo & tin tức */}
          <div
            onClick={() => setSection('news')}
            className={`p-4 rounded-2xl border transition-colors flex items-center justify-between cursor-pointer active:scale-[0.99] shadow-sm ${
              isDarkMode
                ? 'bg-[#1E2025] border-[#2A2D35]'
                : 'bg-white border-[#EAECF0]'
            }`}
          >
            <div className="flex items-center space-x-3.5">
              <Bell className="w-5 h-5 shrink-0 text-[#F36A21]" />
              <div>
                <span
                  className={`text-[15px] font-bold block ${
                    isDarkMode ? 'text-white' : 'text-[#17191C]'
                  }`}
                >
                  Thông báo & tin tức đào tạo
                </span>
                <span
                  className={`text-[12px] ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  Thông báo khảo thí, đăng ký môn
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
      )}

      {/* DETAIL: TUITION */}
      {section === 'tuition' && (
        <div className="space-y-4">
          <div
            className={`p-5 rounded-2xl border ${
              isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
            }`}
          >
            <span
              className={`text-[12px] font-medium block ${
                isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
              }`}
            >
              Số dư ví tài khoản FAP
            </span>
            <span className="text-[28px] font-bold text-[#F36A21] mt-1 block">
              {student?.balance ? `${student.balance.toLocaleString('vi-VN')} VNĐ` : '0 VNĐ'}
            </span>
            <div className="mt-3 flex items-center space-x-2 text-emerald-500 text-[12px] font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>{student ? `Học phí kỳ ${student.currentTerm || ''}: Đã cập nhật` : 'Vui lòng đăng nhập FAP để kiểm tra học phí'}</span>
            </div>
          </div>

          <div
            className={`p-4 rounded-2xl border text-[13px] space-y-2 ${
              isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
            }`}
          >
            <h4 className="font-bold text-[#F36A21]">Thông tin chuyển khoản học phí trường:</h4>
            <p className={isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'}>
              Ngân hàng: <strong>TPBank (Tiên Phong Bank)</strong>
            </p>
            <p className={isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'}>
              Số tài khoản: <strong>00000 6969 001</strong>
            </p>
            <p className={isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'}>
              Cú pháp: <code className="text-[#F36A21] font-bold">{student?.rollNumber ? `${student.rollNumber} HP` : 'MSSV HP'}</code>
            </p>
          </div>
        </div>
      )}

      {/* DETAIL: DOCUMENTS */}
      {section === 'documents' && (
        <div className="space-y-3">
          {[
            { title: 'Đơn xin cấp Bảng điểm chính thức', fee: '50.000 VNĐ', days: '2 ngày làm việc' },
            { title: 'Đơn xin xác nhận sinh viên FPTU', fee: 'Miễn phí', days: '1 ngày làm việc' },
            { title: 'Đơn xin phúc khảo bài thi (Review Mark)', fee: '100.000 VNĐ / môn', days: '5 ngày' },
            { title: 'Đơn xin bảo lưu học phần / kỳ học', fee: 'Miễn phí', days: '3 ngày' },
            { title: 'Đơn xin chuyển ngành / đổi cơ sở đào tạo', fee: 'Miễn phí', days: 'Theo đợt' },
          ].map((doc, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border flex items-center justify-between ${
                isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
              }`}
            >
              <div>
                <h4
                  className={`text-[14px] font-bold ${
                    isDarkMode ? 'text-white' : 'text-[#17191C]'
                  }`}
                >
                  {doc.title}
                </h4>
                <p
                  className={`text-[12px] mt-0.5 ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  Lệ phí: {doc.fee} · Thời gian xử lý: {doc.days}
                </p>
              </div>
              <button className="px-3 py-1.5 rounded-xl bg-[#F36A21] text-white text-[12px] font-bold active:scale-95 transition-transform">
                Tạo đơn
              </button>
            </div>
          ))}
        </div>
      )}

      {/* DETAIL: SUPPORT */}
      {section === 'support' && (
        <div className="space-y-3">
          <div
            className={`p-4 rounded-2xl border space-y-3 ${
              isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
            }`}
          >
            <h4 className="font-bold text-[15px] text-[#F36A21]">Phòng Dịch Vụ Sinh Viên (CTSV)</h4>
            <div className="flex items-center space-x-2 text-[13px]">
              <Phone className="w-4 h-4 text-emerald-500" />
              <span>Hotline: (024) 7300 1866</span>
            </div>
            <div className="flex items-center space-x-2 text-[13px]">
              <Mail className="w-4 h-4 text-blue-500" />
              <span>Email: ctsv.hl@fpt.edu.vn</span>
            </div>
          </div>

          <div
            className={`p-4 rounded-2xl border space-y-3 ${
              isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
            }`}
          >
            <h4 className="font-bold text-[15px] text-[#F36A21]">Phòng Khảo Thí & Đào Tạo</h4>
            <div className="flex items-center space-x-2 text-[13px]">
              <Phone className="w-4 h-4 text-emerald-500" />
              <span>Hotline: (024) 7300 5588</span>
            </div>
            <div className="flex items-center space-x-2 text-[13px]">
              <Mail className="w-4 h-4 text-blue-500" />
              <span>Email: academic.hl@fpt.edu.vn</span>
            </div>
          </div>
        </div>
      )}

      {/* DETAIL: NEWS */}
      {section === 'news' && (
        <div className="space-y-3">
          {[
            {
              title: 'Lịch thi Final Exam (FE) học kỳ Spring 2025 chính thức',
              date: '15/11/2026',
              dept: 'Khảo thí',
            },
            {
              title: 'Mở cổng đăng ký môn học và nguyện vọng lớp kỳ Summer 2026',
              date: '12/11/2026',
              dept: 'Đào tạo',
            },
            {
              title: 'Thông báo về việc gia hạn nộp học phí và lệ phí kỳ tiếp theo',
              date: '08/11/2026',
              dept: 'Kế toán',
            },
          ].map((n, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border ${
                isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-white border-[#EAECF0]'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#F36A21]/15 text-[#F36A21]">
                  {n.dept}
                </span>
                <span
                  className={`text-[12px] ${
                    isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                  }`}
                >
                  {n.date}
                </span>
              </div>
              <h4
                className={`text-[14px] font-bold ${
                  isDarkMode ? 'text-white' : 'text-[#17191C]'
                }`}
              >
                {n.title}
              </h4>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
