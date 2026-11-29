import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, type AppStateStatus } from 'react-native';
import NetInfo, { type NetInfoState } from '@react-native-community/netinfo';
import {
  WIFI_CONNECTED_MESSAGE,
  WIFI_DISCONNECTED_MESSAGE,
  evaluateWifiTransition,
  type WifiPopupStatus,
  type WifiTrackerState,
} from '@/utils/wifi';

export { WIFI_CONNECTED_MESSAGE, WIFI_DISCONNECTED_MESSAGE, type WifiPopupStatus };

export interface WifiPopupState {
  visible: boolean;
  status: WifiPopupStatus | null;
  message: string;
}

export function useWifiStatus() {
  const [popup, setPopup] = useState<WifiPopupState>({
    visible: false,
    status: null,
    message: '',
  });

  const trackerRef = useRef<WifiTrackerState>({
    initialized: false,
    lastConnected: null,
  });

  const handleNetworkState = useCallback((state: NetInfoState) => {
    const result = evaluateWifiTransition(trackerRef.current, {
      type: state.type,
      isConnected: state.isConnected,
      isWifiEnabled: state.isWifiEnabled,
    });

    trackerRef.current = result.nextTracker;

    if (result.popupStatus && result.message) {
      setPopup({
        visible: true,
        status: result.popupStatus,
        message: result.message,
      });
    }
  }, []);

  const dismissPopup = useCallback(() => {
    setPopup((prev) => (prev.visible ? { ...prev, visible: false } : prev));
  }, []);

  useEffect(() => {
    let active = true;

    NetInfo.fetch().then((initialState) => {
      if (active) {
        handleNetworkState(initialState);
      }
    });

    const unsubscribeNetInfo = NetInfo.addEventListener((state) => {
      if (active) {
        handleNetworkState(state);
      }
    });

    const appStateSubscription = AppState.addEventListener(
      'change',
      (nextAppState: AppStateStatus) => {
        if (nextAppState === 'active') {
          NetInfo.fetch().then((state) => {
            if (active) {
              handleNetworkState(state);
            }
          });
        }
      }
    );

    return () => {
      active = false;
      unsubscribeNetInfo();
      appStateSubscription.remove();
    };
  }, [handleNetworkState]);

  return {
    popup,
    dismissPopup,
  };
}
