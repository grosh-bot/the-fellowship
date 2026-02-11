/**
 * ServiceMonitor
 * Monitors health and status of configured services
 */

import { ServiceConfig, ServiceStatus } from '@grosh/types';

interface MonitoredService extends ServiceConfig {
  currentStatus?: 'running' | 'stopped' | 'error';
  restarts?: number;
  lastCheck?: number;
}

export class ServiceMonitor {
  private services: Map<string, MonitoredService> = new Map();
  private running: boolean = false;
  private checkInterval?: NodeJS.Timer;

  constructor(configs: Record<string, ServiceConfig>) {
    for (const [name, config] of Object.entries(configs)) {
      this.services.set(name, {
        ...config,
        currentStatus: 'stopped',
        restarts: 0,
      });
    }
  }

  /**
   * Start monitoring services
   */
  async start(): Promise<void> {
    this.running = true;
    console.log(`[ServiceMonitor] Monitoring ${this.services.size} services`);

    // Check periodically
    this.checkInterval = setInterval(() => {
      this.checkAllServices();
    }, 5000);
  }

  /**
   * Stop monitoring services
   */
  async stop(): Promise<void> {
    this.running = false;
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
    }
  }

  /**
   * Check health of all services
   */
  private async checkAllServices(): Promise<void> {
    for (const [name, service] of this.services) {
      if (!service.healthCheck) {
        service.currentStatus = 'running';
        continue;
      }

      try {
        const response = await fetch(service.healthCheck.endpoint, {
          signal: AbortSignal.timeout(service.healthCheck.timeout),
        });

        service.currentStatus = response.ok ? 'running' : 'error';
      } catch (error) {
        service.currentStatus = 'error';
      }

      service.lastCheck = Date.now();
    }
  }

  /**
   * Get status of all services
   */
  async getStatus(): Promise<ServiceStatus[]> {
    const statuses: ServiceStatus[] = [];

    for (const [name, service] of this.services) {
      statuses.push({
        name: service.name || name,
        status: service.currentStatus || 'stopped',
        restarts: service.restarts,
      });
    }

    return statuses;
  }

  /**
   * Check if monitor is running
   */
  isRunning(): boolean {
    return this.running;
  }
}

/**
 * Create a ServiceMonitor from config
 */
export function createServiceMonitor(configs: Record<string, ServiceConfig>): ServiceMonitor {
  return new ServiceMonitor(configs);
}
