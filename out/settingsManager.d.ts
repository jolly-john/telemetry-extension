export declare class SettingsManager {
    private config;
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
     * Get all settings as an object
     */
    getAll(): {
        endpoint: string;
        squad: string;
        product: string;
    };
    /**
     * Validate URL format
     */
    private isValidUrl;
}
//# sourceMappingURL=settingsManager.d.ts.map