export class RottRunResultMSG {
    archid;
    constructor(archid) {
        this.archid = archid;
    }
    toJsonStr() {
        return JSON.stringify({
            message: "data_run_result",
            originator: "rottnest",
            payload: { 'arch_id': this.archid },
        });
    }
}
;
;
/**
 * CommsActions are a map of actions in which
 * the type parameter is expected to be the context
 * in which they are applied to.
 *
 * Example: Given a set of actions, we can apply an action
 * onto a UI Container like RottnestContainer or Workspace
 *
 */
export class CommsActions {
    #eventops = {};
    constructor(ce) {
        this.#eventops = ce;
    }
    /**
     * Applies all the bindings by calling ApplyBindings
     * All registered event operations will be registered
     */
    ApplyInternal(appService, rtc) {
        this.ApplyBindings(appService, rtc, this.#eventops);
    }
    /**
     * Applies an individual binding to the given context
     */
    ApplyBinding(appService, rtc, rtcopr) {
        appService.registerRecieverKinds(rtcopr.evkey, (m) => {
            rtcopr.evtrigger(appService, rtc, m);
        });
    }
    /**
     * Applies all the bindings to a given context
     * All registered event operations will be registered
     */
    ApplyBindings(appService, rtc, commEvents) {
        for (const ce in commEvents) {
            this.ApplyBinding(appService, rtc, commEvents[ce]);
        }
    }
    /**
     * Creates a communcation object with a given context
     * kind associated. This has no event bindings
     */
    static MakeCommsActions() {
        return new CommsActions({});
    }
    /**
     * Constructs a communication object with event bindings
     * Newly constructed communication events are created
     * as they are passed as an argument here.
     */
    static MakeCommsWith(commEvents) {
        return new CommsActions(commEvents);
    }
}
export class CommOpQueue {
    #queue = [];
    /**
     * Adds a dispatch method to the queue
     */
    push(op) {
        this.#queue.push(op);
    }
    /**
     * Adds a list of dispatch methods to the queue
     */
    pushMany(ops) {
        this.#queue.push(...ops);
    }
    /**
     * Triggers the operation of all the dispatch methods in the queue
     */
    applyAll(aps, ctx) {
        for (const op of this.#queue) {
            op.operation(aps, ctx);
        }
    }
    /**
     * Applies the first dispatch method and removes it
     */
    applyThenDequeue(aps, ctx) {
        const op = this.#queue.shift();
        if (op) {
            op.operation(aps, ctx);
        }
    }
    /**
     * Generalised dispatch construction method
     */
    static MakeDispatchWith(ops) {
        const dispatcher = new CommOpQueue();
        dispatcher.pushMany(ops);
        return dispatcher;
    }
}
