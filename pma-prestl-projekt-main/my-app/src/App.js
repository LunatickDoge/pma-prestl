import { useState } from 'react';
import { View } from 'react-native';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import StatsScreen from './components/StatsScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import ProfileScreen from './components/ProfileScreen';
import BottomNav from './components/BottomNav';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('home');
  const [userRole, setUserRole] = useState('user');

  const handleLogin = (email, password) => {
    if (email === 'admin@betterup.com') {
      setUserRole('admin');
    }
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUserRole('user');
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <View style={{ flex: 1 }}>
      {currentScreen === 'home' && <HomeScreen userRole={userRole} />}
      {currentScreen === 'stats' && <StatsScreen />}
      {currentScreen === 'leaderboard' && <LeaderboardScreen />}
      {currentScreen === 'profile' && (
        <ProfileScreen onLogout={handleLogout} userRole={userRole} />
      )}

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </View>
  );
}
