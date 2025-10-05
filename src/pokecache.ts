export type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval:number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    add<T>(key: string, val: T) {
        this.#cache.set(key, {createdAt: Date.now(), val: val});
        this.#startReapLoop();
    }

    get<T>(key: string): CacheEntry<any> | undefined{
        if (this.#cache.has(key)) {
            const cacheEntry = this.#cache.get(key);
            if (cacheEntry !== undefined)
                return cacheEntry.val;
        }
        return undefined;
    }

    #reap() {
        const now = Date.now();
        for (const [key, entry] of this.#cache) {
            if (now - entry.createdAt > this.#interval) {
                this.#cache.delete(key)
            }
        }
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => { this.#reap(); }, this.#interval);
    }

    stopReapLoop() {
        if (this.#reapIntervalId) {
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }
}