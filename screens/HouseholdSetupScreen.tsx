import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Alert, ActivityIndicator, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ScreenKeyboardAwareScrollView } from '@/components/ScreenKeyboardAwareScrollView';
import { ThemedText } from '@/components/ThemedText';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Typography, BorderRadius, Colors } from '@/constants/theme';

export function HouseholdSetupScreen() {
  const [mode, setMode] = useState<'select' | 'create' | 'join'>('select');
  const [householdName, setHouseholdName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [loading, setLoading] = useState(false);
  const { createHousehold, joinHousehold } = useAuth();
  const { theme: colors } = useTheme();

  const handleCreateHousehold = async () => {
    if (!householdName.trim()) {
      Alert.alert('Error', 'Please enter a household name');
      return;
    }

    setLoading(true);
    try {
      await createHousehold(householdName);
      Alert.alert('Success', 'Household created successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to create household');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinHousehold = async () => {
    if (!inviteCode.trim()) {
      Alert.alert('Error', 'Please enter an invite code');
      return;
    }

    setLoading(true);
    try {
      await joinHousehold(inviteCode.toUpperCase());
      Alert.alert('Success', 'Joined household successfully!');
    } catch (error) {
      Alert.alert('Error', 'Invalid invite code or failed to join household');
    } finally {
      setLoading(false);
    }
  };

  if (mode === 'select') {
    return (
      <ScreenKeyboardAwareScrollView>
        <View style={styles.container}>
          <View style={styles.header}>
            <Feather name="home" size={64} color={colors.primary} />
            <ThemedText style={[Typography.h1, { marginTop: Spacing.lg, textAlign: 'center' }]}>
              Setup Your Household
            </ThemedText>
            <ThemedText style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.sm, textAlign: 'center' }]}>
              Create a new household or join an existing one to start managing shopping lists together
            </ThemedText>
          </View>

          <Card
            style={styles.optionCard}
            onPress={() => setMode('create')}
          >
            <View style={styles.optionContent}>
              <View style={[styles.iconCircle, { backgroundColor: `${colors.primary}20` }]}>
                <Feather name="plus" size={24} color={colors.primary} />
              </View>
              <View style={styles.optionText}>
                <ThemedText style={Typography.h3}>Create Household</ThemedText>
                <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginTop: Spacing.xs }]}>
                  Start a new household and invite family members
                </ThemedText>
              </View>
              <Feather name="chevron-right" size={24} color={colors.textSecondary} />
            </View>
          </Card>

          <Card
            style={styles.optionCard}
            onPress={() => setMode('join')}
          >
            <View style={styles.optionContent}>
              <View style={[styles.iconCircle, { backgroundColor: `${colors.secondary}20` }]}>
                <Feather name="user-plus" size={24} color={colors.secondary} />
              </View>
              <View style={styles.optionText}>
                <ThemedText style={Typography.h3}>Join Household</ThemedText>
                <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginTop: Spacing.xs }]}>
                  Use an invite code to join an existing household
                </ThemedText>
              </View>
              <Feather name="chevron-right" size={24} color={colors.textSecondary} />
            </View>
          </Card>
        </View>
      </ScreenKeyboardAwareScrollView>
    );
  }

  if (mode === 'create') {
    return (
      <ScreenKeyboardAwareScrollView>
        <View style={styles.container}>
          <View style={styles.formHeader}>
            <ThemedText style={Typography.h2}>Create Household</ThemedText>
            <ThemedText style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.sm }]}>
              Give your household a name
            </ThemedText>
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>
              Household Name
            </ThemedText>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.cardBackground }]}
              placeholder="My Family"
              placeholderTextColor={colors.textSecondary}
              value={householdName}
              onChangeText={setHouseholdName}
              autoFocus
            />
          </View>

          <Button
            onPress={handleCreateHousehold}
            disabled={loading}
            style={styles.button}
          >
            {loading ? <ActivityIndicator color={Colors.light.buttonText} /> : <ThemedText>Create Household</ThemedText>}
          </Button>

          <Pressable
            onPress={() => setMode('select')}
            style={[styles.button, styles.backButton, { borderColor: colors.border }]}
          >
            <ThemedText style={{ color: colors.primary }}>Back</ThemedText>
          </Pressable>
        </View>
      </ScreenKeyboardAwareScrollView>
    );
  }

  return (
    <ScreenKeyboardAwareScrollView>
      <View style={styles.container}>
        <View style={styles.formHeader}>
          <ThemedText style={Typography.h2}>Join Household</ThemedText>
          <ThemedText style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.sm }]}>
            Enter the invite code shared by your household admin
          </ThemedText>
        </View>

        <View style={styles.inputGroup}>
          <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>
            Invite Code
          </ThemedText>
          <TextInput
            style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.cardBackground, textTransform: 'uppercase' }]}
            placeholder="ABC123"
            placeholderTextColor={colors.textSecondary}
            value={inviteCode}
            onChangeText={(text) => setInviteCode(text.toUpperCase())}
            autoCapitalize="characters"
            maxLength={6}
            autoFocus
          />
        </View>

        <Button
          onPress={handleJoinHousehold}
          disabled={loading}
          style={styles.button}
        >
          {loading ? <ActivityIndicator color={Colors.light.buttonText} /> : <ThemedText>Join Household</ThemedText>}
        </Button>

        <Pressable
          onPress={() => setMode('select')}
          style={[styles.button, styles.backButton, { borderColor: colors.border }]}
        >
          <ThemedText style={{ color: colors.primary }}>Back</ThemedText>
        </Pressable>
      </View>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    marginTop: Spacing['4xl'],
    marginBottom: Spacing['2xl'],
    paddingHorizontal: Spacing.lg,
  },
  formHeader: {
    marginTop: Spacing['2xl'],
    marginBottom: Spacing['2xl'],
  },
  optionCard: {
    marginBottom: Spacing.md,
    padding: Spacing.lg,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  inputGroup: {
    marginBottom: Spacing.lg,
  },
  input: {
    height: Spacing.inputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.md,
    fontSize: Typography.body.fontSize,
  },
  button: {
    marginBottom: Spacing.md,
  },
  backButton: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
