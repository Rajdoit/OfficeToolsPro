// Fixed v2.1 Unicode to DevLys 010 / Kruti Dev 010 Engine
// Handles: मॉड्यूल (ॉ), ऑनबोर्डिंग, राज्य, मण्डल, पाठ्यपुस्तक, प्रारम्भिक, संदर्भ, सम्मिलित
function unicodeToDevlys010(unicodeSubstring) {
  if (!unicodeSubstring) return '';

  const array_one = [
    "‘", "’", "“", "”", "(", ")", "{", "}", "=", "।", "?", "-", "µ", "॰", ",", ".", "् ",
    "०", "१", "२", "३", "४", "५", "६", "७", "८", "९", "x",
    "फ़्", "क़", "ख़", "ग़", "ज़्", "ज़", "ड़", "ढ़", "फ़", "य़", "ऱ", "ऩ",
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

  let modified = unicodeSubstring;

  // 1. Move 'ि' before the full consonant cluster
  let posF = modified.indexOf("ि");
  while (posF !== -1) {
    let cluster = modified.charAt(posF - 1);
    let start = modified.substring(0, posF - 1);
    let idx = posF - 2;
    while (idx >= 1 && modified.charAt(idx) === "्") {
      cluster = modified.charAt(idx - 1) + "्" + cluster;
      start = modified.substring(0, idx - 1);
      idx -= 2;
    }
    modified = start + "f" + cluster + modified.substring(posF + 1);
    posF = modified.indexOf("ि");
  }

  // 2. Reph ('र्') placement after syllable + matras (including 'ॉ')
  let rephIdx = modified.indexOf("र्");
  while (rephIdx !== -1) {
    if (rephIdx + 2 >= modified.length) break;
    let base = modified.charAt(rephIdx + 2);
    let pos = rephIdx + 3;
    while (pos < modified.length && "ाीुूेैोौृॉंःँ्".indexOf(modified.charAt(pos)) !== -1) {
      if (modified.charAt(pos) === "्" && pos + 1 < modified.length) {
        base += modified.charAt(pos) + modified.charAt(pos + 1);
        pos += 2;
      } else {
        base += modified.charAt(pos);
        pos++;
      }
    }
    modified = modified.substring(0, rephIdx) + base + "Z" + modified.substring(pos);
    rephIdx = modified.indexOf("र्", rephIdx + 1);
  }

  // 3. Replace all mappings
  for (let i = 0; i < array_one.length; i++) {
    let idx = modified.indexOf(array_one[i]);
    while (idx !== -1) {
      modified = modified.replace(array_one[i], array_two[i]);
      idx = modified.indexOf(array_one[i]);
    }
  }

  // 4. Final cleanup
  return modified.replace(/fZ/g, "Zf").replace(/ि/g, "f");
}

function splitHindiAndEnglish(text) {
  const regex = /([\u0900-\u097F]+(?:\s+[\u0900-\u097F]+)*)/g;
  const parts = [];
  let lastIndex = 0, match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push({ isHindi: false, text: text.slice(lastIndex, match.index) });
    parts.push({ isHindi: true, text: match[0] });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) parts.push({ isHindi: false, text: text.slice(lastIndex) });
  return parts;
}