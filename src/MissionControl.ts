/**
 * MissionControl Class
 * Orchestrates data sources, services, and the TUI
 */

import { MissionControlConfig, DashboardData, SystemMetrics } from '@grosh/types';
import { launchTUI } from '@grosh/tui';
import { createDataSourceManager } from './datasources/DataSourceManager';
import { createServiceMonitor } from './services/ServiceMonitor';

export class MissionControl {
  private config: MissionControlConfig;
  private running: boolean = false;
  private dataSourceManager: any;
  private serviceMonitor: any;
  private currentData: DashboardData = {
    metrics: {
      cpu: 0,
      memory: 0,
      disk: 0,
      uptime: 0,
      timestamp: Date.now(),
    },
    services: [],
    alerts: [],
  };

  constructor(config: MissionControlConfig) {
    this.config = config;
  }

  /**
   * Start Mission Control
   */
  async start(): Promise<void> {
    if (this.running) return;
    this.running = true;

    console.log('[MC] Initializing data sources...');
    this.dataSourceManager = createDataSourceManager(this.config.dataSources);

    console.log('[MC] Initializing service monitor...');
    this.serviceMonitor = createServiceMonitor(this.config.services);

    console.log('[MC] Starting TUI...');
    await this.launchDashboard();
  }

  /**
   * Stop Mission Control
   */
  async stop(): Promise<void> {
    this.running = false;
    if (this.dataSourceManager) {
      await this.dataSourceManager.stop();
    }
    if (this.serviceMonitor) {
      await this.serviceMonitor.stop();
    }
  }

  /**
   * Launch the TUI dashboard
   */
  private async launchDashboard(): Promise<void> {
    const updateData = async () => {
      this.currentData = {
        metrics: await this.getMetrics(),
        services: await this.serviceMonitor.getStatus(),
        alerts: this.currentData.alerts,
      };
    };

    // Initial data fetch
    await updateData();

    // Launch TUI with refresh callback
    await launchTUI({
      data: this.currentData,
      theme: this.config.theme,
      layout: this.config.layout,
      onRefresh: updateData,
    });
  }

  /**
   * Get current system metrics
   */
  private async getMetrics(): Promise<SystemMetrics> {
    // This would call actual system monitoring in production
    return {
      cpu: Math.random() * 100,
      memory: Math.random() * 100,
      disk: Math.random() * 100,
      uptime: process.uptime(),
      timestamp: Date.now(),
    };
  }
}
