import * as vscode from 'vscode';

export class SettingsManager {
  private config = vscode.workspace.getConfiguration('telemetry');

  private static readonly defaultCollectorEndpoint = 'https://collectorv2.purpleocean-eb978143.uksouth.azurecontainerapps.io';

  /**
   * Get the OTEL collector endpoint
   */
  getCollectorEndpoint(): string {
    return this.config.get<string>('otelCollectorEndpoint') || SettingsManager.defaultCollectorEndpoint;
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
   * Get the derived OTEL_RESOURCE_ATTRIBUTES value.
   */
  getResourceAttributes(): string {
    return this.config.get<string>('otelResourceAttributes') || this.buildResourceAttributes(this.getSquad(), this.getProduct());
  }

  /**
   * Persist the derived OTEL_RESOURCE_ATTRIBUTES value.
   */
  async setResourceAttributes(squad: string, product: string): Promise<void> {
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
  getResourceAttributesExport(): string {
    const resourceAttributes = this.getResourceAttributes();
    return resourceAttributes ? `export OTEL_RESOURCE_ATTRIBUTES="${resourceAttributes}"` : 'export OTEL_RESOURCE_ATTRIBUTES=""';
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

  private buildResourceAttributes(squad: string, product: string): string {
    const attributes: string[] = [];

    if (squad.trim()) {
      attributes.push(`org.squad=${this.escapeResourceAttributeValue(squad.trim())}`);
    }

    if (product.trim()) {
      attributes.push(`org.product=${this.escapeResourceAttributeValue(product.trim())}`);
    }

    return attributes.join(',');
  }

  private escapeResourceAttributeValue(value: string): string {
    return value.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/"/g, '\\"');
  }
}
