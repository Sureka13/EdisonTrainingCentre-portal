import { AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes.jsx';
import { AuthProvider } from './hooks/useAuth.jsx';
import { PortalStoreProvider } from './hooks/usePortalStore.jsx';
import { ThemeProvider } from './hooks/useTheme.jsx';

export default function App() {
  const location = useLocation();

  return (
    <ThemeProvider>
      <PortalStoreProvider>
        <AuthProvider>
          <AnimatePresence mode="wait">
            <AppRoutes key={location.pathname} />
          </AnimatePresence>
        </AuthProvider>
      </PortalStoreProvider>
    </ThemeProvider>
  );
}
