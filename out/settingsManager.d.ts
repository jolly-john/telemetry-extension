export declare class SettingsManager {
    private config;
    private static readonly defaultCollectorEndpoint;
    /**
     * Get the OTEL collector endpoint
     */
    getCollectorEndpoint(): string;
    /**
     * Set the OTEL collector endpoint
     */
    setCollectorEndpoint(endpoint: string): Promise<void>;
    /**
     * Get the squad resource attribute
     */
    getSquad(): string;
    /**
     * Set the squad resource attribute
     */
    setSquad(squad: string): Promise<void>;
    /**
     * Get the product resource attribute
     */
    getProduct(): string;
    /**
     * Set the product resource attribute
     */
    setProduct(product: string): Promise<void>;
    /**
     * Get the derived OTEL_RESOURCE_ATTRIBUTES value.
     */
    getResourceAttributes(): string;
    /**
     * Persist the derived OTEL_RESOURCE_ATTRIBUTES value.
     */
    setResourceAttributes(squad: string, product: string): Promise<void>;
    /**
     * Get all settings as an object
     */
    getAll(): {
        endpoint: string;
        squad: string;
        product: string;
        resourceAttributes: string;
        resourceAttributesExport: string;
    };
    /**
     * Build the OTEL_RESOURCE_ATTRIBUTES string from the current squad/product values.
     */
    getResourceAttributesExport(): string;
    /**
     * Validate URL format
     */
    private isValidUrl;
    private buildResourceAttributes;
    private escapeResourceAttributeValue;
}
//# sourceMappingURL=settingsManager.d.ts.map