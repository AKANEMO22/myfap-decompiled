import React, { useState } from 'react';
import { useTheme } from '../theme/ThemeContext';
import { useFapData } from '../context/FapDataContext';
import { ChevronRight, LogOut, RefreshCw, User, Shield, Moon, Info, Building2, Calendar, Check } from 'lucide-react';
import { CampusCode } from '../types/fap';

export const ProfileScreen: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { student, isLoggedIn, logout, openLoginModal, syncNow, isSyncing, selectCampus } = useFapData();

  const [showStudentDetailModal, setShowStudentDetailModal] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleLogout = () => {
    logout();
    showToast('Đã đăng xuất tài khoản FAP thành công!');
  };

  const campuses: { code: CampusCode; name: string }[] = [
    { code: 'FU-HL', name: 'Hà Nội (Hòa Lạc)' },
    { code: 'FU-HCM', name: 'TP. Hồ Chí Minh' },
    { code: 'FU-DN', name: 'Đà Nẵng' },
    { code: 'FU-CT', name: 'Cần Thơ' },
    { code: 'FU-QN', name: 'Quy Nhơn' },
  ];

  return (
    <div className="flex-1 px-5 pt-4 pb-6 overflow-y-auto">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-5 left-5 right-5 z-50 p-3.5 rounded-2xl bg-emerald-600 text-white text-[13px] font-bold text-center shadow-xl animate-fade-in">
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1
          className={`text-[26px] font-bold tracking-tight leading-tight ${
            isDarkMode ? 'text-white' : 'text-[#17191C]'
          }`}
        >
          Cá nhân
        </h1>
        <button
          onClick={openLoginModal}
          className="p-1 -mr-1 text-primary cursor-pointer active:scale-95 transition-transform"
        >
          <RefreshCw className={`w-5 h-5 text-[#F36A21] ${isSyncing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* User Info Header */}
      <div className="flex items-center space-x-4 mb-5">
        <div
          onClick={isLoggedIn ? () => setShowStudentDetailModal(true) : openLoginModal}
          className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 cursor-pointer border transition-transform active:scale-95 ${
            isDarkMode ? 'bg-[#1E2025] border-[#2A2D35]' : 'bg-[#E5E7EB] border-[#EAECF0]'
          }`}
        >
          {student?.avatarUrl ? (
            <img
              src={student.avatarUrl}
              alt={student.fullName}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <User className="w-8 h-8 text-[#F36A21]" />
          )}
        </div>
        <div className="flex-1">
          <h2
            className={`text-[18px] font-bold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-[#17191C]'
            }`}
          >
            {isLoggedIn ? student?.fullName : 'Chưa đăng nhập'}
          </h2>
          <p
            className={`text-[14px] mt-0.5 ${
              isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
            }`}
          >
            {isLoggedIn ? student?.rollNumber : 'Chạm để kết nối cổng FAP'}
          </p>
          <p
            className={`text-[13px] mt-0.5 ${
              isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
            }`}
          >
            {isLoggedIn ? student?.major : 'Đại học FPT'}
          </p>
        </div>
      </div>

      {/* Two-Column Info Card */}
      <div
        className={`p-4 rounded-2xl border mb-5 flex transition-colors shadow-sm ${
          isDarkMode
            ? 'bg-[#1E2025] border-[#2A2D35]'
            : 'bg-white border-[#EAECF0]'
        }`}
      >
        <div className="flex-1 pl-1">
          <span
            className={`text-[12px] font-medium block ${
              isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
            }`}
          >
            Học kỳ
          </span>
          <p
            className={`text-[15px] font-bold mt-1 ${
              isDarkMode ? 'text-white' : 'text-[#17191C]'
            }`}
          >
            {student?.currentTerm || 'Chưa cập nhật'}
          </p>
        </div>

        <div
          className={`w-[1px] my-0.5 mx-4 ${
            isDarkMode ? 'bg-[#2A2D35]' : 'bg-[#EAECF0]'
          }`}
        />

        <div
          onClick={openLoginModal}
          className="flex-1 cursor-pointer active:opacity-80"
        >
          <span
            className={`text-[12px] font-medium block ${
              isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
            }`}
          >
            Cơ sở đào tạo
          </span>
          <p
            className={`text-[15px] font-bold mt-1 text-[#F36A21] flex items-center justify-between`}
          >
            <span>{student?.campus || 'Chọn cơ sở'}</span>
            <ChevronRight className="w-4 h-4 ml-1 opacity-70" />
          </p>
        </div>
      </div>

      {/* Unified Menu List Card with dividers */}
      <div
        className={`rounded-2xl border transition-colors shadow-sm divide-y overflow-hidden mb-5 ${
          isDarkMode
            ? 'bg-[#1E2025] border-[#2A2D35] divide-[#2A2D35]'
            : 'bg-white border-[#EAECF0] divide-[#F0F2F5]'
        }`}
      >
        {/* Row 1: Hồ sơ sinh viên */}
        <div
          onClick={() => {
            if (isLoggedIn) {
              setShowStudentDetailModal(true);
            } else {
              openLoginModal();
            }
          }}
          className="p-4 flex items-center justify-between cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5 active:bg-black/10"
        >
          <div className="flex items-center space-x-3.5">
            <User
              className={`w-5 h-5 shrink-0 ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            />
            <span
              className={`text-[15px] font-bold ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            >
              Hồ sơ sinh viên
            </span>
          </div>
          <ChevronRight
            className={`w-5 h-5 shrink-0 ${
              isDarkMode ? 'text-[#8E95A2]' : 'text-[#A0A5B1]'
            }`}
          />
        </div>

        {/* Row 2: Đồng bộ cổng FAP */}
        <div
          onClick={openLoginModal}
          className="p-4 flex items-center justify-between cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5 active:bg-black/10"
        >
          <div className="flex items-center space-x-3.5">
            <RefreshCw
              className={`w-5 h-5 shrink-0 text-[#F36A21] ${isSyncing ? 'animate-spin' : ''}`}
            />
            <div>
              <span
                className={`text-[15px] font-bold block ${
                  isDarkMode ? 'text-white' : 'text-[#17191C]'
                }`}
              >
                Đồng bộ tài khoản FAP
              </span>
              <span
                className={`text-[12px] ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                {isLoggedIn ? 'Kết nối lại hoặc đổi tài khoản' : 'Đăng nhập để kéo lịch học thật'}
              </span>
            </div>
          </div>
          <ChevronRight
            className={`w-5 h-5 shrink-0 ${
              isDarkMode ? 'text-[#8E95A2]' : 'text-[#A0A5B1]'
            }`}
          />
        </div>

        {/* Row 3: Giao diện tối Toggle */}
        <div
          onClick={toggleDarkMode}
          className="p-4 flex items-center justify-between cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5"
        >
          <div className="flex items-center space-x-3.5">
            <Moon
              className={`w-5 h-5 shrink-0 ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            />
            <span
              className={`text-[15px] font-bold ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            >
              Giao diện tối
            </span>
          </div>
          <div
            className={`w-12 h-7 rounded-full p-0.5 transition-colors duration-200 ease-in-out ${
              isDarkMode ? 'bg-[#F36A21]' : 'bg-[#D0D5DD]'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full bg-white shadow-sm transform transition-transform duration-200 ease-in-out ${
                isDarkMode ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </div>
        </div>

        {/* Row 4: Trợ giúp & phiên bản */}
        <div
          onClick={() => showToast('Phiên bản myFAP v2.0.7 (Chính thức - Rebuilt)')}
          className="p-4 flex items-center justify-between cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5"
        >
          <div className="flex items-center space-x-3.5">
            <Info
              className={`w-5 h-5 shrink-0 ${
                isDarkMode ? 'text-white' : 'text-[#17191C]'
              }`}
            />
            <div>
              <span
                className={`text-[15px] font-bold block ${
                  isDarkMode ? 'text-white' : 'text-[#17191C]'
                }`}
              >
                Trợ giúp & phiên bản
              </span>
              <span
                className={`text-[12px] ${
                  isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'
                }`}
              >
                myFAP v2.0.7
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

      {/* Đăng xuất Row */}
      <div
        onClick={handleLogout}
        className={`p-4 rounded-2xl border transition-colors flex items-center cursor-pointer shadow-sm active:scale-[0.98] ${
          isDarkMode
            ? 'bg-[#1E2025] border-[#2A2D35]'
            : 'bg-white border-[#EAECF0]'
        }`}
      >
        <LogOut className="w-5 h-5 text-[#F36A21] shrink-0" />
        <span className="text-[15px] font-bold text-[#F36A21] ml-3.5">
          {isLoggedIn ? 'Đăng xuất tài khoản' : 'Xóa toàn bộ bộ nhớ tạm'}
        </span>
      </div>

      {/* Student Detail Modal */}
      {showStudentDetailModal && student && (
        <div
          onClick={() => setShowStudentDetailModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-[360px] rounded-3xl border p-5 space-y-4 shadow-2xl ${
              isDarkMode
                ? 'bg-[#1E2025] border-[#2A2D35] text-white'
                : 'bg-white border-[#EAECF0] text-[#17191C]'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-3 border-[#EAECF0] dark:border-[#2A2D35]">
              <h3 className="text-[17px] font-bold">Thẻ sinh viên điện tử</h3>
              <button
                onClick={() => setShowStudentDetailModal(false)}
                className="text-[#F36A21] font-bold text-[14px]"
              >
                Đóng
              </button>
            </div>

            <div className="space-y-2.5 text-[13px]">
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'}>Họ và tên:</span>
                <span className="font-bold">{student.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'}>Mã số SV (Roll):</span>
                <span className="font-bold text-[#F36A21]">{student.rollNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'}>Tên tài khoản (Member):</span>
                <span className="font-bold">{student.memberCode}</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'}>Email trường:</span>
                <span className="font-semibold">{student.email}</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'}>Ngành học:</span>
                <span className="font-semibold">{student.major}</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'}>Khóa đào tạo:</span>
                <span className="font-semibold">{student.curriculum}</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-[#8E95A2]' : 'text-[#5E646F]'}>Số dư ví FAP:</span>
                <span className="font-bold text-emerald-500">
                  {student.balance ? `${student.balance.toLocaleString('vi-VN')} VNĐ` : '0 VNĐ'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
