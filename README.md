# OpenTelemetry Telemetry Configuration Extension

Configure OpenTelemetry collector settings directly from VS Code.

## Features

- **Easy Configuration UI**: Simple form to set your OpenTelemetry collector endpoint and resource attributes
- **Persistent Settings**: Your configuration is saved in `.vscode/settings.json` and persists across sessions
- **Squad & Product Tracking**: Add custom resource attributes to identify your team and product in telemetry
- **Derived OTEL Resource Attributes**: The extension builds the equivalent `OTEL_RESOURCE_ATTRIBUTES` value for you, for example `export OTEL_RESOURCE_ATTRIBUTES="org.squad=Payments,org.product=Risk"`
- **Validation**: Built-in URL validation to ensure your collector endpoint is properly formatted
- **Default Endpoint**: Pre-configured with a sensible default endpoint

## Quick Start

If you want the same telemetry settings in a WSL shell, run:

```bash
source ./wsl-setup-otel.sh
```

The script will prompt you to confirm or change the collector endpoint, squad name, and product name, then export:

- `OTEL_EXPORTER_OTLP_ENDPOINT`
- `OTEL_EXPORTER_OTLP_PROTOCOL`
- `OTEL_RESOURCE_ATTRIBUTES`

## Installation

1. Open the workspace where you want to use this extension
2. Install the extension:
   - From VS Code: Open Command Palette (`Ctrl+Shift+P`), type "Install from VSIX", and select the `.vsix` file
   - Or copy the extension folder to your VS Code extensions directory

## Usage

### Opening the Configuration Panel

1. Open the **Explorer** panel (Ctrl+Shift+E)
2. Look for **Telemetry Configuration** in the Explorer sidebar
3. Click to expand and view the configuration form

Alternatively:
- Open Command Palette (`Ctrl+Shift+P`)
- Type "Configure OpenTelemetry Telemetry"
- Press Enter

### Configuring Settings

The configuration panel shows three fields:

| Field | Description | Example | Required |
|-------|-------------|---------|----------|
| **Collector Endpoint** | The OpenTelemetry OTLP/HTTP endpoint (typically port 4318) | `https://collector.example.com` or `http://localhost:4318` | ✓ Yes |
| **Squad Name** | Your team/squad name for telemetry resource attributes | `Platform Team` | No |
| **Product Name** | Your product name for telemetry resource attributes | `Developer Tools` | No |

1. Fill in your collector endpoint (required)
2. Optionally add your squad and product names
3. Click **Save Configuration**
4. You should see a success message confirming the settings were saved
5. The derived `OTEL_RESOURCE_ATTRIBUTES` preview updates automatically

### Settings Storage

Your settings are saved in `.vscode/settings.json` under the `telemetry` namespace:

```json
{
  "telemetry.otelCollectorEndpoint": "https://collector.example.com",
  "telemetry.resourceAttributes.squad": "Your Squad Name",
  "telemetry.resourceAttributes.product": "Your Product Name",
  "telemetry.otelResourceAttributes": "org.squad=Your Squad Name,org.product=Your Product Name"
}
```

Because settings are stored in `.vscode/settings.json`, they are **workspace-scoped** and can be committed to your repository to share with your team.

## Default Values

- **Collector Endpoint**: `https://collectorv2.purpleocean-eb978143.uksouth.azurecontainerapps.io`
- **Squad Name**: Empty (optional)
- **Product Name**: Empty (optional)

## How It Works

This extension provides a UI for managing telemetry configuration settings that can be consumed by:
- VS Code's built-in telemetry system
- Other extensions that read the telemetry configuration
- External processes that read the `.vscode/settings.json` file

The extension also stores the derived `telemetry.otelResourceAttributes` value so other tools can use the same resource attributes string without recomputing it.

## Validation

- **Collector Endpoint**: Must be a valid URL (starting with `http://` or `https://`) or a valid hostname with optional port
  - Valid: `https://collector.example.com`, `http://localhost:4318`, `collector.example.com:4318`
  - Invalid: `collector` (too short), `example.com:999999` (invalid port)

If you enter an invalid endpoint, you'll see an error message and the settings won't be saved.

## Troubleshooting

### Settings aren't showing in the form
- Check that you have a workspace open (not just a single file)
- The settings are stored at the workspace level, not globally

### Can't save settings
- Ensure the collector endpoint is valid
- Check that VS Code has write permissions to `.vscode/settings.json`
- Look for error messages in the panel

### Extension doesn't appear in Explorer
- Try reloading VS Code (Ctrl+R on Linux/Windows, Cmd+R on Mac)
- Check that the extension is properly installed

## Development

### Build the extension

```bash
npm install
npm run compile
```

### Watch mode (auto-compile on file changes)

```bash
npm run watch
```

### Run in debug mode

1. Press `F5` in VS Code (requires VS Code Extension Development Host to be available)
2. A new VS Code window opens with the extension loaded
3. Open a workspace and test the telemetry configuration UI

### WSL environment setup script

If you want the same telemetry settings in a WSL shell, use the helper script in the repo root:

```bash
source ./wsl-setup-otel.sh
```

The script prompts for the collector endpoint, squad name, and product name, then exports:

- `OTEL_EXPORTER_OTLP_ENDPOINT`
- `OTEL_EXPORTER_OTLP_PROTOCOL`
- `OTEL_RESOURCE_ATTRIBUTES`

It uses the same default collector endpoint as the extension and builds `OTEL_RESOURCE_ATTRIBUTES` in the form `org.squad=...,org.product=...`.

### Package as VSIX

```bash
npm install -g @vscode/vsce
vsce package
```

This creates a `.vsix` file that can be distributed and installed.

## License

MIT
