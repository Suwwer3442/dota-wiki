
/**
 * Steam ID Conversion Utility
 * ID64 = ID32 + 76561197960265728
 */

const BASE_ID = 76561197960265728n;

export const to64 = (id32) => {
    try {
        if (!id32) return null;
        const id = BigInt(id32);
        // If it's already a 64-bit ID (starts with 7656), return it
        if (id32.toString().startsWith('7656')) return id32.toString();
        return (id + BASE_ID).toString();
    } catch (e) {
        return null;
    }
};

export const to32 = (id64) => {
    try {
        if (!id64) return null;
        const id = BigInt(id64);
        if (!id64.toString().startsWith('7656')) return id64.toString();
        return (id - BASE_ID).toString();
    } catch (e) {
        return null;
    }
};

export const isValidID = (id) => {
    const s = id?.toString();
    return /^\d{1,20}$/.test(s);
};
