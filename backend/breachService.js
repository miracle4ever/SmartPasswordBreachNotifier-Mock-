// Takes an email, hashes it, and uses that hash to consistently "pick" a few fake
// ..breaches for it. Same email -> same result every time, so it feels more real
const crypto = require("crypto");
const mockBreaches = require("./mockData");

// Deterministically "assigns" breaches to an email so the same email
// always gets the same result - makes demos feel consistent
function pickMockBreaches(email) {
    const hash = crypto.createHash("sha256").update(email.toLowerCase().trim()).digest("hex");
    count = parseInt(hash.slice(0, 2), 16) % (mockBreaches.length + 1)

    if (count === 0) return [];

    let seed = parseInt(hash.slice(2, 10), 16);
    const rand = () => {
        seed = (seed * 1103515245 + 12345) & 0x7fffffff;
        return seed;
    };

    const indices = mockBreaches.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
        const j = rand() % (i + 1);
        [indices[i], indices[j]] = [indices[j], indices[i]];
    }       
    
    return indices.slice(0, count).map((i) => mockBreaches[i]);

}

module.exports = { pickMockBreaches };  