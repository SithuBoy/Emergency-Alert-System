import './global.css';

import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';

import LoginScreen from './src/screens/LoginScreen';
import RegisterCustomerScreen, { RegisterCustomerData } from './src/screens/RegisterCustomerScreen';

type Screen = 'login' | 'register';

export default function App(): React.JSX.Element {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Login handler
  const handleLogin = (username: string, password: string) => {
    setError('');

    console.log('Login requested:', {
      username,
      password,
    });

    // TODO: Connect authentication API here.
  };

  // Customer registration handler
  const handleCustomerRegister = (customer: RegisterCustomerData) => {
    setError('');

    console.log('Customer registration requested:', customer);

    // TODO: Connect customer registration API here.
  };

  return (
    <>
      {currentScreen === 'login' ? (
        <LoginScreen
          onLogin={handleLogin}
          onRegister={() => {
            setError('');
            setCurrentScreen('register');
          }}
          loading={loading}
          error={error}
        />
      ) : (
        <RegisterCustomerScreen
          onRegister={handleCustomerRegister}
          onBackToLogin={() => {
            setError('');
            setCurrentScreen('login');
          }}
          loading={loading}
          error={error}
        />
      )}

      <StatusBar style="dark" />
    </>
  );
}
