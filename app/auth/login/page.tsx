"use client";

import { useEffect } from 'react';
import { LoginForm } from '@/components/ui/login-form'
import { useTheme } from '@/app/context/ThemeContext';


function LoginPage() {

  const { theme } = useTheme();

  useEffect(() => {
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark')
    }
  }, [])

  return (
    <div>
      <LoginForm />
    </div>
  )
}

export default LoginPage