export interface VectorClock {
  [clientId: string]: number;
}

export interface VersionedAction {
  id: string;
  type: string;
  payload: any;
  version: VectorClock;
  timestamp: number;
  clientId: string;
}

export function createAction(
  type: string,
  payload: any,
  clientId: string
): VersionedAction {
  return {
    id: Math.random().toString(),
    type,
    payload,
    version: {},
    timestamp: Date.now(),
    clientId
  };
}

export function mergeVersions(v1: VectorClock, v2: VectorClock): VectorClock {
  const result = v1;
  Object.keys(v2).forEach(key => {
    result[key] = Math.max(result[key] || 0, v2[key]);
  });
  return result;
}