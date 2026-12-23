import React, { useState } from 'react';
import { useTheme } from '../theme/ThemeContext';
import { useFapData } from '../context/FapDataContext';
import { CampusCode } from '../types/fap';
import { 
  X, 
  GraduationCap, 
  AlertCircle, 
  CheckCircle2, 
  Loader2, 
  ChevronDown, 
  Check
} from 'lucide-react';

// Official Campuses matching original myFAP
const CAMPUS_OPTIONS: { code: CampusCode | 'select'; name: string; city: string; fapUrl: string }[] = [
  { code: 'FU-HL', name: 'FU - Hòa Lạc', city: 'Hà Nội', fapUrl: 'https://fap.fpt.edu.vn' },
  { code: 'FU-HCM', name: 'FU - Hồ Chí Minh', city: 'TP. Hồ Chí Minh', fapUrl: 'https://fap.fpt.edu.vn' },
  { code: 'FU-DN', name: 'FU - Đà Nẵng', city: 'Đà Nẵng', fapUrl: 'https://fap.fpt.edu.vn' },
  { code: 'FU-CT', name: 'FU - Cần Thơ', city: 'Cần Thơ', fapUrl: 'https://fap.fpt.edu.vn' },
  { code: 'FU-QN', name: 'FU - Quy Nhơn', city: 'Quy Nhơn', fapUrl: 'https://fap.fpt.edu.vn' },
];

export const LoginScreen: React.FC = () => {
  const { isDarkMode } = useTheme();
  const { student, selectCampus } = useFapData();

  // State matching original myFAP
  const [selectedCampus, setSelectedCampus] = useState<CampusCode | 'select'>(() => {
    return student?.campus || 'select';
  });
  const [isCampusPickerOpen, setIsCampusPickerOpen] = useState<boolean>(false);

  // Status and feedback
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingText, setLoadingText] = useState<string>('Đang đăng nhập...');
  const [alertError, setAlertError] = useState<string | null>(null);
  const [successInfo] = useState<string | null>(null);

  const checkSelectedCampus = (): boolean => {
    if (selectedCampus === 'select') {
      setAlertError('You must choose a campus to login');
      return false;
    }
    setAlertError(null);
    return true;
  };

  const handleSelectCampus = (code: CampusCode) => {
    setSelectedCampus(code);
    selectCampus(code);
    setAlertError(null);
    setIsCampusPickerOpen(false);
  };

  const getCampusDisplayName = () => {
    if (selectedCampus === 'select') return 'Select your campus';
    const found = CAMPUS_OPTIONS.find((c) => c.code === selectedCampus);
    return found ? `${found.name} (${found.city})` : selectedCampus;
  };

  // 1. Sign in with Google: Bấm là ra thẳng màn hình đăng nhập Google qua cổng FAP
  const handleGoogleSignInClick = () => {
    if (!checkSelectedCampus()) return;
    setLoading(true);
    setLoadingText('Đang mở màn hình đăng nhập Google FPT...');
    setAlertError(null);
    window.location.href = 'https://fap.fpt.edu.vn/Default.aspx';
  };

  // 2. Sign in with FEID: Bấm là ra thẳng màn hình FEID
  const handleFeIdSignInClick = () => {
    if (!checkSelectedCampus()) return;
    setLoading(true);
    setLoadingText('Đang mở cổng xác thực FEID...');
    setAlertError(null);
    window.location.href = 'https://feid.fpt.edu.vn';
  };

  return (
    <div
      className={`min-h-screen w-full flex items-center justify-center p-0 sm:p-4 transition-colors duration-200 ${
        isDarkMode ? 'bg-[#121316] sm:bg-[#0B0C0E]' : 'bg-[#0f1e37] sm:bg-[#091426]'
      }`}
    >
      {/* Mobile Frame Container */}
      <div
        className={`w-full max-w-[390px] sm:max-w-[412px] h-[100dvh] sm:h-[844px] flex flex-col justify-between border-0 sm:border sm:rounded-[40px] overflow-hidden sm:shadow-2xl relative ${
          isDarkMode
            ? 'bg-[#121316] text-[#F3F4F6] border-[#2A2D35]'
            : 'bg-gradient-to-b from-[#0f1e37] via-[#1a2e4a] to-[#0f1e37] text-white border-transparent'
        }`}
      >
        {/* Brand Header */}
        <div className="flex-1 flex flex-col items-center justify-center pt-8 pb-4 px-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#F36A21] to-[#FF8533] flex items-center justify-center text-white shadow-xl shadow-orange-500/25">
            <GraduationCap className="w-9 h-9" />
          </div>
          <h1 className="text-white text-[26px] font-bold mt-4 tracking-[0.3px]">
            FPT University
          </h1>
          <p className="text-[rgba(255,255,255,0.7)] text-[13px] mt-1 font-normal tracking-[0.3px]">
            Academic Portal
          </p>
        </div>

        {/* Main Sign In Card - Authentic myFAP Layout */}
        <div
          className={`w-full rounded-t-[32px] px-6 pt-7 pb-8 shadow-2xl transition-colors ${
            isDarkMode ? 'bg-[#17191C] text-white border-t border-[#2A2D35]' : 'bg-white text-[#1a2e4a]'
          }`}
        >
          {/* Top Header of Card */}
          <div className="mb-4">
            <h2
              className={`text-[22px] font-bold ${
                isDarkMode ? 'text-white' : 'text-[#1a2e4a]'
              }`}
            >
              Sign In
            </h2>
            <p className="text-[13px] text-[#9ca3af] mt-0.5 font-normal">
              Choose your campus and login method
            </p>
          </div>

          {/* Error Alert Banner */}
          {alertError && (
            <div className="mb-4 p-3 rounded-xl bg-[#fff1f2] border border-[#fecdd3] text-[#be123c] text-xs flex items-center gap-2 animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0 text-[#be123c]" />
              <span className="font-semibold">{alertError}</span>
            </div>
          )}

          {/* Success Alert Banner */}
          {successInfo && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span className="font-semibold">{successInfo}</span>
            </div>
          )}

          {/* Field: CAMPUS - Custom Picker Button */}
          <div className="mb-5">
            <label className="block text-[12px] font-bold text-[#6b7280] mb-1.5 uppercase tracking-[0.4px]">
              CAMPUS
            </label>
            <button
              type="button"
              onClick={() => setIsCampusPickerOpen(true)}
              className={`w-full h-[50px] px-3.5 border-[1.5px] rounded-xl flex items-center justify-between transition-colors cursor-pointer text-left ${
                isDarkMode
                  ? 'border-[#2A2D35] bg-[#1E2025] hover:border-slate-600'
                  : 'border-[#e5e7eb] bg-[#f9fafb] hover:border-slate-300'
              }`}
            >
              <span
                className={`text-[14px] font-medium truncate ${
                  selectedCampus === 'select'
                    ? 'text-[#9ca3af]'
                    : isDarkMode
                    ? 'text-white'
                    : 'text-[#1a2e4a]'
                }`}
              >
                {getCampusDisplayName()}
              </span>
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          </div>

          {/* Divider */}
          <div
            className={`h-[1px] mb-5 ${
              isDarkMode ? 'bg-[#2A2D35]' : 'bg-[#f3f4f6]'
            }`}
          />

          {/* The ONLY TWO Authentic myFAP Login Buttons for Students */}
          <div className="space-y-3.5">
            {/* Button 1: Sign in with Google */}
            <button
              onClick={handleGoogleSignInClick}
              disabled={loading}
              className={`w-full h-[52px] rounded-xl flex items-center overflow-hidden border-[1.5px] transition-all cursor-pointer active:scale-[0.98] ${
                isDarkMode
                  ? 'bg-[#1E2025] border-[#2A2D35] hover:bg-[#252830]'
                  : 'bg-white border-[#dadce0] hover:bg-[#f8f9fa] shadow-sm'
              }`}
            >
              <div className="w-[52px] h-[52px] bg-[#4285F4] flex items-center justify-center shrink-0">
                <span className="text-white text-[18px] font-bold">G</span>
              </div>
              <span
                className={`flex-1 text-center text-[15px] font-bold pr-[52px] ${
                  isDarkMode ? 'text-white' : 'text-[#3c4043]'
                }`}
              >
                Sign in with Google
              </span>
            </button>

            {/* Button 2: Sign in with FEID */}
            <button
              onClick={handleFeIdSignInClick}
              disabled={loading}
              className="w-full h-[52px] rounded-xl flex items-center overflow-hidden bg-[#f39200] hover:bg-[#e08500] transition-all cursor-pointer active:scale-[0.98] shadow-md shadow-orange-500/15"
            >
              <div className="w-[52px] h-[52px] bg-[rgba(0,0,0,0.15)] flex items-center justify-center shrink-0">
                <span className="text-white text-[13px] font-bold">FE</span>
              </div>
              <span className="flex-1 text-center text-[15px] font-bold text-white pr-[52px]">
                Sign in with FEID
              </span>
            </button>
          </div>

          {/* Official Security Footer */}
          <div className="mt-6 text-center">
            <p className="text-[11px] text-slate-400 dark:text-slate-500">
              Chỉ áp dụng cho tài khoản sinh viên FPT University (<code className="text-[#f39200]">@fpt.edu.vn</code>)
            </p>
          </div>

          {/* Loading Overlay */}
          {loading && (
            <div className="absolute inset-0 bg-black/60 rounded-[32px] flex flex-col items-center justify-center z-20 space-y-3">
              <Loader2 className="w-8 h-8 text-[#f39200] animate-spin" />
              <span className="text-white text-sm font-bold">{loadingText}</span>
            </div>
          )}
        </div>

        {/* Campus Picker Modal */}
        {isCampusPickerOpen && (
          <div 
            onClick={() => setIsCampusPickerOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 animate-fade-in cursor-pointer"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-sm rounded-[20px] overflow-hidden shadow-2xl transition-colors cursor-default ${
                isDarkMode ? 'bg-[#17191C] border border-[#2A2D35]' : 'bg-white'
              }`}
            >
              <div className="bg-[#1a2e4a] py-4 px-5 flex items-center justify-between">
                <span className="text-white text-[17px] font-bold">
                  Chọn cơ sở đào tạo (Campus)
                </span>
                <button
                  type="button"
                  onClick={() => setIsCampusPickerOpen(false)}
                  className="text-white/70 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3 divide-y divide-slate-100 dark:divide-slate-800">
                {CAMPUS_OPTIONS.map((c) => {
                  const isSelected = selectedCampus === c.code;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => handleSelectCampus(c.code as CampusCode)}
                      className={`w-full py-3.5 px-4 flex items-center justify-between rounded-xl transition-colors text-left cursor-pointer ${
                        isSelected
                          ? isDarkMode
                            ? 'bg-[#1E2025] text-[#f39200] font-bold'
                            : 'bg-orange-50 text-[#f39200] font-bold'
                          : isDarkMode
                          ? 'hover:bg-[#1E2025] text-slate-200'
                          : 'hover:bg-slate-50 text-[#1a2e4a]'
                      }`}
                    >
                      <div>
                        <div className="text-[14px]">{c.name}</div>
                        <div className="text-[12px] text-slate-400 font-normal">
                          Khu vực: {c.city} • Mã: {c.code}
                        </div>
                      </div>
                      {isSelected && <Check className="w-5 h-5 text-[#f39200]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
