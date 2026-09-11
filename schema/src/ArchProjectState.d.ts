import { ArchitectureObject, ArchitectureProject } from "./ArchSchema";
export type RefreshFunction = () => void;
/**
 * Set of callbacks that we can use for forms
 */
export type ProjectSettingsCallbacks = {
    applySettings: (data: any) => void;
    cancelSettings: () => void;
    projectFill: () => ArchitectureProject<any>;
    newProject: () => ArchitectureProject<any>;
};
/**
 * ProjectState, it is used to modify and synchronise with
 * the current architecture object
 */
export declare class ProjectSettingsState<T = any> {
    refservice: RefreshFunction;
    archobject: ArchitectureObject;
    project: ArchitectureProject<T>;
    showProjectNew: boolean;
    showProjectSettings: boolean;
    /**
     * Constructs a settings state, if a project is omitted as part of
     * its construction, it will use the default
     */
    constructor(archobject: ArchitectureObject, trigger: RefreshFunction);
    /**
     * Returns true if the new project flag is active
     */
    isNewProjectActive(): boolean;
    /**
     * Returns true if the project settings flag is active
     */
    isProjectSettingsActive(): boolean;
    /**
       * Creates a settings form component that
       * will allow the user to update project details
       */
    showSettings(): void;
    /**
     * Shows a new project
     */
    showNewProject(): void;
    /**
     * Cleans up the current project and refreshes the state
     */
    resetData(): void;
    /**
     * Applies the project with what was stored
     * to the current designer
     */
    applySettings(data: any): void;
    /**
     * Creates a settings form component that
     * will allow the user to update project details
     */
    cancelSettings(): void;
    /**
     * Just detects if the module should be visible
     */
    isVisible(): boolean;
    /**
     * Operation for when the user cancels a new project
     */
    cancelNewProject(): void;
    /**
     * Retrieves the callbacks for the current/existing project
     */
    callbacksForCurrent(): ProjectSettingsCallbacks;
    /**
     * Retrieves the callbacks for a new project
     */
    callbacksForNew(): ProjectSettingsCallbacks;
}
//# sourceMappingURL=ArchProjectState.d.ts.map