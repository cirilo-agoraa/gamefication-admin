import "./globals.css";
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: "Painel Administrativo - Sistema de Gamificação",
  description: "Painel de controle para gerenciar sistema de gamificação, jogadores, pontuações e conquistas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#333',
              boxShadow: '0 3px 10px rgba(0,0,0,0.1)',
              padding: '16px',
              borderRadius: '8px',
            },
            success: {
              iconTheme: {
                primary: '#2e7d32',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#c62828',
                secondary: '#fff',
              },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
