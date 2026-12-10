import './globals.css';

export const metadata = {
  title: 'Examen Final · CI/CD',
  description: 'Despliegue automatizado de Next.js en OCI con GitHub Actions y Docker',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
