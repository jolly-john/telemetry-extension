import * as vscode from 'vscode';

export class SettingsManager {
  private config = vscode.workspace.getConfiguration('telemetry');

  /**
   * Get the OTEL collector endpoint
   */
  getCollectorEndpoint(): string {
    return this.config.get<string>('otelCollectorEndpoint') || 
      'https://collectorv2.purpleocean-eb978143.uksouth.azurecontainerapps.io';
  }

  /**
   * Set the OTEL collector endpoint
   */
  async setCollectorEndpoint(endpoint: string): Promise<void> {
    // Validate endpoint format (basic URL validation)
    if (!this.isValidUrl(endpoint)) {
      throw new Error('Invalid endpoint URL format');
    }
    await this.config.update('otelCollectorEndpoint', endpoint, vscode.ConfigurationTarget.Workspace);
  }

  /**
   * Get the squad resource attribute
   */
  getSquad(): string {
    return this.config.get<string>('resourceAttributes.squad') || '';
  }

  /**
   * Set the squad resource attribute
   */
  async setSquad(squad: string): Promise<void> {
    await this.config.update('resourceAttributes.squad', squad, vscode.ConfigurationTarget.Workspace);
  }

  /**
   * Get the product resource attribute
   */
  getProduct(): string {
    return this.config.get<string>('resourceAttributes.product') || '';
  }

  /**
   * Set the product resource attribute
   */
  async setProduct(product: string): Promise<void> {
    await this.config.update('resourceAttributes.product', product, vscode.ConfigurationTarget.Workspace);
  }

  /**
   * Get all settings as an object
   */
  getAll() {
    return {
      endpoint: this.getCollectorEndpoint(),
      squad: this.getSquad(),
      product: this.getProduct()
    };
  }

  /**
   * Validate URL format
   */
  private isValidUrl(url: string): boolean {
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
    } catch {
      return false;
    }
  }
}
