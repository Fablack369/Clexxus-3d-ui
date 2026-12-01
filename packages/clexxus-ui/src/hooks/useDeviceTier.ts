import { useSyncExternalStore } from 'react';
import { estimateDeviceTier, readDeviceInfo, type DeviceTier } from '../utils/deviceTier';
import { probeWebGL } from '../utils/webgl';

const noopSubscribe = () => () => {};
let cachedTier: DeviceTier | undefined;

const readTier = (): DeviceTier =>
  (cachedTier ??= estimateDeviceTier(readDeviceInfo(probeWebGL().renderer)));

/** Nível estimado do dispositivo (`low` | `medium` | `high`). `medium` no servidor. */
export function useDeviceTier(): DeviceTier {
  return useSyncExternalStore(noopSubscribe, readTier, () => 'medium' as const);
}
