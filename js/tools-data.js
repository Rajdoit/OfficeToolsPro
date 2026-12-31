/* =========================================================
 * OfficeTools Pro — Centralized Tools Catalog & Navigation
 * Single source of truth for Header Dropdowns, Left Sidebar
 * and Homepage Grid.
 * ========================================================= */

const OTP_CATEGORIES = [
    { id: 'hindi', label: 'Hindi Converters', short: 'Hindi Fonts', icon: 'fa-language' },
    { id: 'pdf', label: 'PDF Tools', short: 'PDF Tools', icon: 'fa-file-pdf' },
    { id: 'image', label: 'Image & Form Tools', short: 'Image & Forms', icon: 'fa-image' },
    { id: 'utility', label: 'Scan & Utilities', short: 'Scan & Utilities', icon: 'fa-toolbox' }
];

const OTP_TOOLS = [
    // Hindi Converters
    { id: 'u2d', title: 'Unicode ↔ DevLys 010 (.docx)', desc: 'Convert Word (.docx) files preserving tables, bold, alignment & English/numbers.', cat: 'hindi', icon: 'fa-file-word', accent: 'from-navy to-navy-light', file: 'unicode-to-devlys.html', popular: true },
    { id: 'live-dual', title: 'Dual-Side Live Hindi Converter', desc: 'Large screen two-way converter: Unicode ↔ DevLys 010 with instant swap & live preview.', cat: 'hindi', icon: 'fa-arrow-right-arrow-left', accent: 'from-emerald to-emerald-teal', file: 'live-hindi-converter.html', popular: true },
    { id: 'krutidev', title: 'Unicode ↔ KrutiDev 010', desc: 'Convert Hindi text & Word documents for UP, MP, Bihar & typing tests.', cat: 'hindi', icon: 'fa-font', accent: 'from-navy-light to-navy', file: 'unicode-to-krutidev.html' },
    { id: 'chanakya', title: 'Chanakya ↔ Unicode Converter', desc: 'Fast converter for DTP, printing press & newspaper layouts.', cat: 'hindi', icon: 'fa-newspaper', accent: 'from-navy to-emerald-teal', file: 'chanakya-to-unicode.html' },

    // PDF Tools
    { id: 'pdf-merge', title: 'Merge PDF Files', desc: 'Combine multiple PDF documents into one single ordered PDF.', cat: 'pdf', icon: 'fa-object-group', accent: 'from-navy to-navy-light', file: 'merge-pdf.html', popular: true },
    { id: 'pdf-split', title: 'Split / Extract PDF', desc: 'Extract specific pages or split large PDF files instantly.', cat: 'pdf', icon: 'fa-scissors', accent: 'from-emerald-teal to-navy', file: 'split-pdf.html' },
    { id: 'pdf-compress', title: 'Compress PDF (100KB)', desc: 'Reduce PDF size without losing text readability for online portals.', cat: 'pdf', icon: 'fa-file-zipper', accent: 'from-navy-light to-emerald-teal', file: 'compress-pdf.html' },
    { id: 'img-to-pdf', title: 'JPG / PNG to PDF', desc: 'Convert photos and scanned documents into a clean A4 PDF.', cat: 'pdf', icon: 'fa-file-image', accent: 'from-emerald to-navy', file: 'jpg-to-pdf.html' },

    // Image & Form Tools
    { id: 'kb-resizer', title: 'Exact KB Image Resizer', desc: 'Compress JPG/PNG to exact target size like 20KB, 50KB, or 100KB for exam forms.', cat: 'image', icon: 'fa-compress', accent: 'from-emerald to-emerald-teal', file: 'image-resizer.html', popular: true },
    { id: 'photo-date', title: 'Photo + Name & Date Maker', desc: 'Add crisp Name & Date strip under passport photo for SSC/RPSC/UPSC forms.', cat: 'image', icon: 'fa-id-badge', accent: 'from-navy to-emerald-teal', file: 'photo-name-date.html', popular: true },
    { id: 'passport-sheet', title: 'Passport Photo A4 Sheet', desc: 'Create 8, 12 or 20 ready-to-print passport photos on a single A4 sheet.', cat: 'image', icon: 'fa-table-cells', accent: 'from-emerald-teal to-navy', file: 'passport-photo-sheet.html' },

    // Scan & Utilities
    { id: 'doc-scanner', title: 'Document Scanner (Camera)', desc: 'Capture photos with phone camera & apply B&W / Magic Color filter.', cat: 'utility', icon: 'fa-camera', accent: 'from-navy to-emerald', file: 'document-scanner.html' },
    { id: 'ocr', title: 'Image to Text (OCR)', desc: 'Extract Hindi & English text from scanned images or screenshots.', cat: 'utility', icon: 'fa-eye', accent: 'from-navy-light to-emerald', file: 'image-to-text-ocr.html' },
    { id: 'age-calc', title: 'Exact Age Calculator', desc: 'Calculate exact Years, Months & Days as of any exam cut-off date.', cat: 'utility', icon: 'fa-calendar-days', accent: 'from-navy-light to-navy', file: 'age-calculator.html', popular: true },
    { id: 'word-count', title: 'Word Counter & Case Converter', desc: 'Count words/characters and convert UPPERCASE, lowercase, or Title Case.', cat: 'utility', icon: 'fa-text-height', accent: 'from-emerald-teal to-emerald', file: 'word-counter.html' },
    { id: 'qr-gen', title: 'QR Code Generator', desc: 'Create instant QR codes for UPI links, websites, Wi-Fi, or text.', cat: 'utility', icon: 'fa-qrcode', accent: 'from-charcoal to-navy', file: 'qr-generator.html' }
];
