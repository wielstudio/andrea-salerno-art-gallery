// Los templates se vuelven a montar en cada navegación: así la animación corre al cambiar de sección.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page">{children}</div>;
}
