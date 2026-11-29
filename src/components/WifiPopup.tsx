import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Wifi, WifiOff } from 'lucide-react-native';
import { COLORS, RADII } from '@/constants/theme';
import type { WifiPopupState } from '@/hooks/useWifiStatus';

interface WifiPopupProps {
  popup: WifiPopupState;
  onDismiss: () => void;
}

export function WifiPopup({ popup, onDismiss }: WifiPopupProps) {
  if (!popup.visible || !popup.status) {
    return null;
  }

  const isConnected = popup.status === 'connected';

  return (
    <Modal
      visible={popup.visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onDismiss}
    >
      <Pressable style={styles.backdrop} onPress={onDismiss}>
        <Pressable
          style={styles.card}
          onPress={(event) => event.stopPropagation()}
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
        >
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: isConnected ? COLORS.primaryTint : COLORS.warningBg },
            ]}
          >
            {isConnected ? (
              <Wifi size={26} color={COLORS.primary} strokeWidth={2.2} />
            ) : (
              <WifiOff size={26} color={COLORS.warning} strokeWidth={2.2} />
            )}
          </View>

          <Text style={styles.message}>{popup.message}</Text>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={onDismiss}
            accessibilityRole="button"
            accessibilityLabel="Dismiss Wi-Fi notification"
          >
            <Text style={styles.buttonText}>OK</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  card: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    elevation: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  message: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  button: {
    width: '100%',
    height: 42,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
