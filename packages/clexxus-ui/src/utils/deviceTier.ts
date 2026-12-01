/**
 * Estimativa do nível do dispositivo para escolher a qualidade 3D.
 * Heurística conservadora: na dúvida, prefere economizar GPU/bateria.
 */
export type DeviceTier = 'low' | 'medium' | 'high';

export interface DeviceInfo {
  cores?: number;
  /** GB (navigator.deviceMemory — só Chromium). */
  memory?: number;
  mobile?: boolean;
  saveData?: boolean;
  renderer?: string;
}

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i;
const STRONG_GPU = /nvidia|geforce|rtx|radeon|apple m\d|apple gpu|arc a\d/i;

export function estimateDeviceTier(info: DeviceInfo): DeviceTier {
  if (info.saveData) return 'low';
  if (info.renderer && SOFTWARE_RENDERER.test(info.renderer)) return 'low';

  let score = 0;
  if ((info.cores ?? 4) >= 8) score += 2;
  else if ((info.cores ?? 4) >= 4) score += 1;
  if (info.memory !== undefined) {
    if (info.memory >= 8) score += 2;
    else if (info.memory >= 4) score += 1;
  } else {
    score += 1; // desconhecido (Safari/Firefox): neutro
  }
  if (info.renderer && STRONG_GPU.test(info.renderer)) score += 1;
  if (info.mobile) score -= 1;

  if (score >= 4) return 'high';
  if (score >= 2) return 'medium';
  return 'low';
}

/** Lê as informações disponíveis no navegador atual. */
export function readDeviceInfo(renderer?: string): DeviceInfo {
  if (typeof navigator === 'undefined') return {};
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
    userAgentData?: { mobile?: boolean };
  };
  const mobile =
    nav.userAgentData?.mobile ??
    (typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches);
  return {
    cores: nav.hardwareConcurrency,
    memory: nav.deviceMemory,
    mobile,
    saveData: nav.connection?.saveData,
    renderer,
  };
}
