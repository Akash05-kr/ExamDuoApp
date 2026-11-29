export const WIFI_CONNECTED_MESSAGE = 'Connected to Wi-Fi Network';
export const WIFI_DISCONNECTED_MESSAGE = 'Not Connected to Wi-Fi Network';

export type WifiPopupStatus = 'connected' | 'disconnected';

export interface WifiTransitionInput {
  type: string;
  isConnected: boolean | null;
  isWifiEnabled?: boolean;
}

export interface WifiTrackerState {
  initialized: boolean;
  lastConnected: boolean | null;
}

export interface WifiTransitionResult {
  nextTracker: WifiTrackerState;
  popupStatus: WifiPopupStatus | null;
  message: string | null;
}

/**
 * Resolves whether the device is actively connected to a Wi-Fi network.
 * Returns null for indeterminate/unknown states so transient callbacks do not
 * trigger false pop-ups, and ignores cellular/internet-reachability changes.
 */
export function resolveWifiConnectionStatus(state: WifiTransitionInput): boolean | null {
  if (state.isWifiEnabled === false) {
    return false;
  }

  if (state.type === 'unknown' || state.isConnected === null) {
    return null;
  }

  return state.type === 'wifi' && state.isConnected === true;
}

/**
 * Evaluates a network state update against the previous tracker baseline,
 * suppressing initial startup alerts and duplicate events for the same state.
 */
export function evaluateWifiTransition(
  tracker: WifiTrackerState,
  state: WifiTransitionInput
): WifiTransitionResult {
  const isWifiConnected = resolveWifiConnectionStatus(state);
  if (isWifiConnected === null) {
    return {
      nextTracker: tracker,
      popupStatus: null,
      message: null,
    };
  }

  if (!tracker.initialized) {
    return {
      nextTracker: {
        initialized: true,
        lastConnected: isWifiConnected,
      },
      popupStatus: null,
      message: null,
    };
  }

  if (tracker.lastConnected === isWifiConnected) {
    return {
      nextTracker: tracker,
      popupStatus: null,
      message: null,
    };
  }

  return {
    nextTracker: {
      initialized: true,
      lastConnected: isWifiConnected,
    },
    popupStatus: isWifiConnected ? 'connected' : 'disconnected',
    message: isWifiConnected ? WIFI_CONNECTED_MESSAGE : WIFI_DISCONNECTED_MESSAGE,
  };
}
