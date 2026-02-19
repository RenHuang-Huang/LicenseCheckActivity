import CryptoJS from 'crypto-js';

const CONFIG = {
    SEED: 898966,
    // AES_KEY is now dynamic
    // AES-128-ECB
};

/**
 * Encrypts the plaintext using AES-128-ECB via crypto-js
 * @param {string} plaintext 
 * @param {string} aesKeyStr
 * @returns {string} Lowercase hex string of encrypted data
 */
function encrypt(plaintext, aesKeyStr) {
    const key = CryptoJS.enc.Utf8.parse(aesKeyStr);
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
 * @param {string} aesKeyStr
 * @returns {string} The activation code
 */
function generateLicense(deviceId, expireTimeStr, aesKeyStr) {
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

    return encrypt(plaintext, aesKeyStr);
}

document.addEventListener('DOMContentLoaded', () => {
    const aesKeyInput = document.getElementById('aesKey');
    const deviceIdInput = document.getElementById('deviceId');
    const expireTimeInput = document.getElementById('expireTime');
    const generateBtn = document.getElementById('generateBtn');
    const resultArea = document.getElementById('resultArea');
    const licenseOutput = document.getElementById('licenseOutput');
    const themeToggle = document.getElementById('themeToggle');
    const copyBtn = document.getElementById('copyBtn');

    // Theme Toggle Logic
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Default to light if no preference, or respect user choice
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme'); // Light is default
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        if (newTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        }
    });

    // Generate Button Click
    generateBtn.addEventListener('click', () => {
        const aesKey = aesKeyInput.value.trim();
        const deviceId = deviceIdInput.value.trim();
        const expireTime = expireTimeInput.value;

        if (!aesKey) {
            alert('請輸入 AES Key');
            return;
        }

        if (!deviceId) {
            alert('請輸入裝置 ID');
            return;
        }

        try {
            const license = generateLicense(deviceId, expireTime, aesKey);
            licenseOutput.textContent = license;
            resultArea.classList.remove('hidden');
        } catch (e) {
            alert(e.message);
        }
    });

    copyBtn.addEventListener('click', () => {
        const license = licenseOutput.textContent;
        navigator.clipboard.writeText(license).then(() => {
            const originalIcon = copyBtn.innerHTML;
            copyBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #4ade80;">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            `;
            setTimeout(() => {
                copyBtn.innerHTML = originalIcon;
            }, 2000);
        });
    });
});
