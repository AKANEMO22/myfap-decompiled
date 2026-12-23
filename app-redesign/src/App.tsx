import React from 'react';
import { ThemeProvider, useTheme } from './theme/ThemeContext';
import { FapDataProvider, useFapData } from './context/FapDataContext';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './screens/HomeScreen';
import { ScheduleScreen } from './screens/ScheduleScreen';
import { AcademicsScreen } from './screens/AcademicsScreen';
import { ServicesScreen } from './screens/ServicesScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { LoginScreen } from './screens/LoginScreen';

const MainApp: React.FC = () => {
  const { activeTab, isDarkMode } = useTheme();
  const { isLoggedIn } = useFapData();

  // If not authenticated, the app MUST show the Login Screen first!
  // User cannot enter the app tabs until they have successfully logged in.
  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  return (
    <div
      className={`min-h-screen w-full flex items-center justify-center p-0 sm:p-4 transition-colors duration-200 ${
        isDarkMode ? 'bg-[#121316] sm:bg-[#0B0C0E]' : 'bg-[#F8F9FA] sm:bg-[#E5E7EB]'
      }`}
    >
      {/* Mobile Frame Container */}
      <div
        className={`w-full max-w-[390px] sm:max-w-[412px] h-[100dvh] sm:h-[844px] flex flex-col justify-between border-0 sm:border sm:rounded-[40px] overflow-hidden sm:shadow-2xl transition-colors duration-200 relative ${
          isDarkMode
            ? 'bg-[#121316] text-[#F3F4F6] border-[#2A2D35]'
            : 'bg-[#F8F9FA] text-[#17191C] border-[#EAECF0]'
        }`}
      >
        {/* Safe Area Top Padding */}
        <header className="shrink-0 h-2" />

        {/* Dynamic Screen Area */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {activeTab === 'home' && <HomeScreen />}
          {activeTab === 'schedule' && <ScheduleScreen />}
          {activeTab === 'academics' && <AcademicsScreen />}
          {activeTab === 'services' && <ServicesScreen />}
          {activeTab === 'profile' && <ProfileScreen />}
        </main>

        {/* Persistent Bottom Navigation */}
        <footer className="shrink-0 flex flex-col pb-1">
          <BottomNav />
        </footer>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <FapDataProvider>
        <MainApp />
      </FapDataProvider>
    </ThemeProvider>
  );
};

export default App;
