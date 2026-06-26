import React, { ReactElement } from "react";
import { ArchitectureObject } from "./ArchSchema";
import { ArchitectureUIContext } from "./ArchContext";
/**
 * WorkspaceZoneData, it will reference the workspace data
 * and the component that can be rendered
 */
export type ArchWorkspaceZoneData = {
    workspaceData: ArchWorkspaceData;
    wsComponent: ReactElement;
};
/**
 * Architecture Workspace Data that
 * is used by all workspaces so tehy can get access to
 * other components and states
 */
export type ArchWorkspaceData = {
    architecture: ArchitectureObject;
    archcontext: ArchitectureUIContext;
    stash: ArchStashMap;
};
export declare interface ArchZoneComponent extends React.Component<ArchWorkspaceZoneData, {}> {
}
/**
 * Container that will refer to the architecture
 * and the current ui context
 */
export type ArchContainerProps = {
    architecture: ArchitectureObject;
    archcontext: ArchitectureUIContext;
};
/**
 * WorkspaceProps, used by
 * all the designers, ensures that all workspaces
 * are able to retrieve data from their ArchitectureObject
 */
export interface ArchWorkspaceProps {
    workspaceData: ArchWorkspaceData;
    key?: string;
}
/**
 * ArchWorkspace, inherits from React Component
 * to ensure that it is a react component object
 * and enforces the correct props usage
 */
export interface ArchWorkspace extends React.Component {
    props: ArchWorkspaceProps;
    workspaceObject?: boolean;
}
/**
 * Specifies how a workspace group is made
 * for respective architecture components
 */
export interface ArchWorkspaceGroup {
    makeGroup(data: ArchWorkspaceProps): Array<React.ReactElement>;
}
/**
 * Map object that allows communication between workspaces
 * NOTE: It is a current workaround for callgraph related
 * mechanisms
 */
export declare class ArchStashMap {
    context: ArchStashMapTrigger;
    map: Map<string, string>;
    sharedMap: Map<string, any>;
    /**
     * Constructor for the stash
     */
    constructor(context: ArchStashMapTrigger);
    /**
     * Stashes data within the map
     */
    stash(key: string, data: any): void;
    /**
     * Clears the data that is currently
     * contained in the stash
     */
    dropStash(): void;
    /**
     * Retrives the stashed data
     */
    getStash(): Map<string, any>;
    /**
     * Inserts data that is mapped to a key
     */
    insert(key: string, data: any): void;
    /**
     * Retrieves data based on the key
     * will return null if it doesn't map
     */
    get(key: string): any | null;
    /**
      * Serialized Write
      * Ensures that the data is json'd and assigned a key
      * similar to localstorage but temporary
      */
    write(key: string, data: any): void;
    /**
      * Deserialize Read
      * Retrieves the string'd object and attempts to
      * parse the object
      */
    read<T = any>(key: string): T | null;
    /**
     * Clears the current entries within the map
     */
    clear(): void;
    /**
     * Triggers a refresh of the workspace zone
     */
    commit(): void;
}
/**
 * A refresh function that is triggered
 * when data is comitted to the shared map
 */
export interface ArchStashMapTrigger {
    refresh(): void;
}
//# sourceMappingURL=ArchWorkspace.d.ts.map