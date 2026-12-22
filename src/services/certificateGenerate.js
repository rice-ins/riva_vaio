// Tạo giấy chứng nhận thành tích xuất sắc: ghép họ tên và lớp / trường của thí sinh lên
// phôi PDF. Chạy trong trình duyệt của admin; file tạo ra được tải lên như
// chứng chỉ upload tay (tên <SBD>.pdf).
//
// Phôi có chữ ký và con dấu nên KHÔNG để trong repo hay public/: admin chọn
// file phôi từ máy mỗi lần tạo. Font là Tinos (SIL OFL, cùng kích thước chữ
// với Times New Roman của phôi), nằm trong public/certificate/fonts.
//
// Vị trí, cỡ chữ, màu đo từ file mẫu "GIẤY CHỨNG NHẬN VAIO (1).pdf" (A4
// ngang 841.89 x 595.28 pt). Đổi phôi có bố cục khác thì đo lại LAYOUT.

const FONT_BASE = `${process.env.PUBLIC_URL || ''}/certificate/fonts`;

const FONT_URL = {
  bold: `${FONT_BASE}/Tinos-Bold.ttf`,
  italic: `${FONT_BASE}/Tinos-Italic.ttf`,
};

// Khổ phôi mẫu (pt). Phôi khác khổ quá 2 pt thì báo admin kiểm tra.
const TEMPLATE_SIZE = { width: 841.89, height: 595.28 };
const SIZE_TOLERANCE = 2;

// y là đường chân chữ tính từ mép trên trang. Chữ căn giữa theo trang; dòng
// dài hơn maxWidth thì thu nhỏ cỡ chữ (không nhỏ hơn minSize).
const LAYOUT = {
  name: {
    font: 'bold',
    size: 39,
    minSize: 20,
    maxWidth: 550,
    y: 277.5,
    color: '#D70007',
  },
  school: {
    font: 'italic',
    size: 17,
    minSize: 10,
    maxWidth: 550,
    y: 302.9,
    color: '#0D2348',
  },
};

let assetsPromise = null;

const fetchBytes = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Không tải được ${url}`);
  return response.arrayBuffer();
};

// Thư viện PDF và font (khoảng 1.2 MB) chỉ tải khi admin dùng lần đầu, rồi
// dùng lại cho các lần sau.
const loadCertificateAssets = () => {
  if (!assetsPromise) {
    assetsPromise = Promise.all([
      import('pdf-lib'),
      import('@pdf-lib/fontkit'),
      fetchBytes(FONT_URL.bold),
      fetchBytes(FONT_URL.italic),
    ])
      .then(([pdfLib, fontkit, fontBold, fontItalic]) => ({
        pdfLib,
        fontkit: fontkit.default || fontkit,
        fontBytes: { bold: fontBold, italic: fontItalic },
      }))
      .catch((error) => {
        assetsPromise = null;
        throw error;
      });
  }
  return assetsPromise;
};

const collapseSpaces = (value) =>
  String(value || '')
    .replace(/\s+/g, ' ')
    .trim();

const formatName = (fullName) =>
  collapseSpaces(fullName).toLocaleUpperCase('vi-VN');

// "Lớp 12 - Trường THPT Chuyên Lê Quý Đôn" như file mẫu. Rút gọn tên cấp
// học cho vừa dòng và thêm chữ "Trường" khi dữ liệu chưa có.
const formatSchoolLine = (grade, school) => {
  const gradeText = collapseSpaces(grade).replace(/^lớp\s*/i, '');
  let schoolText = collapseSpaces(school)
    .replace(/Trung học Phổ thông/gi, 'THPT')
    .replace(/Trung học Cơ sở/gi, 'THCS')
    .replace(/Tiểu học/gi, 'TH');
  if (schoolText && !/^trường\b/i.test(schoolText))
    schoolText = `Trường ${schoolText}`;

  return [gradeText && `Lớp ${gradeText}`, schoolText]
    .filter(Boolean)
    .join(' - ');
};

// '#D70007' → rgb(0.84, 0, 0.03) của pdf-lib.
const hexToRgb = (rgb, hex) => {
  const [r, g, b] = [1, 3, 5].map(
    (start) => parseInt(hex.slice(start, start + 2), 16) / 255,
  );
  return rgb(r, g, b);
};

const drawCentered = (page, text, spec, font, rgb) => {
  if (!text) return;
  let { size } = spec;
  let width = font.widthOfTextAtSize(text, size);
  if (width > spec.maxWidth) {
    size = Math.max(spec.minSize, size * (spec.maxWidth / width));
    width = font.widthOfTextAtSize(text, size);
  }
  const { width: pageWidth, height: pageHeight } = page.getSize();
  page.drawText(text, {
    x: (pageWidth - width) / 2,
    y: pageHeight - spec.y,
    size,
    font,
    color: hexToRgb(rgb, spec.color),
  });
};

// Đọc file phôi admin chọn: trả về bytes để tạo, cùng cảnh báo nếu phôi
// không phải 1 trang A4 ngang như mẫu (chữ có thể lệch chỗ). Ném lỗi nếu
// file không đọc được như PDF.
const readTemplate = async (file) => {
  const { pdfLib } = await loadCertificateAssets();
  const bytes = await file.arrayBuffer();
  const doc = await pdfLib.PDFDocument.load(bytes);
  const { width, height } = doc.getPages()[0].getSize();
  const sizeMatches =
    Math.abs(width - TEMPLATE_SIZE.width) <= SIZE_TOLERANCE &&
    Math.abs(height - TEMPLATE_SIZE.height) <= SIZE_TOLERANCE;
  return {
    bytes,
    fileName: file.name,
    pageCount: doc.getPageCount(),
    sizeMatches,
  };
};

// Trả về File PDF tên <SBD>.pdf cho một thí sinh `{ sbd, fullName, grade,
// school }` từ bytes phôi (kết quả readTemplate).
const generateCertificate = async (candidate, templateBytes) => {
  const { pdfLib, fontkit, fontBytes } = await loadCertificateAssets();
  const { PDFDocument, rgb } = pdfLib;

  const doc = await PDFDocument.load(templateBytes);
  doc.registerFontkit(fontkit);
  const fonts = {
    bold: await doc.embedFont(fontBytes.bold, { subset: true }),
    italic: await doc.embedFont(fontBytes.italic, { subset: true }),
  };

  const name = formatName(candidate.fullName);
  const page = doc.getPages()[0];
  drawCentered(page, name, LAYOUT.name, fonts[LAYOUT.name.font], rgb);
  drawCentered(
    page,
    formatSchoolLine(candidate.grade, candidate.school),
    LAYOUT.school,
    fonts[LAYOUT.school.font],
    rgb,
  );

  doc.setTitle(`Giấy chứng nhận VAIO - ${name}`);
  const bytes = await doc.save();
  return new File([bytes], `${candidate.sbd}.pdf`, {
    type: 'application/pdf',
  });
};

export {
  LAYOUT,
  formatName,
  formatSchoolLine,
  generateCertificate,
  loadCertificateAssets,
  readTemplate,
};
