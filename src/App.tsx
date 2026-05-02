import { useState } from 'react';
import { Login } from './components/Login';
import { SignUp } from './components/SignUp';
import { Dashboard } from './components/Dashboard';

import { logout } from "../src/api/auth.ts"

type Page = 'login' | 'signup' | 'dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');

  return (
    <>
      {currentPage === 'login' ? (
        <Login
          onSwitchToSignUp={() => setCurrentPage('signup')}
          onLoginSuccess={() => setCurrentPage('dashboard')}
        />
      ) : currentPage === 'signup' ? (
        <SignUp onSwitchToLogin={() => setCurrentPage('login')} onSignUpSuccess={() => setCurrentPage('dashboard')} />
      ) : (
        <Dashboard onLogout={async () => {
          await logout()
          .then((res) => {
            console.log(res.data)
            console.log("Logged out successfully");
          })
          .catch((err) => {
            console.error("Logout failed:", err);
          });
          setCurrentPage('login')
        }} />
      )}
    </>
  );
}