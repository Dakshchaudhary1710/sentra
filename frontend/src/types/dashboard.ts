export interface DashboardOverview {
  totalMonitors: number;
  operational: number;
  down: number;
  avgLatencyMs: number;
  overallUptimePct: number;

  activeMonitors: number;
  pausedMonitors: number;
}

export interface ResponseTimePoint {
  timestamp: string;
  responseTimeMs: number;
}

export interface RecentIncident {
  _id: string;
  monitorName: string;
  cause: string;
  status: 'detected' | 'investigating' | 'resolved';
  startedAt: string;
  failureCount: number;
}

export interface DashboardData {
  overview: DashboardOverview;
  responseTimeHistory: ResponseTimePoint[];
  recentIncidents: RecentIncident[];
}