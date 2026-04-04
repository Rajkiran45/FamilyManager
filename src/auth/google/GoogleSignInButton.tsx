import React, { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text } from 'react-native';
import { onGoogleButtonPress } from './google.service';

type GoogleSignInButtonProps = {
  onSuccess?: () => void;
};

function GoogleSignInButton({ onSuccess }: GoogleSignInButtonProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handlePress() {
    if (isSubmitting) {
      return;
    }

    try {
      setIsSubmitting(true);
      await onGoogleButtonPress();
      onSuccess?.();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to sign in with Google right now.';
      Alert.alert('Google Sign-In', message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isSubmitting}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.button,
        pressed && !isSubmitting ? styles.buttonPressed : null,
        isSubmitting ? styles.buttonDisabled : null,
      ]}>
      {isSubmitting ? (
        <ActivityIndicator color="#1C1C10" />
      ) : (
        <Text style={styles.buttonText}>Continue with Google</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D6D6C2',
    borderRadius: 36,
    borderWidth: 1,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    width: '100%',
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#1C1C10',
    fontSize: 18,
    fontWeight: '700',
  },
});

export { GoogleSignInButton };
