/* =========================================================
 * EXACT v2.1 UNICODE TO DEVLYS 010 / KRUTI DEV 010 ENGINE
 * Fixes: मॉड्यूल (ॉ), ऑनबोर्डिंग, राज्य, मण्डल, पाठ्यपुस्तक,
 * प्रारम्भिक, संदर्भ, सम्मिलित, प्र, क्र, श्र, र्
 * ========================================================= */
function unicodeToDevlys010(unicodeSubstring) {
    if (!unicodeSubstring) return '';

    const array_one = [
        "‘", "’", "“", "”", "(", ")", "{", "}", "=", "।", "?", "-", "µ", "॰", ",", ".", "् ",
        "०", "१", "२", "३", "४", "५", "६", "७", "८", "९", "x",
        "फ़्", "क़", "ख़", "ग़", "ज़्", "ज़", "ड़", "ढ़", "फ़", "य़", "ऱ", "ऩ",
        "त्त्", "त्त", "क्त", "दृ", "कृ",
        "ह्न", "ह्य", "हृ", "ह्म", "ह्र", "ह्ल", "द्द", "द्ध", "द्घ", "द्य", "द्व", "ड्ड", "ड्ढ", "द्म",
        "क्ष्", "क्ष", "त्र्", "त्र", "ज्ञ", "श्र", "प्र", "क्र", "फ्र", "ट्र", "ड्र", "ढ्र", "छ्र", "ब्र", "व्र", "ग्र", "ह्र",
        "ॐ", "ऑ", "ॉ", "ं", "ः", "ँ",
        "अ", "आ", "इ", "ई", "उ", "ऊ", "ए", "ऐ", "ओ", "औ", "ऋ",
        "ा", "ि", "ी", "ु", "ू", "े", "ै", "ो", "ौ", "ृ",
        "क्", "क", "ख्", "ख", "ग्", "ग", "घ्", "घ", "ङ",
        "च्", "च", "छ्", "छ", "ज्", "ज", "झ्", "झ", "ञ्", "ञ",
        "ट्", "ट", "ठ्", "ठ", "ड्", "ड", "ढ्", "ढ", "ण्", "ण",
        "त्", "त", "थ्", "थ", "द्", "द", "ध्", "ध", "न्", "न",
        "प्", "प", "फ्", "फ", "ब्", "ब", "भ्", "भ", "म्", "म",
        "य्", "य", "र्", "र", "ल्", "ल", "ळ", "व्", "व",
        "श्", "श", "ष्", "ष", "स्", "स", "ह्", "ह",
        "्र", "्"
    ];

    const array_two = [
        "^", "*", "Þ", "ß", "¼", "½", "¿", "À", "¾", "A", "\\", "&", "&", "Œ", "]", "-", "~ ",
        "å", "ƒ", "„", "…", "†", "‡", "ˆ", "‰", "Š", "‹", "Û",
        "¶", "d", "[k", "x", "T", "t", "M+", "<+", "Q", ";", "j", "u",
        "Ù", "Ùk", "Dr", "–", "—",
        "à", "á", "â", "ã", "ä", "å", "í", "í", "î", "ï", "ð", "M~M", "<~<", "n~e",
        "{", "{k", "=", "=k", "K", "J", "iz", "Ø", "Ý", "Vª", "Mª", "<ª", "Nª", "cz", "oz", "xz", "gª",
        "§", "vkW", "kW", "a", "%", "¡",
        "v", "vk", "b", "bZ", "m", "Å", ",", ",s", "vkS", "vkS", "½",
        "k", "f", "h", "q", "w", "s", "S", "ks", "kS", "`",
        "D", "d", "[", "[k", "X", "x", "?", "?k", "³",
        "P", "p", "N", "N", "T", "t", ">", ">k", "¥", "¥",
        "V~", "V", "B~", "B", "M~", "M", "<~", "<", ".", ".k",
        "R", "r", "F", "Fk", "n~", "n", "/", "/k", "U", "u",
        "I", "i", "¶", "Q", "C", "c", "H", "Hk", "E", "e",
        "¸", ";", "Z", "j", "Y", "y", "G", "O", "o",
        "'", "'k", "\"", "\"k", "L", "l", "g~", "g",
        "z", "~"
    ];

    let modified_substring = unicodeSubstring;

    // Step 1: Move 'ि' before the full consonant cluster
    let position_of_f = modified_substring.indexOf("ि");
    while (position_of_f !== -1) {
        let cluster = modified_substring.charAt(position_of_f - 1);
        let modified_substring_start = modified_substring.substring(0, position_of_f - 1);
        let idx = position_of_f - 2;
        while (idx >= 1 && modified_substring.charAt(idx) === "्") {
            cluster = modified_substring.charAt(idx - 1) + "्" + cluster;
            modified_substring_start = modified_substring.substring(0, idx - 1);
            idx -= 2;
        }
        modified_substring = modified_substring_start + "f" + cluster + modified_substring.substring(position_of_f + 1);
        position_of_f = modified_substring.indexOf("ि");
    }

    // Step 2: Handle Reph ('र्') — place 'Z' AFTER the syllable + matras including 'ॉ'
    let reph_index = modified_substring.indexOf("र्");
    while (reph_index !== -1) {
        if (reph_index + 2 >= modified_substring.length) break;
        let base = modified_substring.charAt(reph_index + 2);
        let pos = reph_index + 3;
        while (pos < modified_substring.length && "ाीुूेैोौृॉंःँ्".indexOf(modified_substring.charAt(pos)) !== -1) {
            if (modified_substring.charAt(pos) === "्" && pos + 1 < modified_substring.length) {
                base += modified_substring.charAt(pos) + modified_substring.charAt(pos + 1);
                pos += 2;
            } else {
                base += modified_substring.charAt(pos);
                pos++;
            }
        }
        modified_substring = modified_substring.substring(0, reph_index) + base + "Z" + modified_substring.substring(pos);
        reph_index = modified_substring.indexOf("र्", reph_index + 1);
    }

    // Step 3: Replace all conjuncts, consonants, vowels & matras
    for (let i = 0; i < array_one.length; i++) {
        let idx2 = modified_substring.indexOf(array_one[i]);
        while (idx2 !== -1) {
            modified_substring = modified_substring.replace(array_one[i], array_two[i]);
            idx2 = modified_substring.indexOf(array_one[i]);
        }
    }

    // Step 4: Final reordering cleanup
    return modified_substring.replace(/fZ/g, "Zf").replace(/ि/g, "f");
}

function hasDevanagari(str) {
    return /[\u0900-\u097F]/.test(str);
}

function splitHindiAndEnglish(text) {
    const regex = /([\u0900-\u097F]+(?:\s+[\u0900-\u097F]+)*)/g;
    const parts = [];
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push({ isHindi: false, text: text.slice(lastIndex, match.index) });
        }
        parts.push({ isHindi: true, text: match[0] });
        lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
        parts.push({ isHindi: false, text: text.slice(lastIndex) });
    }
    return parts;
}

/* =========================================================
 * REVERSE CONVERTER: DEVLYS 010 / KRUTI DEV 010 -> UNICODE
 * ========================================================= */
function devlys010ToUnicode(devlysText) {
    if (!devlysText) return '';

    const array_one = [
        "vkW", "kW", "vkS", "vks", "vk", "v", "bZ", "b", "Å", "m", ",s", ",", "½",
        "ñ", "Q+Z", "sas", "aa", ")Z", "ZZ", "‘", "’", "“", "”",
        "å", "ƒ", "„", "…", "†", "‡", "ˆ", "‰", "Š", "‹",
        "¶+", "d+", "[+k", "[+", "x+", "T+", "t+", "M+", "<+", "Q+", ";+", "j+", "u+",
        "Ùk", "Ù", "Dr", "–", "—", "é", "™", "=kk", "f=k",
        "à", "á", "â", "ã", "ä", "å", "í", "î", "ï", "ð",
        "{k", "{", "=", "«", "Nî", "Vî", "Bî", "Mî", "<î",
        "|", "K", "}", "J", "Vª", "Mª", "<ª", "Nª", "Ø", "Ý",
        "iz", "cz", "oz", "xz", "gª",
        "D", "d", "[", "X", "x", "?", "³",
        "P", "p", "N", "T", "t", ">", "¥",
        "V~", "V", "B~", "B", "M~", "M", "<~", "<", ".",
        "R", "r", "F", "n~", "n", "/", "U", "u",
        "I", "i", "¶", "Q", "C", "c", "H", "E", "e",
        "¸", ";", "j", "Y", "y", "G", "O", "o",
        "'", """, "L", "l", "g~", "g",
        "ks", "kS", "k", "h", "q", "w", "`", "s", "S",
        "a", "¡", "%", "W", "·", "~", "z", "A", "§", "^", "*", "Þ", "ß", "¼", "½", "¿", "À", "¾", "&", "]", "-", "\"
    ];

    const array_two = [
        "ऑ", "ॉ", "औ", "ओ", "आ", "अ", "ई", "इ", "ऊ", "उ", "ऐ", "ए", "ऋ",
        "॰", "फ़्", "ें", "ं", "र्)", "Z", "‘", "’", "“", "”",
        "०", "१", "२", "३", "४", "५", "६", "७", "८", "९",
        "फ़्", "क़", "ख़", "ख़्", "ग़", "ज़्", "ज़", "ड़", "ढ़", "फ़", "य़", "ऱ", "ऩ",
        "त्त", "त्त्", "क्त", "दृ", "कृ", "न्न", "न्न्", "=k", "f=",
        "ह्न", "ह्य", "हृ", "ह्म", "ह्र", "ह्ल", "द्ध", "द्घ", "द्य", "द्व",
        "क्ष", "क्ष्", "त्र", "त्र्", "छ्य", "ट्य", "ठ्य", "ड्य", "ढ्य",
        "द्य", "ज्ञ", "द्व", "श्र", "ट्र", "ड्र", "ढ्र", "छ्र", "क्र", "फ्र",
        "प्र", "ब्र", "व्र", "ग्र", "ह्र",
        "क्", "क", "ख्", "ग्", "ग", "घ्", "ङ",
        "च्", "च", "छ", "ज्", "ज", "झ्", "ञ",
        "ट्", "ट", "ठ्", "ठ", "ड्", "ड", "ढ्", "ढ", "ण्",
        "त्", "त", "थ्", "थ", "द्", "द", "ध्", "न्", "न",
        "प्", "प", "फ्", "फ", "ब्", "ब", "भ्", "म्", "म",
        "य्", "य", "र", "ल्", "ल", "ळ", "व्", "व",
        "श्", "ष्", "स्", "स", "ह्", "ह",
        "ो", "ौ", "ा", "ी", "ु", "ू", "ृ", "े", "ै",
        "ं", "ँ", "ः", "ॅ", "ऽ", "्", "्र", "।", "ॐ", "‘", "’", "“", "”", "(", ")", "{", "}", "=", "-", ",", ".", "?"
    ];

    let modified = devlysText;

    // 1. Replace basic tokens
    for (let i = 0; i < array_one.length; i++) {
        let idx = modified.indexOf(array_one[i]);
        while (idx !== -1) {
            modified = modified.replace(array_one[i], array_two[i]);
            idx = modified.indexOf(array_one[i]);
        }
    }

    // 2. Clean common halant + matra combinations
    modified = modified.replace(/([क-हक़-य़])्ा/g, "$1");
    modified = modified.replace(/क्ा/g, "क");
    modified = modified.replace(/ख्ा/g, "ख");
    modified = modified.replace(/ग्ा/g, "ग");
    modified = modified.replace(/घ्ा/g, "घ");
    modified = modified.replace(/च्ा/g, "च");
    modified = modified.replace(/ज्ा/g, "ज");
    modified = modified.replace(/झ्ा/g, "झ");
    modified = modified.replace(/ण्ा/g, "ण");
    modified = modified.replace(/त्ा/g, "त");
    modified = modified.replace(/थ्ा/g, "थ");
    modified = modified.replace(/ध्ा/g, "ध");
    modified = modified.replace(/न्ा/g, "न");
    modified = modified.replace(/प्ा/g, "प");
    modified = modified.replace(/ब्ा/g, "ब");
    modified = modified.replace(/भ्ा/g, "भ");
    modified = modified.replace(/म्ा/g, "म");
    modified = modified.replace(/य्ा/g, "य");
    modified = modified.replace(/ल्ा/g, "ल");
    modified = modified.replace(/व्ा/g, "व");
    modified = modified.replace(/श्ा/g, "श");
    modified = modified.replace(/ष्ा/g, "ष");
    modified = modified.replace(/स्ा/g, "स");
    modified = modified.replace(/क्ष्ा/g, "क्ष");
    modified = modified.replace(/त्र्ा/g, "त्र");

    // 3. Reorder 'f' (chhoti i matra) AFTER the consonant cluster
    let posF = modified.indexOf("f");
    while (posF !== -1 && posF + 1 < modified.length) {
        let cluster = modified.charAt(posF + 1);
        let nextPos = posF + 2;
        while (nextPos < modified.length && modified.charAt(nextPos) === "्" && nextPos + 1 < modified.length) {
            cluster += "्" + modified.charAt(nextPos + 1);
            nextPos += 2;
        }
        modified = modified.substring(0, posF) + cluster + "ि" + modified.substring(nextPos);
        posF = modified.indexOf("f", posF + cluster.length);
    }

    // 4. Reorder Reph ('Z') BEFORE the consonant syllable
    let posZ = modified.indexOf("Z");
    while (posZ > 0) {
        let left = posZ - 1;
        while (left >= 0 && "ाीुूेैोौृॉंःँ".indexOf(modified.charAt(left)) !== -1) {
            left--;
        }
        if (left < 0) break;
        const before = modified.substring(0, left);
        const syllable = modified.substring(left, posZ);
        const after = modified.substring(posZ + 1);
        modified = before + "र्" + syllable + after;
        posZ = modified.indexOf("Z", left + syllable.length + 2);
    }

    return modified;
}
