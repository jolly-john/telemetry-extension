import * as vscode from 'vscode';
import { SettingsManager } from './settingsManager';
import { TelemetryConfigViewProvider } from './webviewProvider';

export function activate(context: vscode.ExtensionContext) {
  console.log('Telemetry Extension is now active');

  // Initialize settings manager
  const settingsManager = new SettingsManager();

  // Register the webview view provider
  const webviewProvider = new TelemetryConfigViewProvider(context, settingsManager);
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      TelemetryConfigViewProvider.viewType,
      webviewProvider
    )
  );

  // Register command to open the telemetry configuration UI in a panel
  const openConfigCommand = vscode.commands.registerCommand('telemetry.configure', () => {
    webviewProvider.createPanel();
  });

  context.subscriptions.push(openConfigCommand);

  // Show a welcome message if this is the first time
  const hasShownWelcome = context.globalState.get<boolean>('telemetry.hasShownWelcome');
  if (!hasShownWelcome) {
    vscode.window.showInformationMessage(
      'OpenTelemetry Telemetry Configuration extension installed. Open the Telemetry Configuration view in the Explorer panel to configure your settings.',
      'Open Settings'
    ).then((selection) => {
      if (selection === 'Open Settings') {
        vscode.commands.executeCommand('telemetry.configure');
      }
    });
    context.globalState.update('telemetry.hasShownWelcome', true);
  }
}

export function deactivate() {
  console.log('Telemetry Extension is now deactivated');
}
