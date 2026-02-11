/**
 * Configuration Loader
 * Loads YAML/JSON config files for Mission Control
 */

import fs from 'fs';
import path from 'path';
import YAML from 'yaml';
import { MissionControlConfig } from '@grosh/types';
import { getDefaultConfig } from './defaults';

/**
 * Load config from file
 */
export async function loadConfig(filePath: string): Promise<MissionControlConfig> {
  try {
    // Start with defaults
    const config = getDefaultConfig();

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.warn(`[Config] File not found: ${filePath}, using defaults`);
      return config;
    }

    // Read file
    const content = fs.readFileSync(filePath, 'utf-8');

    // Parse based on extension
    let parsed: any;
    const ext = path.extname(filePath).toLowerCase();

    if (ext === '.yaml' || ext === '.yml') {
      parsed = YAML.parse(content);
    } else if (ext === '.json') {
      parsed = JSON.parse(content);
    } else {
      throw new Error(`Unsupported config format: ${ext}`);
    }

    // Merge with defaults
    return mergeConfigs(config, parsed);
  } catch (error) {
    throw new Error(`Failed to load config: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Load config from string (for testing)
 */
export async function loadConfigFromString(
  content: string,
  format: 'yaml' | 'json' = 'yaml'
): Promise<MissionControlConfig> {
  const defaults = getDefaultConfig();
  let parsed: any;

  if (format === 'yaml') {
    parsed = YAML.parse(content);
  } else {
    parsed = JSON.parse(content);
  }

  return mergeConfigs(defaults, parsed);
}

/**
 * Merge configs (user config overrides defaults)
 */
function mergeConfigs(defaults: MissionControlConfig, user: any): MissionControlConfig {
  return {
    theme: {
      ...defaults.theme,
      ...(user.theme || {}),
      colors: {
        ...defaults.theme.colors,
        ...(user.theme?.colors || {}),
      },
    },
    layout: {
      ...defaults.layout,
      ...(user.layout || {}),
      widgets: user.layout?.widgets || defaults.layout.widgets,
    },
    dataSources: {
      ...defaults.dataSources,
      ...(user.dataSources || {}),
    },
    services: {
      ...defaults.services,
      ...(user.services || {}),
    },
    plugins: user.plugins || defaults.plugins,
  };
}

/**
 * Save config to file
 */
export async function saveConfig(config: MissionControlConfig, filePath: string): Promise<void> {
  const content = YAML.stringify(config, { indent: 2 });
  fs.writeFileSync(filePath, content, 'utf-8');
}
