#!/usr/bin/env node

/**
 * Mission Control CLI
 * Main entry point for the dashboard orchestration system
 */

import { MissionControl } from './MissionControl';
import { loadConfig } from './config/loader';
import path from 'path';

const CONFIG_PATH = process.env.MC_CONFIG || path.join(process.cwd(), 'mission-control.yaml');

async function main() {
  try {
    console.log('[Mission Control] Starting...');
    console.log(`[Mission Control] Loading config from: ${CONFIG_PATH}`);

    // Load configuration
    const config = await loadConfig(CONFIG_PATH);

    // Create and start Mission Control
    const mc = new MissionControl(config);
    await mc.start();

    // Handle graceful shutdown
    process.on('SIGINT', async () => {
      console.log('[Mission Control] Shutting down...');
      await mc.stop();
      process.exit(0);
    });
  } catch (error) {
    console.error('[Mission Control] Error:', error);
    process.exit(1);
  }
}

main();
