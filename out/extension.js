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
exports.deactivate = exports.activate = void 0;
const vscode = __importStar(require("vscode"));
const settingsManager_1 = require("./settingsManager");
const webviewProvider_1 = require("./webviewProvider");
function activate(context) {
    console.log('Telemetry Extension is now active');
    // Initialize settings manager
    const settingsManager = new settingsManager_1.SettingsManager();
    // Register the webview view provider
    const webviewProvider = new webviewProvider_1.TelemetryConfigViewProvider(context, settingsManager);
    context.subscriptions.push(vscode.window.registerWebviewViewProvider(webviewProvider_1.TelemetryConfigViewProvider.viewType, webviewProvider));
    // Register command to open the telemetry configuration UI in a panel
    const openConfigCommand = vscode.commands.registerCommand('telemetry.configure', () => {
        webviewProvider.createPanel();
    });
    context.subscriptions.push(openConfigCommand);
    // Show a welcome message if this is the first time
    const hasShownWelcome = context.globalState.get('telemetry.hasShownWelcome');
    if (!hasShownWelcome) {
        vscode.window.showInformationMessage('OpenTelemetry Telemetry Configuration extension installed. Open the Telemetry Configuration view in the Explorer panel to configure your settings.', 'Open Settings').then((selection) => {
            if (selection === 'Open Settings') {
                vscode.commands.executeCommand('telemetry.configure');
            }
        });
        context.globalState.update('telemetry.hasShownWelcome', true);
    }
}
exports.activate = activate;
function deactivate() {
    console.log('Telemetry Extension is now deactivated');
}
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map