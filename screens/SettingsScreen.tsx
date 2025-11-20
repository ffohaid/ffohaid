import React from 'react';
import { View, StyleSheet, Pressable, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ScreenScrollView } from '../components/ScreenScrollView';
import { ThemedText } from '../components/ThemedText';
import { Card } from '../components/Card';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../hooks/useTheme';
import { Spacing, Typography, BorderRadius } from '../constants/theme';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'ar', name: 'العربية' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'si', name: 'සිංහල' },
  { code: 'sw', name: 'Kiswahili' },
  { code: 'am', name: 'አማርኛ' },
  { code: 'fil', name: 'Filipino' },
];

export function SettingsScreen() {
  const { user, logout, updateLanguage } = useAuth();
  const { theme: colors } = useTheme();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
          },
        },
      ]
    );
  };

  const handleLanguageChange = (langCode: string) => {
    Alert.alert(
      'Change Language',
      `Switch to ${LANGUAGES.find(l => l.code === langCode)?.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Change',
          onPress: async () => {
            await updateLanguage(langCode);
          },
        },
      ]
    );
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={styles.section}>
          <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.sm }]}>
            ACCOUNT
          </ThemedText>
          <Card style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                <ThemedText style={[Typography.h2, { color: '#FFFFFF' }]}>
                  {user?.displayName?.[0]?.toUpperCase() || user?.phone?.[0] || 'U'}
                </ThemedText>
              </View>
              <View style={styles.profileInfo}>
                <ThemedText style={Typography.h3}>
                  {user?.displayName || 'User'}
                </ThemedText>
                <ThemedText style={[Typography.caption, { color: colors.textSecondary }]}>
                  {user?.phone}
                </ThemedText>
              </View>
            </View>
          </Card>
        </View>

        <View style={styles.section}>
          <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.sm }]}>
            LANGUAGE
          </ThemedText>
          <Card style={styles.card}>
            {LANGUAGES.map((lang, index) => (
              <Pressable
                key={lang.code}
                style={[
                  styles.settingItem,
                  index !== LANGUAGES.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                ]}
                onPress={() => handleLanguageChange(lang.code)}
              >
                <ThemedText style={Typography.body}>{lang.name}</ThemedText>
                {user?.language === lang.code && (
                  <Feather name="check" size={20} color={colors.primary} />
                )}
              </Pressable>
            ))}
          </Card>
        </View>

        {user?.role === 'main' && (
          <View style={styles.section}>
            <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.sm }]}>
              HOUSEHOLD
            </ThemedText>
            <Card style={styles.card}>
              <Pressable style={styles.settingItem}>
                <View style={styles.settingContent}>
                  <Feather name="users" size={20} color={colors.text} />
                  <ThemedText style={[Typography.body, { marginLeft: Spacing.md }]}>
                    Manage Members
                  </ThemedText>
                </View>
                <Feather name="chevron-right" size={20} color={colors.textSecondary} />
              </Pressable>
              <Pressable style={[styles.settingItem, { borderTopWidth: 1, borderTopColor: colors.border }]}>
                <View style={styles.settingContent}>
                  <Feather name="user-plus" size={20} color={colors.text} />
                  <ThemedText style={[Typography.body, { marginLeft: Spacing.md }]}>
                    Invite Code
                  </ThemedText>
                </View>
                <Feather name="chevron-right" size={20} color={colors.textSecondary} />
              </Pressable>
            </Card>
          </View>
        )}

        <View style={styles.section}>
          <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.sm }]}>
            ACTIONS
          </ThemedText>
          <Card style={styles.card}>
            <Pressable style={styles.settingItem} onPress={handleLogout}>
              <View style={styles.settingContent}>
                <Feather name="log-out" size={20} color={colors.error} />
                <ThemedText style={[Typography.body, { marginLeft: Spacing.md, color: colors.error }]}>
                  Logout
                </ThemedText>
              </View>
            </Pressable>
          </Card>
        </View>

        <View style={styles.footer}>
          <ThemedText style={[Typography.small, { color: colors.textSecondary, textAlign: 'center' }]}>
            Selal App v1.0.0
          </ThemedText>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  profileCard: {
    padding: Spacing.lg,
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  card: {
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footer: {
    marginTop: Spacing['3xl'],
    paddingBottom: Spacing.xl,
  },
});
