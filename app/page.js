'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Verificar se há token no localStorage
    const token = localStorage.getItem('token');
    
    if (token) {
      // Se há token, redirecionar para dashboard
      router.push('/dashboard');
    } else {
      // Se não há token, redirecionar para login
      router.push('/login');
    }
  }, [router]);

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontSize: '18px',
      color: '#666'
    }}>
      Redirecionando...
    </div>
  );
}
