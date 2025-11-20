import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Pressable, Alert, ActivityIndicator } from 'react-native';
import { ScreenKeyboardAwareScrollView } from '../components/ScreenKeyboardAwareScrollView';
import { ThemedText } from '../components/ThemedText';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../hooks/useTheme';
import { Colors, Spacing, BorderRadius, Typography } from '../constants/theme';
import { firebaseAuth } from '../services/firebaseAuth';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'ar', name: 'العربية' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'si', name: 'සිංහල' },
  { code: 'sw', name: 'Kiswahili' },
  { code: 'am', name: 'አማርኛ' },
  { code: 'fil', name: 'Filipino' },
];

export function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [verificationId, setVerificationId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { theme: colors } = useTheme();

  const handleSendOtp = async () => {
    if (!phone.trim()) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }
    
    setLoading(true);
    try {
      const verId = await firebaseAuth.sendOTP(phone);
      setVerificationId(verId);
      setShowOtp(true);
      Alert.alert('OTP Sent', 'Please enter the code: 123456 (mock)');
    } catch (error) {
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!otp.trim()) {
      Alert.alert('Error', 'Please enter the OTP code');
      return;
    }
    
    if (!verificationId) {
      Alert.alert('Error', 'Invalid verification session');
      return;
    }
    
    setLoading(true);
    try {
      await firebaseAuth.verifyOTP(verificationId, otp);
      await login(phone, otp, selectedLanguage);
    } catch (error) {
      Alert.alert('Error', 'Invalid OTP code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenKeyboardAwareScrollView>
      <View style={styles.container}>
        <View style={styles.header}>
          <ThemedText style={[Typography.h1, { color: colors.primary }]}>
            Selal
          </ThemedText>
          <ThemedText style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.sm }]}>
            Smart shopping lists for multi-lingual households
          </ThemedText>
        </View>

        <View style={styles.form}>
          <ThemedText style={[Typography.h3, { marginBottom: Spacing.lg }]}>
            {showOtp ? 'Verify OTP' : 'Login'}
          </ThemedText>

          {!showOtp ? (
            <>
              <View style={styles.inputGroup}>
                <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>
                  Phone Number
                </ThemedText>
                <TextInput
                  style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.cardBackground }]}
                  placeholder="+1234567890"
                  placeholderTextColor={colors.textSecondary}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  autoFocus
                />
              </View>

              <View style={styles.inputGroup}>
                <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>
                  Select Language
                </ThemedText>
                <View style={styles.languageGrid}>
                  {LANGUAGES.map((lang) => (
                    <Pressable
                      key={lang.code}
                      style={[
                        styles.languageButton,
                        {
                          borderColor: selectedLanguage === lang.code ? colors.primary : colors.border,
                          backgroundColor: selectedLanguage === lang.code ? `${colors.primary}15` : colors.cardBackground,
                        },
                      ]}
                      onPress={() => setSelectedLanguage(lang.code)}
                    >
                      <ThemedText style={[Typography.caption, { color: selectedLanguage === lang.code ? colors.primary : colors.text }]}>
                        {lang.name}
                      </ThemedText>
                    </Pressable>
                  ))}
                </View>
              </View>

              <Pressable
                style={[styles.button, { backgroundColor: colors.primary, opacity: loading ? 0.7 : 1 }]}
                onPress={handleSendOtp}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={Colors.light.buttonText} />
                ) : (
                  <ThemedText style={[Typography.body, { color: Colors.light.buttonText, fontWeight: '600' }]}>
                    Send OTP
                  </ThemedText>
                )}
              </Pressable>
            </>
          ) : (
            <>
              <View style={styles.inputGroup}>
                <ThemedText style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>
                  Enter OTP Code
                </ThemedText>
                <TextInput
                  style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.cardBackground }]}
                  placeholder="123456"
                  placeholderTextColor={colors.textSecondary}
                  value={otp}
                  onChangeText={setOtp}
                  keyboardType="number-pad"
                  maxLength={6}
                  autoFocus
                />
              </View>

              <Pressable
                style={[styles.button, { backgroundColor: colors.primary, opacity: loading ? 0.7 : 1 }]}
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={Colors.light.buttonText} />
                ) : (
                  <ThemedText style={[Typography.body, { color: Colors.light.buttonText, fontWeight: '600' }]}>
                    Verify & Login
                  </ThemedText>
                )}
              </Pressable>

              <Pressable
                style={[styles.buttonSecondary]}
                onPress={() => setShowOtp(false)}
              >
                <ThemedText style={[Typography.caption, { color: colors.primary }]}>
                  Change phone number
                </ThemedText>
              </Pressable>
            </>
          )}
        </View>
      </View>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginTop: Spacing['5xl'],
    marginBottom: Spacing['3xl'],
  },
  form: {
    width: '100%',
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
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  languageButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    borderWidth: 1.5,
  },
  button: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.xs,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.md,
  },
  buttonSecondary: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
});
