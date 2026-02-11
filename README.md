# 🎯 Mission Control - Dashboard Orchestration System

Configuration and orchestration system for Grosh TUI. Manages data sources, services, and provides CLI interface.

## Features

- 🎛️ **Configuration-driven**: YAML/JSON config files
- 📊 **Data Sources**: Multiple data source types (local, remote, custom)
- 👁️ **Service Monitoring**: Health checks and status tracking
- 🎨 **Theme Support**: Via Grosh TUI integration
- 🔌 **Plugin System**: Extensible plugin architecture
- 📦 **CLI**: Ready-to-use command-line interface

## Installation

```bash
# From workspace
npm install @grosh/mission-control

# Or globally
npm install -g @grosh/mission-control
```

## Quick Start

### 1. Create Config File

```yaml
# mission-control.yaml
theme:
  colors:
    primary: '#00ff00'
    secondary: '#00ccff'
    accent: '#ff00ff'
    background: '#000000'
    foreground: '#00ff00'
    error: '#ff0000'
    warning: '#ffaa00'
    success: '#00ff00'

dataSources:
  system:
    type: local
    interval: 1000
    command: 'ps aux'
    parser: custom

services:
  api:
    name: API Server
    healthCheck:
      endpoint: 'http://localhost:3000/health'
      interval: 5000
      timeout: 5000
```

### 2. Run Mission Control

```bash
# Using default config
mission-control

# Using custom config
MC_CONFIG=./my-config.yaml mission-control

# Or programmatically
import { MissionControl, loadConfig } from '@grosh/mission-control';

const config = await loadConfig('./mission-control.yaml');
const mc = new MissionControl(config);
await mc.start();
```

## Configuration

### Theme

Configure the dashboard appearance:

```yaml
theme:
  colors:
    primary: '#00ff00'      # Primary color
    secondary: '#00ccff'    # Secondary color
    accent: '#ff00ff'       # Accent color
    background: '#000000'   # Background
    foreground: '#00ff00'   # Text color
    error: '#ff0000'        # Error state
    warning: '#ffaa00'      # Warning state
    success: '#00ff00'      # Success state
```

### Layout

Define dashboard layout:

```yaml
layout:
  grid:
    width: 120
    height: 40
  widgets:
    - id: metrics
      type: metrics
      position:
        row: 0
        col: 0
        height: 10
        width: 60
    - id: services
      type: services
      position:
        row: 0
        col: 60
        height: 10
        width: 60
```

### Data Sources

Configure data sources:

```yaml
dataSources:
  system:
    type: local                    # local, remote, custom
    interval: 1000                 # Update interval (ms)
    command: 'ps aux'              # For local type
    parser: custom                 # json, csv, custom

  api:
    type: remote
    interval: 5000
    url: 'http://api.local/metrics'
    parser: json
```

### Services

Monitor services:

```yaml
services:
  api_server:
    name: API Server
    healthCheck:
      endpoint: 'http://localhost:3000/health'
      interval: 5000                 # Check interval (ms)
      timeout: 5000                  # Request timeout (ms)
    restartPolicy:
      maxRetries: 3
      backoffMs: 1000
```

## API

### MissionControl Class

```typescript
import { MissionControl, loadConfig } from '@grosh/mission-control';

// Load configuration
const config = await loadConfig('./mission-control.yaml');

// Create instance
const mc = new MissionControl(config);

// Start (launches TUI)
await mc.start();

// Stop gracefully
await mc.stop();
```

### Configuration Loader

```typescript
import { 
  loadConfig, 
  loadConfigFromString, 
  saveConfig,
  getDefaultConfig 
} from '@grosh/mission-control/config';

// Load from file
const config = await loadConfig('./config.yaml');

// Load from string
const config = await loadConfigFromString(yamlString, 'yaml');

// Get defaults
const defaults = getDefaultConfig();

// Save config
await saveConfig(config, './config.yaml');
```

### Data Source Manager

```typescript
import { createDataSourceManager } from '@grosh/mission-control/datasources';

const manager = createDataSourceManager(dataSources);
await manager.start();

const data = await manager.fetch('system');
const allData = await manager.fetchAll();

await manager.stop();
```

## Environment Variables

```bash
# Path to config file
MC_CONFIG=./mission-control.yaml

# Log level
LOG_LEVEL=info

# Theme (cyberpunk, dark, light, hacker, neon)
THEME=cyberpunk

# Debug mode
DEBUG=false
```

## CLI

```bash
# Start Mission Control
mission-control

# With custom config
mission-control --config ./my-config.yaml

# Show help
mission-control --help

# Version
mission-control --version
```

## Development

```bash
# Install dependencies
bun install

# Dev mode
bun run dev

# Build
bun run build

# Type checking
bun run typecheck

# Tests
bun run test
```

## Architecture

```
src/
├── cli.ts                  # CLI entry point
├── MissionControl.ts       # Main orchestrator
├── config/
│   ├── loader.ts          # Config loading
│   ├── defaults.ts        # Default config
│   └── index.ts           # Exports
├── datasources/
│   ├── DataSourceManager.ts
│   └── index.ts
└── services/
    ├── ServiceMonitor.ts
    └── index.ts
```

## Integration with Grosh TUI

Mission Control integrates grosh-tui for rendering:

```typescript
import { launchTUI } from '@grosh/tui';

// In MissionControl.launchDashboard()
await launchTUI({
  data: currentData,
  theme: config.theme,
  layout: config.layout,
  onRefresh: updateData,
});
```

## Plugin System (Future)

```yaml
plugins:
  - './plugins/custom-widget.js'
  - '@myorg/plugin-analytics'
```

## Best Practices

1. **Use workspace monorepo**: Develop grosh-tui and mission-control together
2. **Config in git**: Version control your mission-control.yaml
3. **.env for secrets**: Use .env for sensitive data, not config files
4. **Type safety**: Use TypeScript for custom plugins
5. **Error handling**: Always handle data source failures gracefully

## License

MIT
