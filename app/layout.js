import "./globals.css";

export const metadata = {
  title: "Painel Administrativo - Sistema de Gamificação",
  description: "Painel de controle para gerenciar sistema de gamificação, jogadores, pontuações e conquistas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}
