import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSession } from '@/contexts/SessionContext';
import { Card } from '@/components/Card';
import { theme } from '@/constants/theme';

export default function ProfileScreen() {
  const { session } = useSession();
  const user = session?.user;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.email?.charAt(0).toUpperCase() || 'U'}
          </Text>
        </View>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <Card variant="elevated" style={styles.card}>
        <Text style={styles.cardTitle}>Account Information</Text>
        <InfoRow label="User ID" value={user?.id || 'N/A'} />
        <InfoRow label="Email" value={user?.email || 'N/A'} />
        <InfoRow
          label="Email Verified"
          value={user?.email_confirmed_at ? 'Yes' : 'No'}
        />
        <InfoRow
          label="Created At"
          value={
            user?.created_at
              ? new Date(user.created_at).toLocaleDateString()
              : 'N/A'
          }
        />
      </Card>

      <Card variant="elevated" style={styles.card}>
        <Text style={styles.cardTitle}>Authentication Details</Text>
        <InfoRow
          label="Provider"
          value={
            user?.app_metadata?.provider ||
            session?.user?.user_metadata?.provider ||
            'email'
          }
        />
        <InfoRow
          label="Last Sign In"
          value={
            user?.last_sign_in_at
              ? new Date(user.last_sign_in_at).toLocaleString()
              : 'N/A'
          }
        />
      </Card>
    </ScrollView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value} numberOfLines={1} ellipsizeMode="middle">
        {value}
      </Text>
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
  avatarContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  avatarText: {
    ...theme.typography.h1,
    color: theme.colors.primary.contrast,
  },
  email: {
    ...theme.typography.body1,
    color: theme.colors.text.secondary,
  },
  card: {
    marginBottom: theme.spacing.lg,
  },
  cardTitle: {
    ...theme.typography.h4,
    color: theme.colors.primary.main,
    marginBottom: theme.spacing.md,
  },
  infoRow: {
    marginBottom: theme.spacing.md,
  },
  label: {
    ...theme.typography.body2,
    color: theme.colors.text.tertiary,
    marginBottom: theme.spacing.xs,
  },
  value: {
    ...theme.typography.body1,
    color: theme.colors.text.primary,
  },
});
