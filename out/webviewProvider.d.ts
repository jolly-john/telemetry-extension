import * as vscode from 'vscode';
import { SettingsManager } from './settingsManager';
export declare class TelemetryConfigViewProvider implements vscode.WebviewViewProvider {
    private readonly context;
    private readonly settingsManager;
    static readonly viewType = "telemetryConfigView";
    constructor(context: vscode.ExtensionContext, settingsManager: SettingsManager);
    resolveWebviewView(webviewView: vscode.WebviewView, _context: vscode.WebviewViewResolveContext, _token: vscode.CancellationToken): void;
    createPanel(): vscode.WebviewPanel;
    private configureWebview;
    private getWebviewContent;
    private sendSettings;
    private saveSettings;
    private getNonce;
}
//# sourceMappingURL=webviewProvider.d.ts.map