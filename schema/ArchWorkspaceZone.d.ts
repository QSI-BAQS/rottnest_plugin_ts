import React, { ReactElement } from "react";
import { ArchWorkspaceData } from "./ArchWorkspace";
export type ArchZoneStyleMap = {
    selectedTab: string;
    workTab: string;
    workTabUnavailable: string;
    workspaceTabBar: string;
    workspaceZone: string;
};
/**
 * WorkspaceZoneData, it will reference the workspace data
 * and the component that can be rendered
 */
export type ArchWorkspaceZoneData = {
    workspaceData: ArchWorkspaceData;
    wsComponent: ReactElement;
};
/**
 * Workspace Zone that is used within the rottnest ui
 */
export declare class ArchWorkspaceZone extends React.Component<ArchWorkspaceZoneData, ArchZoneStyleMap> {
    static ArchStyleDefault: ArchZoneStyleMap;
    state: ArchZoneStyleMap;
    static SetArchWorkspaceZoneDefault(styleObj: ArchZoneStyleMap): void;
    /**
     * Sets the style of the ArchZoneStyleMap
     */
    setWorkspaceZoneStyle(styleObj: ArchZoneStyleMap): void;
    render(): ReactElement;
}
//# sourceMappingURL=ArchWorkspaceZone.d.ts.map