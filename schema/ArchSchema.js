/**
 * Metadata type that contains information
 * related to the kind of modules and availability
 * along with the count
 */
export class ArchitectureModulesMeta {
    modules;
    available;
    availability;
    count;
    constructor(modules, available, availability, count) {
        this.modules = modules;
        this.available = available;
        this.availability = availability;
        this.count = count;
    }
    /**
     * Gets the key based on an index
     */
    getMetaKey(idx) {
        let key = this.modules[idx];
        if (key) {
            return key.toLowerCase();
        }
        else {
            return null;
        }
    }
    /**
      * setEnable
      * Enables the module that is available
      */
    setEnable(name) {
        if (this.modules.includes(name) && this.available.includes(name)) {
            let idx = this.modules.findIndex((e) => e === name);
            this.availability[idx] = true;
        }
    }
    /**
      * setDisable
      * Disables the module that is available
      */
    setDisable(name) {
        if (this.modules.includes(name) && this.available.includes(name)) {
            let idx = this.modules.findIndex((e) => e === name);
            this.availability[idx] = false;
        }
    }
}
/**
 * Extension Return Object, to ensure
 * that the object is not immediately used without ensuring the data
 */
export class ArchitectureExtObj {
    obj = null;
    constructor(obj) {
        this.obj = obj;
    }
    /**
     * Checks to see if it is null
     */
    isNull() {
        return this.obj === null;
    }
    /**
     * Checks to see if the object exists
     */
    isObj() {
        return this.obj !== null;
    }
    /**
     * Retrieves the object if it is not null
     * Throws exception if it is
     */
    getObj() {
        if (this.obj) {
            return this.obj;
        }
        else {
            throw new Error("You tried to retrieve an object that is null");
        }
    }
}
