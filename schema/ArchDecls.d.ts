export declare class RottRunResultMSG {
    archid: number;
    constructor(archid: number);
    toJsonStr(): string;
}
export interface ASContextHook {
    serviceHook(asm: AppServiceMessage): void;
}
export declare class AppServiceMessage {
    constructor(data?: string);
    static make(data: string): AppServiceMessage;
    setData(data: string): void;
    parseDataTo(container: any): any;
    getJSON(): any;
}
export type ASRecvCallback = (asm: AppServiceMessage) => void;
export declare class AppServiceClient {
    consumeFromQueue(): void;
    runResult(msg: RottRunResultMSG): void;
    enqueueMessage(msg: string): void;
    isConnected(): boolean;
    hookContext(ctx: ASContextHook, evKind: string): void;
    sendObj(message: string, payload: any): void;
    sendMessage(message: string): void;
    registerReceiverKinds(evKind: string, callback: ASRecvCallback): void;
}
export type CommDispatch<T> = {
    opkey: string;
    operation: (as: AppServiceClient, ctx: T) => void;
};
/**
 * CommOperation, type parameter is utilised
 * as a way to ensure the context is known and that registered
 * functions match expected
 */
export type CommOperation<T> = {
    evkey: string;
    evtrigger: (as: AppServiceClient, ctx: T, m: any) => void;
};
/**
 * Command event map, enforces the key is a string that maps
 * to a comm operation
 */
export type CommEventOps<T> = {
    [key: string]: CommOperation<T>;
};
/**
 * CommsActions are a map of actions in which
 * the type parameter is expected to be the context
 * in which they are applied to.
 *
 * Example: Given a set of actions, we can apply an action
 * onto a UI Container like RottnestContainer or Workspace
 *
 */
export declare class CommsActions<T> {
    #private;
    constructor(ce: CommEventOps<T>);
    /**
     * Applies all the bindings by calling ApplyBindings
     * All registered event operations will be registered
     */
    ApplyInternal(appService: AppServiceClient, rtc: T): void;
    /**
     * Applies an individual binding to the given context
     */
    ApplyBinding(appService: AppServiceClient, rtc: T, rtcopr: CommOperation<T>): void;
    /**
     * Applies all the bindings to a given context
     * All registered event operations will be registered
     */
    ApplyBindings(appService: AppServiceClient, rtc: T, commEvents: CommEventOps<T>): void;
    /**
     * Creates a communcation object with a given context
     * kind associated. This has no event bindings
     */
    static MakeCommsActions<T>(): CommsActions<T>;
    /**
     * Constructs a communication object with event bindings
     * Newly constructed communication events are created
     * as they are passed as an argument here.
     */
    static MakeCommsWith<T>(commEvents: CommEventOps<T>): CommsActions<T>;
}
export declare class CommOpQueue<T> {
    #private;
    /**
     * Adds a dispatch method to the queue
     */
    push(op: CommDispatch<T>): void;
    /**
     * Adds a list of dispatch methods to the queue
     */
    pushMany(ops: Array<CommDispatch<T>>): void;
    /**
     * Triggers the operation of all the dispatch methods in the queue
     */
    applyAll(aps: AppServiceClient, ctx: T): void;
    /**
     * Applies the first dispatch method and removes it
     */
    applyThenDequeue(aps: AppServiceClient, ctx: T): void;
    /**
     * Generalised dispatch construction method
     */
    static MakeDispatchWith<T>(ops: Array<CommDispatch<T>>): CommOpQueue<T>;
}
//# sourceMappingURL=ArchDecls.d.ts.map