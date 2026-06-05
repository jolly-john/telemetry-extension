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
exports.SettingsManager = void 0;
const vscode = __importStar(require("vscode"));
class SettingsManager {
    constructor() {
        this.config = vscode.workspace.getConfiguration('telemetry');
    }
    /**
     * Get the OTEL collector endpoint
     */
    getCollectorEndpoint() {
        return this.config.get('otelCollectorEndpoint') || SettingsManager.defaultCollectorEndpoint;
    }
    /**
     * Set the OTEL collector endpoint
     */
    async setCollectorEndpoint(endpoint) {
        // Validate endpoint format (basic URL validation)
        if (!this.isValidUrl(endpoint)) {
            throw new Error('Invalid endpoint URL format');
        }
        await this.config.update('otelCollectorEndpoint', endpoint, vscode.ConfigurationTarget.Workspace);
    }
    /**
     * Get the squad resource attribute
     */
    getSquad() {
        return this.config.get('resourceAttributes.squad') || '';
    }
    /**
     * Set the squad resource attribute
     */
    async setSquad(squad) {
        await this.config.update('resourceAttributes.squad', squad, vscode.ConfigurationTarget.Workspace);
    }
    /**
     * Get the product resource attribute
     */
    getProduct() {
        return this.config.get('resourceAttributes.product') || '';
    }
    /**
     * Set the product resource attribute
     */
    async setProduct(product) {
        await this.config.update('resourceAttributes.product', product, vscode.ConfigurationTarget.Workspace);
    }
    /**
     * Get the derived OTEL_RESOURCE_ATTRIBUTES value.
     */
    getResourceAttributes() {
        return this.config.get('otelResourceAttributes') || this.buildResourceAttributes(this.getSquad(), this.getProduct());
    }
    /**
     * Persist the derived OTEL_RESOURCE_ATTRIBUTES value.
     */
    async setResourceAttributes(squad, product) {
        const resourceAttributes = this.buildResourceAttributes(squad, product);
        await this.config.update('otelResourceAttributes', resourceAttributes, vscode.ConfigurationTarget.Workspace);
    }
    /**
     * Get all settings as an object
     */
    getAll() {
        return {
            endpoint: this.getCollectorEndpoint(),
            squad: this.getSquad(),
            product: this.getProduct(),
            resourceAttributes: this.getResourceAttributes(),
            resourceAttributesExport: this.getResourceAttributesExport()
        };
    }
    /**
     * Build the OTEL_RESOURCE_ATTRIBUTES string from the current squad/product values.
     */
    getResourceAttributesExport() {
        const resourceAttributes = this.getResourceAttributes();
        return resourceAttributes ? `export OTEL_RESOURCE_ATTRIBUTES="${resourceAttributes}"` : 'export OTEL_RESOURCE_ATTRIBUTES=""';
    }
    /**
     * Validate URL format
     */
    isValidUrl(url) {
        try {
            // Allow URLs with http, https, or just a hostname/IP with port
            if (url.startsWith('http://') || url.startsWith('https://')) {
                new URL(url);
                return true;
            }
            // Allow plain hostnames with optional port (for local development)
            if (/^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\:[0-9]+)?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(url)) {
                return true;
            }
            return false;
        }
        catch {
            return false;
        }
    }
    buildResourceAttributes(squad, product) {
        const attributes = [];
        if (squad.trim()) {
            attributes.push(`org.squad=${this.escapeResourceAttributeValue(squad.trim())}`);
        }
        if (product.trim()) {
            attributes.push(`org.product=${this.escapeResourceAttributeValue(product.trim())}`);
        }
        return attributes.join(',');
    }
    escapeResourceAttributeValue(value) {
        return value.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/"/g, '\\"');
    }
}
exports.SettingsManager = SettingsManager;
SettingsManager.defaultCollectorEndpoint = 'https://collectorv2.purpleocean-eb978143.uksouth.azurecontainerapps.io';
//# sourceMappingURL=settingsManager.js.map