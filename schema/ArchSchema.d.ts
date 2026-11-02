import { ArchActionTracker } from "./ArchActionTracker";
import { ArchCapabilitiesObject } from "./ArchContext";
import { AppServiceClient, CommEventOps, CommOpQueue } from "./ArchDecls";
import { ArchWorkspaceGroup } from "./ArchWorkspace";
import { ServicesHolder } from "./ServicesHolder";
import React from 'react';
/**
 * Temporarily `any` until we find a suitable wrapper
 */
export type ArchitectureProjectForm = any;
/**
 * Strictly the data interface for the ArchitectureProject
 */
export interface ArchitectureProjectData<T> {
    header: {
        name: string;
        version: string;
        architecture: string;
        author: string;
        description: string;
    };
    body: {
        object: T;
    };
}
/**
 * When moving the architecture to a saved file or
 * over a network, the formatter will provide the required operations
 * needed
 */
export interface ArchitectureFormatter {
    toNetwork(project: ArchitectureProject<any>): any;
    toFile(project: ArchitectureProject<any>): any;
}
/**
 * Architecture Project that is used by
 * the serialiser
 */
export interface ArchitectureProject<T> extends ArchitectureProjectData<T> {
    getProject(): ArchitectureProject<T>;
    forNetwork(fmt?: ArchitectureFormatter): any;
    forFile(fmt?: ArchitectureFormatter): any;
}
/**
 * Architecture Schema, used to construct architecture object
 * that will provide interfaces for sub components
 */
export interface ArchitectureSchema {
    /** name of the architecture */
    name: string;
    /** createArchitecture - constructs an object */
    createArchitecture<T = any, E = any>(services: ServicesHolder, args?: Map<string, string | number>): ArchitectureObject<T, E>;
}
/**
 * Constructs a component module, requires props and state
 * types to be defined here
 */
export interface ArchitectureComponentModule<P, S> {
    makeComponent(component: React.Component<P, S>): React.ReactElement;
}
/**
 * Metadata type that contains information
 * related to the kind of modules and availability
 * along with the count
 */
export declare class ArchitectureModulesMeta {
    modules: Array<string>;
    available: Array<string>;
    availability: Array<boolean>;
    count: number;
    constructor(modules: Array<string>, available: Array<string>, availability: Array<boolean>, count: number);
    /**
     * Gets the key based on an index
     */
    getMetaKey(idx: number): string | null;
    /**
      * setEnable
      * Enables the module that is available
      */
    setEnable(name: string): void;
    /**
      * setDisable
      * Disables the module that is available
      */
    setDisable(name: string): void;
}
/**
 * Facade object that represents an architecture project instance
 * This is to make it flexible to design with multiple projects alive
 *
 * Type parameter is used to leverage strictness, however it has been
 * given an any for cases where it is very loose in what it is
 */
export interface ArchitectureObject<T = any, E = any> {
    getName(): string;
    getProject(): ArchitectureProject<T>;
    getProjectSettingsForm(): ArchitectureProjectForm;
    makeProject(): ArchitectureProject<T>;
    setProject(project: ArchitectureProject<T>): boolean;
    getModulesMeta(): ArchitectureModulesMeta;
    getDesigner(data?: any): ArchitectureDesigner;
    getVisualiser(data?: any): ArchitectureVisualiser;
    getCallGraph(data?: any): ArchitectureCallGraph;
    getSerializer(): ArchitectureSerializer<T>;
    getFormatter(): ArchitectureFormatter;
    getPostProcessing(data?: any): ArchitecturePostProcessing;
    getConnectionManager(): ArchitectureConnectionManager;
    getRunChart(data?: any): ArchitectureRunChart;
    getExtensions(): ArchitectureExtensions<E>;
    getServices(): ServicesHolder;
}
/**
 * Connection Manager will have some ability to manage the websocket
 * connection as it receives messages from the application
 *
 * getNetworkService will return an AppService client that will
 * grant the architecture the ability to send messages
 *
 */
export interface ArchitectureConnectionManager extends ArchCapabilitiesObject {
    getNetworkMap(): Map<string, string>;
    getCommunicationEvents(): CommEventOps<ArchitectureObject>;
    setCommunicationEvents(evemts: CommEventOps<ArchitectureObject>): void;
    onLoadEvents(): CommOpQueue<ArchitectureObject>;
    getNetworkService(): AppServiceClient;
}
/**
 * Extension object, used to retrieve additional data
 * that is needed in other places
 */
export interface ArchitectureExtensions<E> {
    getExtension(name: string): ArchitectureExtObj<E>;
    getAllExtensions(): Map<string, E>;
}
/**
 * For Designer, Visualiser and CallGraph, these are respective
 * workspace groups, this needs to be enforced as part of implementation
 */
export interface ArchitectureWorkspaceFactory {
    makeWorkspaceGroup(): ArchWorkspaceGroup;
}
/**
 * ArchitectureSerializer allows the developer to implement saving
 * and loading operations within this object
 */
export interface ArchitectureSerializer<T> extends ArchCapabilitiesObject {
    serialize(obj: ArchitectureProject<T>): string;
    deserialize(data: string): ArchitectureProject<T>;
}
/**
 * Architecture designer will represent operations that the designer
 * will need to do and update related state operations
 */
export interface ArchitectureDesigner extends ArchitectureWorkspaceFactory, ArchCapabilitiesObject {
    getActionTracker<T = any>(): ArchActionTracker<T>;
}
export interface ArchitectureRunChart extends ArchitectureWorkspaceFactory, ArchCapabilitiesObject {
}
/**
 * Visualisation Player State, will have a specific
 * interface that is required to be implemented
 */
export interface ArchitecturePlayerState {
    currentFrame(): number;
    setFrame(frame: number): void;
    lastFrame(): number;
    getFramerate(): number;
    setFramerate(hz: number): boolean;
}
/**
 * Player component of the visualiser that will need specific
 * hooks to be implemented
 */
export interface ArchitectureVisualiserPlayer {
    changeFrame(frameNo: number, state: ArchitecturePlayerState): void;
    togglePlay(state: ArchitecturePlayerState): boolean;
    nextFrame(state: ArchitecturePlayerState): void;
    resetPlayer(state: ArchitecturePlayerState): void;
    prevFrame(state: ArchitecturePlayerState): void;
    play(state: ArchitecturePlayerState): void;
    stop(state: ArchitecturePlayerState): void;
}
/**
 * ArchitectureVisualiser will implement relevant operations
 * that are needed for the visualiser playback and management
 */
export interface ArchitectureVisualiser extends ArchitectureWorkspaceFactory, ArchCapabilitiesObject {
    makePlayer(data: Map<string, any>): ArchitectureVisualiserPlayer;
}
/**
 * ArchitectureCallGraph class that will allow the developer
 * to output a callgraph variation for their architecture
 */
export interface ArchitectureCallGraph extends ArchitectureWorkspaceFactory, ArchCapabilitiesObject {
}
/** PostProcessing interface - nothing significant */
export interface ArchitecturePostProcessing extends ArchitectureWorkspaceFactory, ArchCapabilitiesObject {
}
/**
 * Extension Return Object, to ensure
 * that the object is not immediately used without ensuring the data
 */
export declare class ArchitectureExtObj<E> {
    obj: E | null;
    constructor(obj: E | null);
    /**
     * Checks to see if it is null
     */
    isNull(): boolean;
    /**
     * Checks to see if the object exists
     */
    isObj(): boolean;
    /**
     * Retrieves the object if it is not null
     * Throws exception if it is
     */
    getObj(): E;
}
//# sourceMappingURL=ArchSchema.d.ts.map