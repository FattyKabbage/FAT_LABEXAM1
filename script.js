
function caesarCipher(text, shift, encrypt = true) {
    let actualShift = encrypt ? shift : (26 - shift) % 26;

    return text.split('').map(char => {
        let code = char.charCodeAt(0);

        // Upercase Letters (A-Z: 65 to 90)
        if (code >= 65 && code <= 90) {
            return String.fromCharCode(((code - 65 + actualShift) % 26) + 65);
        }

        // Lowercase Letters (a-z: 97 to 122)
        if (code >= 97 && code <= 122) {
            return String.fromCharCode(((code - 97 + actualShift) % 26) + 97);
        }

        // character still same
        return char;
    }).join('');
}

// Collect data 
function getIdentityData() {
    const name = document.getElementById('fullName').value.trim();
    const year = document.getElementById('yearLevel').value.trim();
    const course = document.getElementById('course').value.trim();
    const key = parseInt(document.getElementById('keyN').value);

    if (!name || !year || !course) {
        alert("Please fill in all fields.");
        return null;
    }

    if (isNaN(key) || key < 1 || key > 25) {
        alert("Key N must be a number between 1 and 25.");
        return null;
    }

    // Combine format exactly as required: FULL NAME | YEAR | COURSE
    const plaintext = `${name} | ${year} | ${course}`;

    return { plaintext, key };
}

// encrypt button
function handleEncrypt() {
    const data = getIdentityData();
    if (!data) return;
    
    const encryptedResult = caesarCipher(data.plaintext, data.key, true);

    document.getElementById('combinedPlaintext').textContent = data.plaintext;
    document.getElementById('outputResult').textContent = encryptedResult;
}

// Triggered when user clicks the "Decrypt" button
function handleDecrypt() {
    const data = getIdentityData();
    if (!data) return;

    // Decrypts the formatted identity plaintext back down
    const decryptedResult = caesarCipher(data.plaintext, data.key, false);

    document.getElementById('combinedPlaintext').textContent = data.plaintext;
    document.getElementById('outputResult').textContent = decryptedResult;
}
