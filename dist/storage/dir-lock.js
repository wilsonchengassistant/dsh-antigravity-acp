/**
 * 按账号数据目录粒度串行化 `agy conversations` 写操作（compact / clean / 一次性会话清理），
 * 并让只读统计与写操作严格互斥、同时支持并发读单飞合并。
 */
import { resolve } from 'node:path';
function normalizeStorageLockKey(dir) {
    const trimmed = dir?.trim();
    return trimmed ? resolve(trimmed) : '__system__';
}
export function createStorageDirLock() {
    const locks = new Map();
    const lockFor = (dir) => {
        const key = normalizeStorageLockKey(dir);
        let lock = locks.get(key);
        if (!lock) {
            lock = { maintenanceTail: Promise.resolve(), maintenanceCount: 0 };
            locks.set(key, lock);
        }
        return lock;
    };
    const prune = (dir, lock) => {
        const key = normalizeStorageLockKey(dir);
        if (lock.maintenanceCount === 0 && !lock.statsInflight && locks.get(key) === lock) {
            locks.delete(key);
        }
    };
    const runExclusive = async (dir, fn) => {
        const lock = lockFor(dir);
        const previous = lock.maintenanceTail;
        const { promise: current, resolve: release } = Promise.withResolvers();
        const nextTail = previous.then(() => current);
        lock.maintenanceTail = nextTail;
        lock.maintenanceCount += 1;
        try {
            await previous;
            if (lock.statsInflight)
                await lock.statsInflight.catch(() => undefined);
            return await fn();
        }
        finally {
            lock.maintenanceCount -= 1;
            release();
            prune(dir, lock);
        }
    };
    return { runExclusive, lockFor, prune };
}
const defaultStorageDirLock = createStorageDirLock();
/** 跨模块共享的按目录存储互斥入口：让后台 `agy conversations clean` 与用户手动维护/统计严格互斥。 */
export function withStorageDirLock(dir, fn) {
    return defaultStorageDirLock.runExclusive(dir, fn);
}
export { defaultStorageDirLock };
//# sourceMappingURL=dir-lock.js.map