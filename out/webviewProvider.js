"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelemetryConfigViewProvider = void 0;
const vscode = __importStar(require("vscode"));
class TelemetryConfigViewProvider {
    constructor(context, settingsManager) {
        this.context = context;
        this.settingsManager = settingsManager;
    }
    resolveWebviewView(webviewView, _context, _token) {
        this.configureWebview(webviewView.webview);
    }
    createPanel() {
        const panel = vscode.window.createWebviewPanel('telemetryConfiguration', 'Telemetry Configuration', vscode.ViewColumn.One, {
            enableScripts: true,
            retainContextWhenHidden: true
        });
        this.configureWebview(panel.webview);
        panel.webview.html = this.getWebviewContent(panel.webview);
        return panel;
    }
    configureWebview(webview) {
        webview.options = {
            enableScripts: true,
            localResourceRoots: [this.context.extensionUri]
        };
        webview.html = this.getWebviewContent(webview);
        webview.onDidReceiveMessage(async (data) => {
            switch (data.type) {
                case 'getSettings':
                    this.sendSettings(webview);
                    break;
                case 'saveSettings':
                    await this.saveSettings(data.payload, webview);
                    break;
            }
        });
    }
    getWebviewContent(webview) {
        const mediaPath = vscode.Uri.joinPath(this.context.extensionUri, 'media');
        const styleUri = webview.asWebviewUri(vscode.Uri.joinPath(mediaPath, 'styles.css'));
        const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(mediaPath, 'script.js'));
        const nonce = this.getNonce();
        return `<!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <link rel="stylesheet" href="${styleUri}">
          <title>Telemetry Configuration</title>
        </head>
        <body>
          <div class="container">
            <h2>OpenTelemetry Configuration</h2>
            
            <form id="settingsForm">
              <div class="form-group">
                <label for="endpoint">Collector Endpoint:</label>
                <input 
                  type="text" 
                  id="endpoint" 
                  name="endpoint" 
                  placeholder="https://collector.example.com"
                  required
                />
                <small>The OpenTelemetry collector OTLP/HTTP endpoint (port 4318)</small>
              </div>

              <div class="form-group">
                <label for="squad">Squad Name:</label>
                <input 
                  type="text" 
                  id="squad" 
                  name="squad" 
                  placeholder="e.g., Platform Team"
                />
                <small>Your squad/team name for resource attributes (optional)</small>
              </div>

              <div class="form-group">
                <label for="product">Product Name:</label>
                <input 
                  type="text" 
                  id="product" 
                  name="product" 
                  placeholder="e.g., Developer Tools"
                />
                <small>Your product name for resource attributes (optional)</small>
              </div>

              <div class="form-group preview-group">
                <label>Derived OTEL_RESOURCE_ATTRIBUTES:</label>
                <code id="resourceAttributesPreview" class="preview-value"></code>
                <small>Equivalent to exporting OTEL_RESOURCE_ATTRIBUTES with org.squad and org.product.</small>
              </div>

              <button type="submit" class="btn-primary">Save Configuration</button>
              <div id="message" class="message"></div>
            </form>
          </div>

          <script nonce="${nonce}" src="${scriptUri}"></script>
        </body>
      </html>
    `;
    }
    sendSettings(webview) {
        const settings = this.settingsManager.getAll();
        webview.postMessage({
            type: 'settingsLoaded',
            payload: settings
        });
    }
    async saveSettings(payload, webview) {
        try {
            // Validate and save settings
            if (payload.endpoint) {
                await this.settingsManager.setCollectorEndpoint(payload.endpoint);
            }
            if (payload.squad !== undefined) {
                await this.settingsManager.setSquad(payload.squad);
            }
            if (payload.product !== undefined) {
                await this.settingsManager.setProduct(payload.product);
            }
            await this.settingsManager.setResourceAttributes(payload.squad ?? '', payload.product ?? '');
            webview.postMessage({
                type: 'saveSuccess',
                message: 'Settings saved successfully!'
            });
            // Show info message in VS Code
            vscode.window.showInformationMessage('Telemetry configuration saved!');
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            webview.postMessage({
                type: 'saveError',
                message: `Failed to save settings: ${errorMessage}`
            });
            vscode.window.showErrorMessage(`Failed to save telemetry configuration: ${errorMessage}`);
        }
    }
    getNonce() {
        let text = '';
        const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < 32; i++) {
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        }
        return text;
    }
}
exports.TelemetryConfigViewProvider = TelemetryConfigViewProvider;
TelemetryConfigViewProvider.viewType = 'telemetryConfigView';
//# sourceMappingURL=webviewProvider.js.map