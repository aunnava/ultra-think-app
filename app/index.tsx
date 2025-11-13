import { Redirect } from 'expo-router';
import { useSession } from '@/contexts/SessionContext';
import { Loading } from '@/components/Loading';

export default function Index() {
  const { session, loading } = useSession();

  if (loading) {
    return <Loading message="Loading..." />;
  }

  if (session) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/(auth)/login" />;
}
