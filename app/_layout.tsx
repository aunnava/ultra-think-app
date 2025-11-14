import { useEffect } from 'react';
import { Slot, useRouter, useSegments } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SessionProvider, useSession } from '@/contexts/SessionContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { theme } from '@/constants/theme';

function RootLayoutNav() {
  const { session, loading } = useSession();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inTabsGroup = segments[0] === '(tabs)';
    const isRootIndex = segments.length === 0;

    console.log('[Navigation] Session:', !!session, 'Segments:', segments, 'IsRootIndex:', isRootIndex);

    if (session && (inAuthGroup || isRootIndex)) {
      // Redirect authenticated users from auth screens OR root index to tabs
      console.log('[Navigation] Redirecting authenticated user to tabs');
      router.replace('/(tabs)');
    } else if (!session && (inTabsGroup || isRootIndex)) {
      // Redirect unauthenticated users from tabs OR root index to login
      console.log('[Navigation] Redirecting unauthenticated user to login');
      router.replace('/(auth)/login');
    }
  }, [session, segments, loading, router]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Slot />
    </View>
  );
}

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <SessionProvider>
        <RootLayoutNav />
      </SessionProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
});
