# Plan: VS Code OpenTelemetry Configuration Extension

## TL;DR

Build a VS Code extension that provides a configuration UI for OpenTelemetry telemetry settings. Users will enter the collector endpoint, squad name, and product name through a webview panel. The extension stores these settings in `.vscode/settings.json` (workspace-scoped) and exposes them as custom VS Code settings keys, allowing VS Code's built-in telemetry to be configured to send to the specified OTEL collector with custom resource attributes.

**Recommended approach:** Use a webview-based configuration panel (accessible via Explorer sidebar or command palette) with simple form inputs. Store settings as VS Code configuration keys. The extension will manage default values and validation.

---

## Steps

### Phase 1: Project Setup
1. Initialize VS Code extension project using Yeoman generator (`yo code`)
   - Choose TypeScript template
   - Set up project structure with src/, out/, and media/ directories

2. Configure package.json with:
   - Extension metadata (name: `telemetry-extension`, description)
   - Activation events for the extension
   - Contributions (commands, configuration schema)
   - Dependencies: `vscode` API

### Phase 2: Settings Schema & Configuration
3. Define VS Code configuration schema in package.json `contributes.configuration`:
   - `telemetry.otelCollectorEndpoint` (string, default: `https://collectorv2.purpleocean-eb978143.uksouth.azurecontainerapps.io`)
   - `telemetry.resourceAttributes.squad` (string, default: empty)
   - `telemetry.resourceAttributes.product` (string, default: empty)
   - Scope: workspace (so `.vscode/settings.json` is modified, not user settings)

4. Create a settings manager module (`src/settingsManager.ts`):
   - Functions to read/write each setting
   - Validation logic (endpoint must be valid URL format)
   - Default value handling

### Phase 3: Configuration UI (Webview)
5. Create webview media files in `media/`:
   - `index.html` — simple form with three input fields
   - `styles.css` — basic styling
   - `script.js` — form event handlers and communication with extension

6. Create webview provider (`src/webviewProvider.ts`):
   - Implement `WebviewViewProvider` interface
   - Load current settings and display in form
   - Handle form submissions from webview
   - Display success/error messages

### Phase 4: Extension Main Logic
7. Implement main extension file (`src/extension.ts`):
   - Activate extension on VS Code startup
   - Register command to open configuration panel (`telemetry.configure`)
   - Initialize settings manager
   - Wire up webview provider

8. Create command handler:
   - Opens or focuses the configuration panel when user runs `Configure OpenTelemetry Telemetry` command

### Phase 5: Settings Persistence & Export
9. Implement settings persistence:
   - When form is submitted, use `vscode.workspace.getConfiguration()` API to write to workspace settings
   - Automatically creates `.vscode/settings.json` if it doesn't exist
   - Settings are scoped to workspace only

10. (Optional but recommended) Create a settings export function:
    - Provide a command to export current settings as environment variable declarations (for local testing)
    - Format: `export OTEL_EXPORTER_OTLP_ENDPOINT=<endpoint>` etc.

### Phase 6: Build & Package
11. Compile TypeScript to JavaScript (`npm run compile`)

12. (Optional for distribution) Package as VSIX:
    - Use `vsce package` to create installable extension
    - Can be published to VS Code Marketplace or shared locally

### Phase 7: Testing & Documentation
13. Create basic README.md:
    - Feature overview
    - Installation instructions
    - How to use (open Explorer sidebar or Command Palette → "Configure OpenTelemetry Telemetry")
    - Settings explanation

14. Manual testing checklist:
    - Launch extension in debug mode (`F5`)
    - Open configuration panel
    - Enter endpoint, squad, and product values
    - Verify settings are written to `.vscode/settings.json`
    - Verify default endpoint is shown on first load
    - Verify persistence (reload window and check values still exist)
    - Test with empty values (should be allowed)
    - Test with invalid endpoint (show validation error)

---

## Relevant Files

All files created in `/home/jometzg/telemetry-extension/`:

- `package.json` — Extension manifest, configuration schema, commands
- `tsconfig.json` — TypeScript configuration
- `src/extension.ts` — Main entry point and activation logic
- `src/settingsManager.ts` — Settings read/write with validation
- `src/webviewProvider.ts` — Webview implementation
- `media/styles.css` — UI styling
- `media/script.js` — UI interaction and webview message handling
- `README.md` — User documentation
- `.vscodeignore` — Files to exclude from packaged extension

---

## Verification

1. **Settings Created Correctly**: After entering values in the UI and submitting, verify `.vscode/settings.json` contains the expected keys:
   ```json
   {
     "telemetry.otelCollectorEndpoint": "...",
     "telemetry.resourceAttributes.squad": "...",
     "telemetry.resourceAttributes.product": "..."
   }
   ```

2. **Persistence Verification**: Reload the VS Code window (Ctrl+R) and confirm the values persist in the UI

3. **Default Values**: First launch should show the default endpoint (`https://collectorv2.purpleocean-eb978143.uksouth.azurecontainerapps.io`)

4. **Validation**: Attempt to enter an invalid endpoint URL and confirm error message is displayed

5. **Command Discovery**: Open Command Palette and search for "Configure OpenTelemetry" to confirm the command is registered

6. **Scope Verification**: Confirm that settings are written to `.vscode/settings.json` (workspace-scoped), not to user settings

---

## Decisions

- **Workspace-scoped settings**: Settings are stored in `.vscode/settings.json` so they're shared with the team (can be committed to git)
- **Webview-based UI**: Provides a dedicated, user-friendly configuration panel rather than requiring users to edit raw JSON settings
- **View Provider Pattern**: Uses VS Code's WebviewViewProvider to show the UI in the Explorer sidebar, making it always accessible
- **No environment variable export in core**: The extension stores settings in VS Code; other tools can read `.vscode/settings.json` to extract values. Environment variable export can be added later if needed.
- **Validation at submission**: Form validation happens when user submits, providing immediate feedback
- **Simple form UI**: Three input fields without complex validation, focusing on core functionality first

---

## Further Considerations

1. **Future Enhancement - Environment Variable Export**
   - Once core functionality is working, a follow-up feature could add a command to export settings as shell script (`export OTEL_...`)
   - This would help when running external processes that need these variables

2. **Future Enhancement - Multiple Configuration Profiles**
   - Could add ability to save/load multiple named profiles (e.g., "dev", "staging", "prod")
   - Store as an array in settings with a "selected profile" indicator

3. **Documentation for Integration**
   - After extension is built, you may want to document how other extensions can read these settings via `vscode.workspace.getConfiguration('telemetry')` to consume the OTEL endpoint configuration

4. **Future Enhancement - Telemetry Export Command**
   - Add a command that exports the current telemetry settings as environment variable declarations
   - Users can then source this file or use it to configure external processes
   - Example output: `OTEL_EXPORTER_OTLP_ENDPOINT=https://...` etc.
I'll create a comprehensive plan for building this VS Code extension. Let me start by discovering what's currently in the workspace and understanding the telemetry requirements from the referenced repo.  

Discover telemetry configuration requirements

Read [](file:///home/jometzg/telemetry-extension)

Searched jometzg/copilot-usage-dashboard for "OTEL_ environment variables", no results

Searched jometzg/copilot-usage-dashboard for "OTEL_EXPORTER_OTLP_ENDPOINT collector", no results

Searched jometzg/copilot-usage-dashboard for "OTEL_RESOURCE_ATTRIBUTES", no results

Searched jometzg/copilot-usage-dashboard for ".env telemetry configuration", no results

Searched jometzg/copilot-usage-dashboard for "telemetry opentelemetry collector", no results

Searched jometzg/copilot-usage-dashboard for "environment setup configuration README", no results

Searched jometzg/copilot-usage-dashboard for "package.json dependencies", no results

Searched jometzg/copilot-usage-dashboard for "extension:md OR extension:env OR extension:yaml", no results

Searched jometzg/copilot-usage-dashboard for "otel collector endpoint config", no results

Searched jometzg/copilot-usage-dashboard for "OpenTelemetry environment variables configuration OTEL_EXPORTER_OTLP_ENDPOINT OTEL_RESOURCE_ATTRIBUTES collector setup", 64 results

Searched jometzg/copilot-usage-dashboard for "config.yaml OpenTelemetry receiver exporter processors OTLP resource attributes", 64 results

Now let me ask a few clarifying questions to finalize the plan: 

Analyzing your answers...

Perfect! I now have all the information needed. Let me create a comprehensive plan for your VS Code extension. 

Created memory file [](file:///home/jometzg/.vscode-server/data/User/workspaceStorage/2c56a4d6c15b730c5b425c3e8977cc94/GitHub.copilot-chat/memory-tool/memories/ODU0MDc2OTMtNjZkOC00MjJhLWEzMmItOWIxNzZkNzgxY2Fi/plan.md)

## Plan: VS Code OpenTelemetry Configuration Extension

**TL;DR**: Build a VS Code extension with a webview-based configuration UI where users enter the OTEL collector endpoint, squad name, and product name. Settings are stored in `.vscode/settings.json` (workspace-scoped) as VS Code configuration keys with a default endpoint of `collectorv2.purpleocean-eb978143.uksouth.azurecontainerapps.io`. The settings can then be consumed by VS Code's telemetry system.

---

### Steps

**Phase 1: Project Setup**
1. Initialize VS Code extension project using Yeoman generator (`yo code`) with TypeScript template
2. Configure `package.json` with extension metadata, activation events, and contributions

**Phase 2: Settings Schema & Configuration**
3. Define three VS Code configuration keys in `package.json`:
   - `telemetry.otelCollectorEndpoint` (default: `https://collectorv2.purpleocean-eb978143.uksouth.azurecontainerapps.io`)
   - `telemetry.resourceAttributes.squad` (default: empty)
   - `telemetry.resourceAttributes.product` (default: empty)
4. Create `src/settingsManager.ts` — module for reading/writing settings with validation

**Phase 3: Configuration UI (Webview)**
5. Create webview media files: `media/index.html` (form), `media/styles.css` (styling), `media/script.js` (interactions)
6. Create `src/webviewProvider.ts` — implements `WebviewViewProvider` to display and manage the form

**Phase 4: Extension Main Logic**
7. Implement `src/extension.ts` — activates extension, registers command `telemetry.configure` to open configuration panel
8. Wire up webview provider and settings manager

**Phase 5: Settings Persistence**
9. Implement form submission handler that writes to `.vscode/settings.json` using VS Code's workspace configuration API
   - Creates `.vscode/settings.json` if it doesn't exist
   - All settings are workspace-scoped

**Phase 6: Build & Package**
10. Compile TypeScript (`npm run compile`)
11. (Optional) Package as VSIX with `vsce package`

**Phase 7: Testing & Documentation**
12. Create `README.md` with installation and usage instructions
13. Manual testing: launch in debug mode, verify settings persistence, test validation, confirm `.vscode/settings.json` is updated

---

### Relevant Files

- `package.json` — Configuration schema, commands, metadata
- `src/extension.ts` — Main entry point
- `src/settingsManager.ts` — Settings read/write with validation
- `src/webviewProvider.ts` — Webview implementation
- `media/index.html`, `media/styles.css`, `media/script.js` — UI
- `README.md` — Documentation

---

### Verification

1. **Settings file created**: After submitting form, `.vscode/settings.json` contains the three keys
2. **Persistence**: Reload window (Ctrl+R) and values remain in UI
3. **Defaults work**: First launch shows default endpoint
4. **Validation**: Invalid endpoint shows error message
5. **Command registered**: "Configure OpenTelemetry" appears in Command Palette
6. **Workspace-scoped**: Settings go to `.vscode/settings.json`, not user global settings

---

### Key Decisions

- **Workspace-scoped settings** — allows settings to be committed to git and shared with team
- **Webview-based UI** — user-friendly dedicated panel (no need to edit JSON)
- **No automatic environment variable export** — settings are stored in VS Code; external tools can read `.vscode/settings.json` as needed
- **Simple validation on submit** — immediate feedback when settings are submitted

---

**Ready to proceed with implementation?** Once you approve, the extension scaffolding and code can be generated.