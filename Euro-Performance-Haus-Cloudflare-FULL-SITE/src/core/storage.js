function safeStorage(fn, fallback) {
    try {
        return fn();
    } catch {
        return fallback;
    }
}

export function readJSON(key, fallback) {
    return safeStorage(() => {
        const raw = localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
    }, fallback);
}

function safeStorageAction(fn) {
    try {
        fn();
    } catch {
        // ignore quota/private mode errors
    }
}

export function writeJSON(key, value) {
    safeStorageAction(() => {
        localStorage.setItem(key, JSON.stringify(value));
    });
}

export function readString(key, fallback = '') {
    return safeStorage(() => localStorage.getItem(key) ?? fallback, fallback);
}

export function writeString(key, value) {
    safeStorageAction(() => {
        localStorage.setItem(key, value);
    });
}