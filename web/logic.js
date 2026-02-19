import CryptoJS from 'crypto-js';

const CONFIG = {
    SEED: 898966,
    AES_KEY: 'Format2044153997', // 16 bytes key
    // AES-128-ECB
};

/**
 * Encrypts the plaintext using AES-128-ECB via crypto-js
 * @param {string} plaintext 
 * @returns {string} Lowercase hex string of encrypted data
 */
export function encrypt(plaintext) {
    const key = CryptoJS.enc.Utf8.parse(CONFIG.AES_KEY);
    const src = CryptoJS.enc.Utf8.parse(plaintext);
    
    const encrypted = CryptoJS.AES.encrypt(src, key, {
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7 // PKCS5/7 are interchangeable here
    });

    // crypto-js returns Base64 by default, we need Hex
    return encrypted.ciphertext.toString(CryptoJS.enc.Hex).toLowerCase();
}

/**
 * Generates license code locally based on device ID
 * @param {string} deviceId 
 * @param {string|null} expireTimeStr 
 * @returns {string} The activation code
 */
export function generateLicense(deviceId, expireTimeStr) {
    const devIdNum = parseInt(deviceId, 10);
    if (isNaN(devIdNum)) {
        throw new Error("無效的裝置 ID，必須為數字。");
    }

    const seed = CONFIG.SEED;
    
    // Integer division simulation
    const targetValue = Math.floor(devIdNum / 2) + seed;
    
    // Convert to hex string (unpadded, like Integer.toHexString)
    let plaintext = targetValue.toString(16);
    
    // Handle expiration if provided
    if (expireTimeStr) {
        const timestamp = new Date(expireTimeStr).getTime();
        plaintext += `z${timestamp}`;
    }
    
    return encrypt(plaintext);
}
