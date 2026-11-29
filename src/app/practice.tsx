import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { WebView } from 'react-native-webview';
import type {
  ShouldStartLoadRequest,
  WebViewErrorEvent,
  WebViewHttpErrorEvent,
  WebViewNavigation,
  WebViewOpenWindowEvent,
  WebViewProgressEvent,
} from 'react-native-webview/lib/WebViewTypes';
import { ArrowLeft, RotateCw, WifiOff } from 'lucide-react-native';
import { COLORS, PRACTICE_URL, RADII } from '@/constants/theme';

export default function PracticeWebViewScreen() {
  const insets = useSafeAreaInsets();
  const webViewRef = useRef<WebView<{}>>(null);
  const currentUrlRef = useRef<string>(PRACTICE_URL);

  const [sourceUri, setSourceUri] = useState(PRACTICE_URL);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const returnToHome = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }, []);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!errorMessage && canGoBack && webViewRef.current) {
        webViewRef.current.goBack();
        return true;
      }
      returnToHome();
      return true;
    });

    return () => subscription.remove();
  }, [canGoBack, errorMessage, returnToHome]);

  const handleNavigationStateChange = useCallback((navState: WebViewNavigation) => {
    setCanGoBack(navState.canGoBack);
    if (navState.url) {
      currentUrlRef.current = navState.url;
    }
  }, []);

  const handleLoadStart = useCallback(() => {
    setLoading(true);
    setErrorMessage(null);
  }, []);

  const handleLoadEnd = useCallback(() => {
    setLoading(false);
    setProgress(1);
  }, []);

  const handleLoadProgress = useCallback((event: WebViewProgressEvent) => {
    setProgress(event.nativeEvent.progress);
  }, []);

  const handleError = useCallback((event: WebViewErrorEvent) => {
    setLoading(false);
    const description = event.nativeEvent.description || 'Unable to load practice page.';
    setErrorMessage(description);
  }, []);

  const handleHttpError = useCallback((event: WebViewHttpErrorEvent) => {
    const { statusCode, url, description } = event.nativeEvent;
    if (statusCode >= 400 && url === currentUrlRef.current) {
      setLoading(false);
      setErrorMessage(
        description ? `Page returned error ${statusCode}: ${description}` : `Page returned HTTP ${statusCode}.`
      );
    }
  }, []);

  const handleShouldStartLoadWithRequest = useCallback((request: ShouldStartLoadRequest) => {
    const { url } = request;
    return url.startsWith('https://') || url.startsWith('http://') || url === 'about:blank';
  }, []);

  const handleOpenWindow = useCallback((event: WebViewOpenWindowEvent) => {
    const targetUrl = event.nativeEvent.targetUrl;
    if (targetUrl && (targetUrl.startsWith('https://') || targetUrl.startsWith('http://'))) {
      currentUrlRef.current = targetUrl;
      setSourceUri(targetUrl);
    }
  }, []);

  const handleRetry = useCallback(() => {
    setErrorMessage(null);
    setLoading(true);
    setProgress(0);
    setReloadKey((prev) => prev + 1);
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.header}>
        <Pressable
          onPress={returnToHome}
          style={({ pressed }) => [styles.headerButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Back to Home"
          hitSlop={8}
        >
          <ArrowLeft size={20} color={COLORS.textPrimary} strokeWidth={2.2} />
          <Text style={styles.backText}>Home</Text>
        </Pressable>

        <Text style={styles.headerTitle} numberOfLines={1}>
          CAT Practice
        </Text>

        <Pressable
          onPress={handleRetry}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Reload page"
          hitSlop={8}
        >
          <RotateCw size={18} color={COLORS.textPrimary} strokeWidth={2.2} />
        </Pressable>
      </View>

      {loading && !errorMessage ? (
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.max(8, Math.round(progress * 100))}%` }]} />
        </View>
      ) : null}

      <View style={styles.webViewContainer}>
        {errorMessage ? (
          <View style={styles.errorContainer}>
            <View style={styles.errorIconWrap}>
              <WifiOff size={28} color={COLORS.warning} strokeWidth={2} />
            </View>
            <Text style={styles.errorTitle}>Could not load page</Text>
            <Text style={styles.errorDescription}>
              Check your internet connection and try again.
            </Text>
            <Text style={styles.errorDetail} numberOfLines={2}>
              {errorMessage}
            </Text>

            <View style={styles.errorActions}>
              <Pressable
                style={({ pressed }) => [styles.retryButton, pressed && styles.pressed]}
                onPress={handleRetry}
                accessibilityRole="button"
              >
                <Text style={styles.retryButtonText}>Retry</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.homeButton, pressed && styles.pressed]}
                onPress={returnToHome}
                accessibilityRole="button"
              >
                <Text style={styles.homeButtonText}>Back to Home</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <>
            <WebView<{}>
              key={reloadKey}
              ref={webViewRef}
              source={{ uri: sourceUri }}
              style={styles.webView}
              javaScriptEnabled
              domStorageEnabled
              sharedCookiesEnabled
              thirdPartyCookiesEnabled
              setSupportMultipleWindows={false}
              onOpenWindow={handleOpenWindow}
              onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
              onNavigationStateChange={handleNavigationStateChange}
              onLoadStart={handleLoadStart}
              onLoadEnd={handleLoadEnd}
              onLoadProgress={handleLoadProgress}
              onError={handleError}
              onHttpError={handleHttpError}
            />
            {loading && progress < 0.2 ? (
              <View style={styles.loadingOverlay} pointerEvents="none">
                <ActivityIndicator size="large" color={COLORS.primary} />
              </View>
            ) : null}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    backgroundColor: COLORS.surface,
  },
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingRight: 8,
    minWidth: 72,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  iconButton: {
    minWidth: 72,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingLeft: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  progressTrack: {
    height: 2.5,
    backgroundColor: COLORS.surfaceMuted,
    width: '100%',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  webViewContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  webView: {
    flex: 1,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  errorIconWrap: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.warningBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  errorDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 6,
  },
  errorDetail: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginBottom: 22,
  },
  errorActions: {
    flexDirection: 'row',
    gap: 12,
  },
  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: RADII.pill,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  homeButton: {
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: RADII.pill,
  },
  homeButtonText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
});
