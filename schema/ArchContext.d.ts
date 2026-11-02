import { ArchitectureCallGraph, ArchitectureDesigner, ArchitectureObject, ArchitectureVisualiser } from "./ArchSchema";
import { ArchCapabilities } from "./ArchSymbols";
/**
 * Return object that is expected from the mapping
 */
export type ArchContextReturnObj = ArchitectureDesigner | ArchitectureCallGraph | ArchitectureVisualiser;
/**
 * An object map from string to function with expected return type
 */
export type ArchUIContextMapping = {
    [key: string]: (o: ArchitectureObject, d: any) => ArchContextReturnObj;
};
/**
 * The initial screen that the application will
 * use for your architecture
 */
export type ArchUIDefaults = {
    name: string;
    data: any;
};
/**
 * Default data that can be used by the context
 * Is currently selected on NoArch as it will be the first
 * one typically loaded
 */
export declare const ArchUIDefaultData: {
    name: string;
    data: {};
};
/**
 * Specifies some sensible defaults that are embedded in
 * the predefined class
 */
export declare const ArchUIContextDefaults: ArchUIContextMapping;
/**
 * Standard set of capabilities as outlined
 * by the application
 */
export type ArchStandardCapabilities = (typeof ArchCapabilities.CanZoom | typeof ArchCapabilities.CanNetwork | typeof ArchCapabilities.CanJSON);
/**
 * Concrete answer from the capability query
 */
export declare enum ArchCapabilityAnswer {
    Yes = 0,
    No = 1,
    Unknown = 2
}
/**
 * Query object that is sent to the capabilities object
 */
export declare class ArchCapabilityQuery {
    capability: string;
    extra?: any;
    constructor(capability: string, extra?: any);
    /**
     * Static method for the sake of readability
     */
    static MakeQuery(capability: string, extra?: any): ArchCapabilityQuery;
}
/**
 * Result from querying the capability of
 * a capabilities object
 */
export declare class ArchCapabilityResult {
    result: ArchCapabilityAnswer;
    extra?: any;
    constructor(result: ArchCapabilityAnswer, extra?: any);
    /**
     * Confirms and allows the usage
     */
    static Confirm(extra?: any): ArchCapabilityResult;
    /**
     * Denies the usage of it
     */
    static Deny(extra?: any): ArchCapabilityResult;
    /**
     * Unknown status
     */
    static NotKnown(extra?: any): ArchCapabilityResult;
    /**
     * Used in if statements and loops to check for confirmation
     */
    Yes(): boolean;
    /**
     * Used in if statements and loops to check for confirmation
     */
    No(): boolean;
    /**
     * Used in if statements and loops to check for confirmation
     */
    Unknown(): boolean;
}
/**
 * Object that contains capabilities and may
 * require the frontend (or other components)
 * to negotiate with it
 */
export interface ArchCapabilitiesObject {
    queryCapability(query: ArchCapabilityQuery): ArchCapabilityResult;
}
/**
 * UI Meta that will outline the weak refs (strings)
 * and a count of the number of keys outside of default
 */
export type ArchUIMeta = {
    keys: Array<string>;
    count: number;
};
/**
 * The purpose of this class is to ensure
 * that there is a mechanism in place for user to
 * navigate the different contexts
 * It will inform the outer
 */
export declare class ArchitectureUIContext {
    defaults: ArchUIDefaults;
    switches: ArchUIContextMapping;
    archObject: ArchitectureObject;
    cursor: string;
    helddata: any;
    /**
     * Initialises the architecture object, defaults outlined to
     * ensure it knows what component to use
     * WARN: Default object uses quite unsafe instantiation,
     * designed to be overridden
     */
    constructor(object?: ArchitectureObject, switches?: ArchUIContextMapping, defaults?: ArchUIDefaults, cursor?: string);
    /** Makes a simple instance of UI Context */
    static default(): ArchitectureUIContext;
    /**
     * Gets the tabs that are accessible to the UI
     * Gets the count and tabs
     */
    getTabs(): ArchUIMeta;
    /**
     * Simple stash where when moving to different
     * view we can provide an object that can describe what
     * actions it can do/any
     */
    setData(data: any): void;
    /**
     * Gets the data from the context
     * Typically given as part of a move or set before a move
     */
    getData(): any;
    /**
     * Used a compatibility method to move
     * between tabs
     * TODO: Need to fix this method
     */
    updateSelectedTab(_idx: number): void;
    /**
     * Returns the list of the switches
     */
    getSwitches(): ArchUIContextMapping;
    /**
     * Goes to the default position/home
     */
    getDefault(): ArchContextReturnObj;
    /**
     * Gets the current context that is being access
     */
    getCurrentContext(): ArchContextReturnObj;
    /**
     * Sets the current cursor to the elected key
     */
    setCurrent(key: string): void;
    /**
     * This is the current location that the user is in
     */
    getCurrent(): string;
    /**
     * Will move to the group and accept any data
     * that the module could use
     */
    move(name: string, data: any): void;
}
//# sourceMappingURL=ArchContext.d.ts.map