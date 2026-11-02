import { ArchContextLiterals, ArchContextSymbols } from "./ArchSymbols";
/**
 * Default data that can be used by the context
 * Is currently selected on NoArch as it will be the first
 * one typically loaded
 */
export const ArchUIDefaultData = {
    name: 'NoArch',
    data: {}
};
/**
 * Specifies some sensible defaults that are embedded in
 * the predefined class
 */
export const ArchUIContextDefaults = {
    [ArchContextSymbols.Views.Default]: (obj, data) => (obj.getDesigner(data)),
    [ArchContextSymbols.Views.Designer]: (obj, data) => (obj.getDesigner(data)),
    [ArchContextSymbols.Views.Visualiser]: (obj, data) => (obj.getVisualiser(data)),
    [ArchContextSymbols.Views.Callgraph]: (obj, data) => (obj.getCallGraph(data)),
    [ArchContextSymbols.Views.RunChart]: (obj, data) => (obj.getRunChart(data)),
    [ArchContextSymbols.Views.PostProcessing]: (obj, data) => (obj.getPostProcessing(data)),
};
/**
 * Concrete answer from the capability query
 */
export var ArchCapabilityAnswer;
(function (ArchCapabilityAnswer) {
    ArchCapabilityAnswer[ArchCapabilityAnswer["Yes"] = 0] = "Yes";
    ArchCapabilityAnswer[ArchCapabilityAnswer["No"] = 1] = "No";
    ArchCapabilityAnswer[ArchCapabilityAnswer["Unknown"] = 2] = "Unknown";
})(ArchCapabilityAnswer || (ArchCapabilityAnswer = {}));
;
/**
 * Query object that is sent to the capabilities object
 */
export class ArchCapabilityQuery {
    capability = '';
    extra = {};
    constructor(capability, extra) {
        this.capability = capability;
        this.extra = extra;
    }
    /**
     * Static method for the sake of readability
     */
    static MakeQuery(capability, extra) {
        return new ArchCapabilityQuery(capability, extra);
    }
}
/**
 * Result from querying the capability of
 * a capabilities object
 */
export class ArchCapabilityResult {
    result = ArchCapabilityAnswer.Unknown;
    extra = {};
    constructor(result, extra) {
        this.result = result;
        this.extra = extra;
    }
    /**
     * Confirms and allows the usage
     */
    static Confirm(extra) {
        return new ArchCapabilityResult(ArchCapabilityAnswer.Yes, extra);
    }
    /**
     * Denies the usage of it
     */
    static Deny(extra) {
        return new ArchCapabilityResult(ArchCapabilityAnswer.No, extra);
    }
    /**
     * Unknown status
     */
    static NotKnown(extra) {
        return new ArchCapabilityResult(ArchCapabilityAnswer.Unknown, extra);
    }
    /**
     * Used in if statements and loops to check for confirmation
     */
    Yes() {
        return this.result === ArchCapabilityAnswer.Yes;
    }
    /**
     * Used in if statements and loops to check for confirmation
     */
    No() {
        return this.result === ArchCapabilityAnswer.No;
    }
    /**
     * Used in if statements and loops to check for confirmation
     */
    Unknown() {
        return this.result === ArchCapabilityAnswer.Unknown;
    }
}
/**
 * The purpose of this class is to ensure
 * that there is a mechanism in place for user to
 * navigate the different contexts
 * It will inform the outer
 */
export class ArchitectureUIContext {
    defaults;
    switches = ArchUIContextDefaults;
    archObject;
    cursor = ArchContextSymbols.Views.Designer;
    helddata = {};
    /**
     * Initialises the architecture object, defaults outlined to
     * ensure it knows what component to use
     * WARN: Default object uses quite unsafe instantiation,
     * designed to be overridden
     */
    constructor(object = new Object(), switches = ArchUIContextDefaults, defaults = ArchUIDefaultData, cursor = ArchContextSymbols.Views.Designer) {
        this.cursor = cursor;
        this.switches = switches;
        this.defaults = defaults;
        this.archObject = object;
    }
    /** Makes a simple instance of UI Context */
    static default() {
        return new ArchitectureUIContext();
    }
    /**
     * Gets the tabs that are accessible to the UI
     * Gets the count and tabs
     */
    getTabs() {
        let count = 0;
        let keys = [];
        for (const s in this.switches) {
            if (s !== ArchContextSymbols.Views.Default) {
                count += 1;
                keys.push(s);
            }
        }
        return { count, keys };
    }
    /**
     * Simple stash where when moving to different
     * view we can provide an object that can describe what
     * actions it can do/any
     */
    setData(data) {
        this.helddata = data;
    }
    /**
     * Gets the data from the context
     * Typically given as part of a move or set before a move
     */
    getData() {
        return this.helddata;
    }
    /**
     * Used a compatibility method to move
     * between tabs
     * TODO: Need to fix this method
     */
    updateSelectedTab(_idx) {
        /*
        const tabs = this.state.tabData.tabNames;
        this.state.tabData.selectedTabIndex
            = idx % tabs.length;
        this.triggerUpdate();*/
    }
    /**
     * Returns the list of the switches
     */
    getSwitches() {
        return this.switches;
    }
    /**
     * Goes to the default position/home
     */
    getDefault() {
        this.cursor = ArchContextSymbols.Views.Default;
        return this.switches[ArchContextSymbols.Views.Default](this.archObject, {});
    }
    /**
     * Gets the current context that is being access
     */
    getCurrentContext() {
        return this.getSwitches()[this.getCurrent()](this.archObject, this.helddata);
    }
    /**
     * Sets the current cursor to the elected key
     */
    setCurrent(key) {
        this.cursor = key;
    }
    /**
     * This is the current location that the user is in
     */
    getCurrent() {
        return this.cursor;
    }
    /**
     * Will move to the group and accept any data
     * that the module could use
     */
    move(name, data) {
        //const ret = this.switches[name](this.archObject, data);
        this.setData(data);
        if (name) {
            this.setCurrent(name);
        }
        else {
            console.error(ArchContextLiterals.InvalidMove.ErrorChangeView);
            console.error(ArchContextLiterals.InvalidMove.ErrorChangeViewHint);
        }
    }
}
