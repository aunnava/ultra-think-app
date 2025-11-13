import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSession } from '@/contexts/SessionContext';
import { Card } from '@/components/Card';
import { theme } from '@/constants/theme';

export default function HomeScreen() {
  const { session } = useSession();
  const userEmail = session?.user?.email || 'User';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to UltraThink!</Text>
        <Text style={styles.subtitle}>{userEmail}</Text>
      </View>

      <Card variant="elevated" style={styles.card}>
        <Text style={styles.cardTitle}>Getting Started</Text>
        <Text style={styles.cardText}>
          Your React Native + Expo app is ready! This app includes:
        </Text>
        <View style={styles.features}>
          <FeatureItem text="Supabase Authentication with Social Auth" />
          <FeatureItem text="Dark theme with orange accents" />
          <FeatureItem text="Expo Router file-based navigation" />
          <FeatureItem text="Tab navigation for main screens" />
          <FeatureItem text="Session management with auto-login" />
          <FeatureItem text="Reusable themed UI components" />
        </View>
      </Card>

      <Card variant="elevated" style={styles.card}>
        <Text style={styles.cardTitle}>Next Steps</Text>
        <Text style={styles.cardText}>
          1. Add your Supabase credentials to the .env file{'\n'}
          2. Configure OAuth providers in your Supabase dashboard{'\n'}
          3. Test authentication on your device{'\n'}
          4. Build your custom features!
        </Text>
      </Card>
    </ScrollView>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <View style={styles.featureItem}>
      <Text style={styles.bullet}>•</Text>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  content: {
    padding: theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    ...theme.typography.h2,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    ...theme.typography.body1,
    color: theme.colors.text.secondary,
  },
  card: {
    marginBottom: theme.spacing.lg,
  },
  cardTitle: {
    ...theme.typography.h3,
    color: theme.colors.primary.main,
    marginBottom: theme.spacing.md,
  },
  cardText: {
    ...theme.typography.body1,
    color: theme.colors.text.secondary,
    lineHeight: 24,
  },
  features: {
    marginTop: theme.spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  bullet: {
    ...theme.typography.body1,
    color: theme.colors.primary.main,
    marginRight: theme.spacing.sm,
  },
  featureText: {
    ...theme.typography.body1,
    color: theme.colors.text.secondary,
    flex: 1,
  },
});
