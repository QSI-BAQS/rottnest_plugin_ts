/**
 * An action tracker is to keep track of actions
 * that the user has performed and be able to perform an undo and redo
 * of the work
 */
export interface ArchActionTracker<T = any> {
    action(obj: T): void;
    redo(obj: T): T | null;
    undo(obj: T): T | null;
    performUndo(): void;
    performRedo(): void;
    performAction(): void;
}
//# sourceMappingURL=ArchActionTracker.d.ts.map