import assert from 'node:assert/strict';
import test from 'node:test';
import {
  WIFI_CONNECTED_MESSAGE,
  WIFI_DISCONNECTED_MESSAGE,
  evaluateWifiTransition,
  resolveWifiConnectionStatus,
} from '../src/utils/wifi.ts';

const initial = { initialized: false, lastConnected: null };

test('N01: initial Wi-Fi connected state seeds baseline without popup', () => {
  const res = evaluateWifiTransition(initial, {
    type: 'wifi',
    isConnected: true,
    isWifiEnabled: true,
  });
  assert.equal(res.popupStatus, null);
  assert.equal(res.nextTracker.initialized, true);
  assert.equal(res.nextTracker.lastConnected, true);
});

test('N02/N03: turning Wi-Fi off and back on emits exact messages', () => {
  const s1 = evaluateWifiTransition(initial, {
    type: 'wifi',
    isConnected: true,
    isWifiEnabled: true,
  }).nextTracker;

  const offRes = evaluateWifiTransition(s1, {
    type: 'none',
    isConnected: false,
    isWifiEnabled: false,
  });
  assert.equal(offRes.popupStatus, 'disconnected');
  assert.equal(offRes.message, WIFI_DISCONNECTED_MESSAGE);

  const onRes = evaluateWifiTransition(offRes.nextTracker, {
    type: 'wifi',
    isConnected: true,
    isWifiEnabled: true,
  });
  assert.equal(onRes.popupStatus, 'connected');
  assert.equal(onRes.message, WIFI_CONNECTED_MESSAGE);
});

test('N04/N05: cellular fallback does not mask Wi-Fi disconnect or trigger false connect', () => {
  const s1 = evaluateWifiTransition(initial, {
    type: 'wifi',
    isConnected: true,
    isWifiEnabled: true,
  }).nextTracker;

  const offWithCellular = evaluateWifiTransition(s1, {
    type: 'cellular',
    isConnected: true,
    isWifiEnabled: false,
  });
  assert.equal(offWithCellular.popupStatus, 'disconnected');
  assert.equal(offWithCellular.message, WIFI_DISCONNECTED_MESSAGE);

  const cellularOnlyChange = evaluateWifiTransition(offWithCellular.nextTracker, {
    type: 'cellular',
    isConnected: true,
    isWifiEnabled: true,
  });
  assert.equal(cellularOnlyChange.popupStatus, null);
});

test('N11: enabling Wi-Fi radio with no connected network does not report connected', () => {
  const s1 = evaluateWifiTransition(initial, {
    type: 'none',
    isConnected: false,
    isWifiEnabled: false,
  }).nextTracker;

  const radioOnly = evaluateWifiTransition(s1, {
    type: 'none',
    isConnected: false,
    isWifiEnabled: true,
  });
  assert.equal(radioOnly.popupStatus, null);
});

test('N07/N12: duplicate events and unknown states do not trigger duplicate popups', () => {
  const s1 = evaluateWifiTransition(initial, {
    type: 'wifi',
    isConnected: true,
    isWifiEnabled: true,
  }).nextTracker;

  const unknownState = evaluateWifiTransition(s1, {
    type: 'unknown',
    isConnected: null,
  });
  assert.equal(unknownState.popupStatus, null);
  assert.equal(unknownState.nextTracker.lastConnected, true);

  const duplicateConnected = evaluateWifiTransition(unknownState.nextTracker, {
    type: 'wifi',
    isConnected: true,
    isWifiEnabled: true,
  });
  assert.equal(duplicateConnected.popupStatus, null);

  assert.equal(
    resolveWifiConnectionStatus({ type: 'unknown', isConnected: null, isWifiEnabled: false }),
    false
  );
});
