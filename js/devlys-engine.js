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