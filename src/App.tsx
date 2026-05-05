import { useState } from 'react';
import { Login } from './components/Login';
import { SignUp } from './components/SignUp';
import { Dashboard } from './components/Dashboard';
import { useAuth } from './context/AuthContext';

type Page = 'login' | 'signup';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const { user, logout } = useAuth();

  if (user) {
    return <Dashboard onLogout={logout} />;
  }

  return (
    <>
      {currentPage === 'login' ? (
        <Login
          onSwitchToSignUp={() => setCurrentPage('signup')}
          onLoginSuccess={() => setCurrentPage('login')}
        />
      ) : (
        <SignUp
          onSwitchToLogin={() => setCurrentPage('login')}
          onSignUpSuccess={() => setCurrentPage('login')}
        />
      )}
    </>
  );
}