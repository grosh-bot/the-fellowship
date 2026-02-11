/**
 * DataSourceManager
 * Manages multiple data sources for the dashboard
 */

import { DataSourceConfig } from '@grosh/types';

interface DataSource {
  name: string;
  config: DataSourceConfig;
  fetch: () => Promise<any>;
  stop: () => Promise<void>;
}

export class DataSourceManager {
  private dataSources: Map<string, DataSource> = new Map();
  private running: boolean = false;

  /**
   * Register a data source
   */
  register(name: string, source: DataSource): void {
    this.dataSources.set(name, source);
  }

  /**
   * Start all data sources
   */
  async start(): Promise<void> {
    this.running = true;
    console.log(`[DataSourceManager] Started ${this.dataSources.size} data sources`);
  }

  /**
   * Stop all data sources
   */
  async stop(): Promise<void> {
    this.running = false;
    for (const source of this.dataSources.values()) {
      await source.stop();
    }
  }

  /**
   * Fetch data from a specific source
   */
  async fetch(name: string): Promise<any> {
    const source = this.dataSources.get(name);
    if (!source) throw new Error(`Data source not found: ${name}`);
    return source.fetch();
  }

  /**
   * Fetch from all sources
   */
  async fetchAll(): Promise<Record<string, any>> {
    const results: Record<string, any> = {};
    for (const [name, source] of this.dataSources) {
      try {
        results[name] = await source.fetch();
      } catch (error) {
        console.error(`[DataSourceManager] Error fetching ${name}:`, error);
      }
    }
    return results;
  }

  /**
   * Check if manager is running
   */
  isRunning(): boolean {
    return this.running;
  }
}

/**
 * Create a DataSourceManager from config
 */
export function createDataSourceManager(configs: Record<string, DataSourceConfig>): DataSourceManager {
  const manager = new DataSourceManager();

  for (const [name, config] of Object.entries(configs)) {
    const source: DataSource = {
      name,
      config,
      fetch: async () => {
        // In production, this would actually fetch from the data source
        return { name, timestamp: Date.now() };
      },
      stop: async () => {
        // Cleanup
      },
    };
    manager.register(name, source);
  }

  return manager;
}
