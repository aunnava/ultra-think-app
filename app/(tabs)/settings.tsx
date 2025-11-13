import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useSession } from '@/contexts/SessionContext';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { theme } from '@/constants/theme';

export default function SettingsScreen() {
  const { signOut } = useSession();

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: signOut,
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card variant="elevated" style={styles.card}>
        <Text style={styles.cardTitle}>App Settings</Text>
        <SettingItem
          title="Version"
          value="1.0.0"
          onPress={() => Alert.alert('Version', 'App version 1.0.0')}
        />
        <SettingItem
          title="Theme"
          value="Dark with Orange Accents"
          onPress={() => Alert.alert('Theme', 'Dark theme with orange accents is currently active')}
        />
        <SettingItem
          title="Notifications"
          value="Enabled"
          onPress={() => Alert.alert('Notifications', 'Configure notification settings here')}
        />
      </Card>

      <Card variant="elevated" style={styles.card}>
        <Text style={styles.cardTitle}>About</Text>
        <Text style={styles.aboutText}>
          UltraThink is a React Native + Expo mobile app with Supabase
          authentication, dark theme with orange accents, and modern file-based
          navigation.
        </Text>
        <Text style={styles.aboutText}>
          Built with Expo Router, TypeScript, and Supabase.
        </Text>
      </Card>

      <Button
        title="Sign Out"
        variant="outline"
        onPress={handleSignOut}
        fullWidth
        style={styles.signOutButton}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Made with React Native & Expo
        </Text>
      </View>
    </ScrollView>
  );
}

function SettingItem({
  title,
  value,
  onPress,
}: {
  title: string;
  value: string;
  onPress: () => void;
}) {
  return (
    <Button
      title={`${title}: ${value}`}
      variant="secondary"
      onPress={onPress}
      fullWidth
      style={styles.settingButton}
    />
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
  card: {
    marginBottom: theme.spacing.lg,
  },
  cardTitle: {
    ...theme.typography.h4,
    color: theme.colors.primary.main,
    marginBottom: theme.spacing.md,
  },
  settingButton: {
    marginBottom: theme.spacing.sm,
  },
  aboutText: {
    ...theme.typography.body1,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.md,
    lineHeight: 24,
  },
  signOutButton: {
    marginTop: theme.spacing.lg,
  },
  footer: {
    marginTop: theme.spacing.xl,
    alignItems: 'center',
  },
  footerText: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
  },
});
