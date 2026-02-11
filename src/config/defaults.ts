/**
 * Default Configuration
 * Fallback config when no custom config is provided
 */

import { MissionControlConfig, DEFAULT_THEME } from '@grosh/types';

export function getDefaultConfig(): MissionControlConfig {
  return {
    theme: DEFAULT_THEME,
    layout: {
      grid: {
        width: 120,
        height: 40,
      },
      widgets: [
        {
          id: 'metrics',
          type: 'metrics',
          position: {
            row: 0,
            col: 0,
            height: 10,
            width: 60,
          },
        },
        {
          id: 'services',
          type: 'services',
          position: {
            row: 0,
            col: 60,
            height: 10,
            width: 60,
          },
        },
        {
          id: 'alerts',
          type: 'alerts',
          position: {
            row: 10,
            col: 0,
            height: 30,
            width: 120,
          },
        },
      ],
    },
    dataSources: {
      system: {
        type: 'local',
        interval: 1000,
        command: 'ps aux | head -20',
        parser: 'custom',
      },
    },
    services: {
      example_service: {
        name: 'Example Service',
        healthCheck: {
          endpoint: 'http://localhost:3000/health',
          interval: 5000,
          timeout: 5000,
        },
      },
    },
    plugins: [],
  };
}
