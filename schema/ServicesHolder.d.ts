import React from 'react';
import { AppServiceClient } from "./ArchDecls";
export type ExportReactRetUseState<T> = [
    T,
    React.Dispatch<React.SetStateAction<T>>
];
export type ExportReactRetUseRef<T> = React.RefObject<T> | React.MutableRefObject<T> | React.MutableRefObject<undefined> | any;
export declare type ReactComponentExports = {
    useState: <T>(value: T | (() => T)) => ExportReactRetUseState<T>;
    useRef: <T>(value: T) => ExportReactRetUseRef<T>;
    ArchWorkspaceZone: React.Component;
    [key: string]: any;
};
/**
 * Service Declarations
 */
declare class RefreshService {
    triggerRefresh(): void;
}
export declare class ComponentService {
    getIcons(): any;
    getReactExports(): any;
    getMessageTypes(): any;
    getReactExports(): ReactComponentExports;
}
declare class NotifyService {
}
declare class NetworkService {
    getNetworkService(): AppServiceClient;
}
declare class ZoomService {
    getZoomValue(): number;
    updateZoomValue(n: number): void;
}
declare class InputHookService {
}
declare class HelpService {
}
declare class ProgramPluginService {
}
declare class ArchPluginService {
}
declare class ValidationService {
}
declare class RunResultService {
    checkIfRequested(idx: string): boolean;
    checkIfFinished(idx: string): boolean;
    decodeAndSort(jsonObj: any): [string, any];
    getTotalArray(): Array<any>;
    getEndComp(): Array<any>;
    getVolumeSet(): Array<any>;
}
declare class StyleService {
    root: HTMLElement;
    refreshService: RefreshService;
    static service: StyleService | null;
    static GetInstance(refreshService: RefreshService): StyleService;
    createStyleLink(url: string): HTMLLinkElement;
    createInlineStyle(data: string): HTMLStyleElement;
    appendToRootInline(data: string): void;
    appendToRoot(url: string): void;
}
declare class Services {
}
/**
 * ServicesHolder is the container that will
 * hold a reference to all the services, this is to also
 * produce individual components but also produce a `Services`
 * object
 */
export interface ServicesHolder {
    getRefreshService(): RefreshService;
    getNotifyService(): NotifyService;
    getNetworkService(): NetworkService;
    getInputService(): InputHookService;
    getHelpService(): HelpService;
    getProgramPluginService(): ProgramPluginService;
    getArchPluginService(): ArchPluginService;
    getValidationService(): ValidationService;
    getRunResultService(): RunResultService;
    getStyleService(): StyleService;
    getZoomService(): ZoomService;
    getComponentService(): ComponentService;
    getServices(): Services;
}
export {};
//# sourceMappingURL=ServicesHolder.d.ts.map