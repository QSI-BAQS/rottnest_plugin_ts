/**
 * Architecture Plugin Loader
 * This will be used to construct/load a plugin from disk
 *
 * Given a location, the arch plugin loader will attempt to import
 * the module dynamically.
 *
 */
export declare class ArchPluginLoader {
    /**
     * Formats the endpoint to be used
     */
    static FormatEndpointURL(archname: string, kind: string, filename: string): string;
    /**
     * Gets the schema from the backend
     */
    static GetSchema(archname: string): Promise<any>;
    /**
     * The current version where we will retrieve it
     * based on the file name on the host system
     */
    static GetSchemaDefault(url: string): Promise<any>;
}
//# sourceMappingURL=ArchPlugin.d.ts.map