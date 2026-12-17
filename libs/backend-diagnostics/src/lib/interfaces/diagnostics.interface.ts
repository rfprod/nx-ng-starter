import type { Observable } from 'rxjs';

export interface IDiagDataItem {
  name: string;
  value: string | number;
}

export interface IPingResult {
  message: string;
}

export type TDiagData = IDiagDataItem[];

export interface IUserCountEvent {
  event: 'users';
  data: IDiagDataItem[];
}

export interface IDiagnosticsService {
  ping(): IPingResult;

  static(): Observable<TDiagData>;

  dynamic(): TDiagData;
}

const DIAGNOSTIC_EVENTS_PORT_DEFAULT = 8081;
const DIAGNOSTIC_EVENTS_PORT_MAX = 65535;

const raw = process.env['DIAGNOSTIC_EVENTS_PORT'];
let port: number | null = Number(raw);

if (!Number.isInteger(port) || port < 1 || port > DIAGNOSTIC_EVENTS_PORT_MAX) {
  port = null;
}

export const DIAGNOSTIC_EVENTS_PORT = port ?? DIAGNOSTIC_EVENTS_PORT_DEFAULT;
