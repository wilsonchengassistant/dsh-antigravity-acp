export interface StorageLockEntry {
    statsInflight?: Promise<unknown>;
    maintenanceTail: Promise<void>;
    maintenanceCount: number;
}
export interface StorageDirLock {
    /** 独占串行执行指定账号目录的存储写操作。 */
    runExclusive<T>(dir: string | undefined, fn: () => Promise<T>): Promise<T>;
    /** 读取侧访问目录锁条目（等待维护完成后单飞执行统计）。 */
    lockFor(dir: string | undefined): StorageLockEntry;
    prune(dir: string | undefined, lock: StorageLockEntry): void;
}
export declare function createStorageDirLock(): StorageDirLock;
declare const defaultStorageDirLock: StorageDirLock;
/** 跨模块共享的按目录存储互斥入口：让后台 `agy conversations clean` 与用户手动维护/统计严格互斥。 */
export declare function withStorageDirLock<T>(dir: string | undefined, fn: () => Promise<T>): Promise<T>;
export { defaultStorageDirLock };
