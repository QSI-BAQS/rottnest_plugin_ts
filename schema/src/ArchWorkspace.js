/**
 * Map object that allows communication between workspaces
 * NOTE: It is a current workaround for callgraph related
 * mechanisms
 */
export class ArchStashMap {
    context;
    map = new Map();
    sharedMap = new Map();
    /**
     * Constructor for the stash
     */
    constructor(context) {
        this.context = context;
    }
    /**
     * Stashes data within the map
     */
    stash(key, data) {
        this.sharedMap
            .set(key, data);
    }
    /**
     * Clears the data that is currently
     * contained in the stash
     */
    dropStash() {
        this.sharedMap.clear();
    }
    /**
     * Retrives the stashed data
     */
    getStash() {
        return this.sharedMap;
    }
    /**
     * Inserts data that is mapped to a key
     */
    insert(key, data) {
        this.map.set(key, data);
    }
    /**
     * Retrieves data based on the key
     * will return null if it doesn't map
     */
    get(key) {
        const res = this.map.get(key);
        if (res === null || res === undefined) {
            return null;
        }
        else {
            return res;
        }
    }
    /**
      * Serialized Write
      * Ensures that the data is json'd and assigned a key
      * similar to localstorage but temporary
      */
    write(key, data) {
        this.map.set(key, JSON.stringify(data));
    }
    /**
      * Deserialize Read
      * Retrieves the string'd object and attempts to
      * parse the object
      */
    read(key) {
        const data = this.get(key);
        return JSON.parse(data);
    }
    /**
     * Clears the current entries within the map
     */
    clear() {
        this.map.clear();
    }
    /**
     * Triggers a refresh of the workspace zone
     */
    commit() {
        this.context.refresh();
    }
}
