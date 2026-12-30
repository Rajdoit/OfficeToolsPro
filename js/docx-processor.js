/* =========================================================
 * .DOCX XML PROCESSOR (Preserves Tables, Bold, Margins,
 * Header/Footer, English Words & Numbers)
 * ========================================================= */
function applyFontToRun(xmlDoc, run, fontName, W_NS) {
    let rPr = run.getElementsByTagNameNS(W_NS, 'rPr')[0];
    if (!rPr) {
        rPr = xmlDoc.createElementNS(W_NS, 'w:rPr');
        run.insertBefore(rPr, run.firstChild);
    }
    let rFonts = rPr.getElementsByTagNameNS(W_NS, 'rFonts')[0];
    if (!rFonts) {
        rFonts = xmlDoc.createElementNS(W_NS, 'w:rFonts');
        rPr.insertBefore(rFonts, rPr.firstChild);
    }
    rFonts.setAttribute('w:ascii', fontName);
    rFonts.setAttribute('w:hAnsi', fontName);
    rFonts.setAttribute('w:cs', fontName);
    rFonts.setAttribute('w:eastAsia', fontName);
}

async function convertDocxDocument(file, options = {}) {
    const protectEnglish = options.protectEnglish !== undefined ? options.protectEnglish : true;
    const convertHeaders = options.convertHeaders !== undefined ? options.convertHeaders : true;
    const targetFont = options.targetFont || 'DevLys 010';

    const arrayBuffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(arrayBuffer);

    const xmlTargets = Object.keys(zip.files).filter(name => {
        if (name === 'word/document.xml') return true;
        if (convertHeaders && /^word\/(header\d+|footer\d+)\.xml$/i.test(name)) return true;
        return false;
    });

    const parser = new DOMParser();
    const serializer = new XMLSerializer();
    const W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';

    let convertedRunsCount = 0;
    let convertedWordsCount = 0;
    let modifiedFiles = 0;

    for (const xmlPath of xmlTargets) {
        const xmlText = await zip.files[xmlPath].async('string');
        const xmlDoc = parser.parseFromString(xmlText, 'application/xml');
        const runs = Array.from(xmlDoc.getElementsByTagNameNS(W_NS, 'r'));
        let fileChanged = false;

        for (const run of runs) {
            const tNodes = Array.from(run.getElementsByTagNameNS(W_NS, 't'));
            if (tNodes.length === 0) continue;

            const combinedText = tNodes.map(t => t.textContent).join('');
            if (!hasDevanagari(combinedText)) continue;

            fileChanged = true;
            convertedRunsCount++;
            convertedWordsCount += combinedText.trim().split(/\s+/).filter(Boolean).length;

            const baseRPr = run.getElementsByTagNameNS(W_NS, 'rPr')[0];
            const parent = run.parentNode;

            if (!protectEnglish) {
                tNodes[0].textContent = unicodeToDevlys010(combinedText);
                tNodes[0].setAttribute('xml:space', 'preserve');
                for (let i = 1; i < tNodes.length; i++) tNodes[i].textContent = '';
                applyFontToRun(xmlDoc, run, targetFont, W_NS);
            } else {
                const segments = splitHindiAndEnglish(combinedText);
                const fragment = xmlDoc.createDocumentFragment();
                for (const seg of segments) {
                    const newRun = xmlDoc.createElementNS(W_NS, 'w:r');
                    if (baseRPr) newRun.appendChild(baseRPr.cloneNode(true));
                    const newT = xmlDoc.createElementNS(W_NS, 'w:t');
                    newT.setAttribute('xml:space', 'preserve');
                    if (seg.isHindi) {
                        newT.textContent = unicodeToDevlys010(seg.text);
                        newRun.appendChild(newT);
                        applyFontToRun(xmlDoc, newRun, targetFont, W_NS);
                    } else {
                        newT.textContent = seg.text;
                        newRun.appendChild(newT);
                    }
                    fragment.appendChild(newRun);
                }
                parent.replaceChild(fragment, run);
            }
        }

        if (fileChanged) {
            zip.file(xmlPath, serializer.serializeToString(xmlDoc));
            modifiedFiles++;
        }
    }

    const outBlob = await zip.generateAsync({ type: 'blob' });
    const outName = file.name.replace(/\.docx$/i, '') + `_${targetFont.replace(/\s+/g, '')}.docx`;
    saveAs(outBlob, outName);

    return { outName, modifiedFiles, convertedRunsCount, convertedWordsCount, targetFont };
}