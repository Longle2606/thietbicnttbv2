import * as XLSX from 'xlsx';
import { Computer, EquipmentStatus, Monitor, Printer, Tool } from '../types';

export const STATUS_LABELS: Record<EquipmentStatus, string> = {
  hoat_dong: 'Hoạt động',
  hu_hong: 'Đã hư hỏng',
  thanh_ly: 'Đã thanh lý',
};

// Hàm hỗ trợ làm sạch tên file để tránh lỗi lưu file trên hệ điều hành
const sanitizeFileName = (str: string): string => {
  return str.replace(/[^a-zA-Z0-9_àáảãạâầấẩẫậăằắẳẵặèéẻẽẹêềếểễệđìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ-]/gi, '_');
};

export const parseStatusFromText = (text: string): EquipmentStatus => {
  if (!text) return 'hoat_dong';
  const str = text.toString().toLowerCase().trim();
  if (str.includes('hư') || str.includes('hỏng') || str.includes('hong')) return 'hu_hong';
  if (str.includes('thanh lý') || str.includes('thanh ly')) return 'thanh_ly';
  return 'hoat_dong';
};

export const formatCurrency = (amount: number): string => {
  if (amount === undefined || amount === null || isNaN(amount)) return '0 VNĐ';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

// 1. TẢI FILE MẪU EXCEL (Bổ sung mẫu CCDC)
export const downloadTemplate = (type: 'man_hinh' | 'may_tinh' | 'may_in' | 'cong_cu') => {
  const wb = XLSX.utils.book_new();

  if (type === 'man_hinh') {
    const headers = ['Mã Quản Lý (*)', 'Tên Màn Hình (*)', 'Khoa Phòng (*)', 'Tình Trạng (Hoạt động/Đã hư hỏng/Đã thanh lý)', 'Ghi Chú'];
    const sampleRows = [
      ['MH-KKB-03', 'Dell P2419H 24" IPS', 'Khoa Khám Bệnh', 'Hoạt động', 'Mới nhập'],
      ['MH-KCC-02', 'HP EliteDisplay E243 23.8"', 'Khoa Cấp Cứu', 'Hoạt động', 'Sử dụng phòng trực'],
    ];
    const ws = XLSX.utils.aoa_to_sheet([headers, ...sampleRows]);
    ws['!cols'] = [{ wch: 18 }, { wch: 30 }, { wch: 22 }, { wch: 25 }, { wch: 25 }];
    XLSX.utils.book_append_sheet(wb, ws, 'Mau_Nhap_ManHinh');
    XLSX.writeFile(wb, 'Mau_Nhap_ManHinh.xlsx');
  } else if (type === 'may_tinh') {
    const headers = [
      'Mã Quản Lý (*)',
      'Cấu Hình',
      'RAM',
      'Vị Trí Sử Dụng',
      'Khoa Phòng (*)',
      'Mã Màn Hình (Map với Mã QL Màn Hình)',
      'Năm Sử Dụng',
      'Nguyên Giá (VNĐ)',
      'Tình Trạng (Hoạt động/Đã hư hỏng/Đã thanh lý)'
    ];
    const sampleRows = [
      ['PC-KKB-05', 'Intel Core i5-11400 / SSD 512GB', '16GB DDR4', 'Bàn số 3 - Phòng Khám Ngoại', 'Khoa Khám Bệnh', 'MH-KKB-03', 2022, 13500000, 'Hoạt động'],
      ['PC-KCC-03', 'Intel Core i7-12700 / SSD 512GB', '16GB DDR4', 'Bàn trực điều dưỡng', 'Khoa Cấp Cứu', 'MH-KCC-02', 2023, 17800000, 'Hoạt động'],
    ];
    const ws = XLSX.utils.aoa_to_sheet([headers, ...sampleRows]);
    ws['!cols'] = [{ wch: 16 }, { wch: 38 }, { wch: 14 }, { wch: 30 }, { wch: 22 }, { wch: 22 }, { wch: 14 }, { wch: 18 }, { wch: 25 }];
    XLSX.utils.book_append_sheet(wb, ws, 'Mau_Nhap_MayTinh');
    XLSX.writeFile(wb, 'Mau_Nhap_MayTinh.xlsx');
  } else if (type === 'may_in') {
    const headers = [
      'Mã Quản Lý (*)',
      'Tên Máy In (*)',
      'Khoa Phòng (*)',
      'Năm Sử Dụng',
      'Nguyên Giá (VNĐ)',
      'Tình Trạng (Hoạt động/Đã hư hỏng/Đã thanh lý)'
    ];
    const sampleRows = [
      ['IN-KKB-03', 'Canon LBP 2900 (Laser trắng đen)', 'Khoa Khám Bệnh', 2021, 4100000, 'Hoạt động'],
      ['IN-KT-02', 'HP LaserJet Pro M404dn', 'Phòng Kế Toán', 2022, 6800000, 'Hoạt động'],
    ];
    const ws = XLSX.utils.aoa_to_sheet([headers, ...sampleRows]);
    ws['!cols'] = [{ wch: 16 }, { wch: 35 }, { wch: 22 }, { wch: 14 }, { wch: 18 }, { wch: 25 }];
    XLSX.utils.book_append_sheet(wb, ws, 'Mau_Nhap_MayIn');
    XLSX.writeFile(wb, 'Mau_Nhap_MayIn.xlsx');
  } else if (type === 'cong_cu') {
    const headers = [
      'Số Hiệu CCDC (*)',
      'Tên CCDC / Thiết Bị (*)',
      'Khoa Phòng (*)',
      'Số Lượng',
      'Đơn Vị Tính',
      'Năm Sử Dụng',
      'Thành Tiền (VNĐ)',
      'Năm Kiểm Kê',
      'Tình Trạng',
      'Ghi Chú'
    ];
    const sampleRows = [
      ['CCDC-001', 'Bộ lưu điện UPS 1000VA', 'Khoa Khám Bệnh', 2, 'Cái', 2022, 2500000, 2024, 'Hoạt động tốt', 'Còn bảo hành'],
      ['CCDC-002', 'Bàn làm việc gỗ 1.2m', 'Phòng Kế Toán', 1, 'Bộ', 2020, 1800000, 2024, 'Bị hỏng', 'Chờ thanh lý']
    ];
    const ws = XLSX.utils.aoa_to_sheet([headers, ...sampleRows]);
    ws['!cols'] = [{ wch: 18 }, { wch: 30 }, { wch: 22 }, { wch: 10 }, { wch: 12 }, { wch: 14 }, { wch: 16 }, { wch: 14 }, { wch: 18 }, { wch: 25 }];
    XLSX.utils.book_append_sheet(wb, ws, 'Mau_Nhap_CCDC');
    XLSX.writeFile(wb, 'Mau_Nhap_CCDC.xlsx');
  }
};

// 2. NHẬP FILE EXCEL (PARSER - Hỗ trợ Công Cụ)
export interface ParsedImportResult {
  monitors: Partial<Monitor>[];
  computers: Partial<Computer>[];
  printers: Partial<Printer>[];
  tools: Partial<Tool>[];
  errors: string[];
}

export const parseExcelFile = async (
  file: File, 
  type: 'man_hinh' | 'may_tinh' | 'may_in' | 'cong_cu'
): Promise<ParsedImportResult> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const jsonRows = XLSX.utils.sheet_to_json<Record<string, any>>(sheet, { defval: '' });

        const result: ParsedImportResult = {
          monitors: [],
          computers: [],
          printers: [],
          tools: [],
          errors: []
        };

        if (!jsonRows || jsonRows.length === 0) {
          result.errors.push('File Excel không có dữ liệu!');
          return resolve(result);
        }

        jsonRows.forEach((row, idx) => {
          const rowNum = idx + 2;

          if (type === 'man_hinh') {
            const maQuanLy = (row['Mã Quản Lý (*)'] || row['Mã Quản Lý'] || row['Mã quản lý'] || '').toString().trim();
            const ten = (row['Tên Màn Hình (*)'] || row['Tên Màn Hình'] || row['Tên màn hình'] || '').toString().trim();
            const khoaPhong = (row['Khoa Phòng (*)'] || row['Khoa Phòng'] || row['Khoa phòng'] || '').toString().trim();
            const tinhTrangText = row['Tình Trạng (Hoạt động/Đã hư hỏng/Đã thanh lý)'] || row['Tình Trạng'] || 'Hoạt động';
            const ghiChu = (row['Ghi Chú'] || row['Ghi chú'] || '').toString().trim();

            if (!maQuanLy || !ten || !khoaPhong) {
              result.errors.push(`Dòng ${rowNum}: Thiếu thông tin bắt buộc (Mã quản lý, Tên, hoặc Khoa phòng)`);
            } else {
              result.monitors.push({ maQuanLy, ten, khoaPhong, tinhTrang: parseStatusFromText(tinhTrangText), ghiChu });
            }
          } else if (type === 'may_tinh') {
            const maQuanLy = (row['Mã Quản Lý (*)'] || row['Mã Quản Lý'] || row['Mã quản lý'] || '').toString().trim();
            const cauHinh = (row['Cấu Hình'] || row['Cấu hình'] || '').toString().trim();
            const ram = (row['RAM'] || row['Ram'] || '').toString().trim();
            const viTriSuDung = (row['Vị Trí Sử Dụng'] || row['Vị trí sử dụng'] || '').toString().trim();
            const khoaPhong = (row['Khoa Phòng (*)'] || row['Khoa Phòng'] || row['Khoa phòng'] || '').toString().trim();
            const maManHinh = (row['Mã Màn Hình (Map với Mã QL Màn Hình)'] || row['Mã Màn Hình'] || '').toString().trim();
            const namSuDung = parseInt(row['Năm Sử Dụng'] || '2023', 10) || new Date().getFullYear();
            const nguyenGia = parseFloat((row['Nguyên Giá (VNĐ)'] || row['Nguyên Giá'] || '0').toString().replace(/[^0-9.]/g, '')) || 0;
            const tinhTrangText = row['Tình Trạng (Hoạt động/Đã hư hỏng/Đã thanh lý)'] || row['Tình Trạng'] || 'Hoạt động';

            if (!maQuanLy || !khoaPhong) {
              result.errors.push(`Dòng ${rowNum}: Thiếu Mã quản lý hoặc Khoa phòng`);
            } else {
              result.computers.push({
                maQuanLy, cauHinh, ram, viTriSuDung, khoaPhong, maManHinh, namSuDung, nguyenGia,
                tinhTrang: parseStatusFromText(tinhTrangText), lichSuSuaChua: []
              });
            }
          } else if (type === 'may_in') {
            const maQuanLy = (row['Mã Quản Lý (*)'] || row['Mã Quản Lý'] || row['Mã quản lý'] || '').toString().trim();
            const ten = (row['Tên Máy In (*)'] || row['Tên Máy In'] || row['Tên máy in'] || '').toString().trim();
            const khoaPhong = (row['Khoa Phòng (*)'] || row['Khoa Phòng'] || row['Khoa phòng'] || '').toString().trim();
            const namSuDung = parseInt(row['Năm Sử Dụng'] || '2023', 10) || new Date().getFullYear();
            const nguyenGia = parseFloat((row['Nguyên Giá (VNĐ)'] || row['Nguyên Giá'] || '0').toString().replace(/[^0-9.]/g, '')) || 0;
            const tinhTrangText = row['Tình Trạng (Hoạt động/Đã hư hỏng/Đã thanh lý)'] || row['Tình Trạng'] || 'Hoạt động';

            if (!maQuanLy || !ten || !khoaPhong) {
              result.errors.push(`Dòng ${rowNum}: Thiếu thông tin bắt buộc (Mã quản lý, Tên máy in, hoặc Khoa phòng)`);
            } else {
              result.printers.push({
                maQuanLy, ten, khoaPhong, namSuDung, nguyenGia,
                tinhTrang: parseStatusFromText(tinhTrangText), lichSuSuaChua: []
              });
            }
          } else if (type === 'cong_cu') {
            const soHieuCCDC = (row['Số Hiệu CCDC (*)'] || row['Số Hiệu CCDC'] || row['Mã CCDC'] || '').toString().trim();
            const tenCCDC = (row['Tên CCDC / Thiết Bị (*)'] || row['Tên CCDC'] || row['Tên CCDC / Thiết Bị'] || '').toString().trim();
            const khoaPhong = (row['Khoa Phòng (*)'] || row['Khoa Phòng'] || row['Khoa phòng'] || '').toString().trim();
            const soLuong = parseInt(row['Số Lượng'] || '1', 10) || 1;
            const donViTinh = (row['Đơn Vị Tính'] || 'Cái').toString().trim();
            const namSuDung = (row['Năm Sử Dụng'] || '').toString().trim();
            const giaTien = parseFloat((row['Thành Tiền (VNĐ)'] || row['Giá Tiền (VNĐ)'] || row['Giá Tiền'] || '0').toString().replace(/[^0-9.]/g, '')) || 0;
            const namKiemKe = (row['Năm Kiểm Kê'] || new Date().getFullYear().toString()).toString().trim();
            const tinhTrang = (row['Tình Trạng'] || 'Hoạt động tốt').toString().trim();
            const ghiChu = (row['Ghi Chú'] || '').toString().trim();

            if (!soHieuCCDC || !tenCCDC || !khoaPhong) {
              result.errors.push(`Dòng ${rowNum}: Thiếu thông tin bắt buộc (Số hiệu CCDC, Tên CCDC, hoặc Khoa phòng)`);
            } else {
              result.tools.push({
                soHieuCCDC, tenCCDC, khoaPhong, soLuong, donViTinh,
                namSuDung, giaTien, namKiemKe, tinhTrang, ghiChu
              });
            }
          }
        });

        resolve(result);
      } catch (err: any) {
        resolve({
          monitors: [], computers: [], printers: [], tools: [],
          errors: ['Lỗi đọc file Excel: ' + (err.message || 'Cấu trúc file không hợp lệ')]
        });
      }
    };
    reader.readAsArrayBuffer(file);
  });
};

// 3. XUẤT TẤT CẢ HOẶC THEO KHOA PHÒNG CHO THIẾT BỊ THƯỜNG
export const exportEquipmentToExcel = (
  computers: Computer[],
  printers: Printer[],
  monitors: Monitor[],
  departmentFilter: string = 'all'
) => {
  const isAll = departmentFilter === 'all';
  const filteredComputers = isAll ? computers : computers.filter(c => c.khoaPhong === departmentFilter);
  const filteredPrinters = isAll ? printers : printers.filter(p => p.khoaPhong === departmentFilter);
  const filteredMonitors = isAll ? monitors : monitors.filter(m => m.khoaPhong === departmentFilter);

  const wb = XLSX.utils.book_new();

  // Sheet 1: Máy Tính
  const computerRows = filteredComputers.map((c, idx) => ({
    'STT': idx + 1,
    'Mã Quản Lý': c.maQuanLy,
    'Khoa Phòng': c.khoaPhong,
    'Vị Trí Sử Dụng': c.viTriSuDung,
    'Cấu Hình': c.cauHinh,
    'RAM': c.ram,
    'Mã Màn Hình Gán': c.maManHinh || 'Không có',
    'Năm Sử Dụng': c.namSuDung,
    'Nguyên Giá (VNĐ)': c.nguyenGia,
    'Tình Trạng': STATUS_LABELS[c.tinhTrang],
    'Số Lần Sửa Chữa': c.lichSuSuaChua.length,
    'Lịch Sử Sửa Chữa Chi Tiết': c.lichSuSuaChua.length > 0
      ? c.lichSuSuaChua.map((r, rIdx) => `[Lần ${rIdx + 1} - ${r.ngaySua}] ${r.noiDung} (${r.donViSua})`).join(' | ')
      : 'Chưa có sửa chữa',
  }));
  const wsComputers = XLSX.utils.json_to_sheet(computerRows);
  wsComputers['!cols'] = [
    { wch: 6 }, { wch: 15 }, { wch: 22 }, { wch: 28 }, { wch: 38 }, { wch: 14 },
    { wch: 18 }, { wch: 14 }, { wch: 18 }, { wch: 16 }, { wch: 16 }, { wch: 65 }
  ];
  XLSX.utils.book_append_sheet(wb, wsComputers, 'Danh Sách Máy Tính');

  // Sheet 2: Máy In
  const printerRows = filteredPrinters.map((p, idx) => ({
    'STT': idx + 1,
    'Mã Quản Lý': p.maQuanLy,
    'Tên Máy In': p.ten,
    'Khoa Phòng': p.khoaPhong,
    'Năm Sử Dụng': p.namSuDung,
    'Nguyên Giá (VNĐ)': p.nguyenGia,
    'Tình Trạng': STATUS_LABELS[p.tinhTrang],
    'Số Lần Sửa Chữa': p.lichSuSuaChua.length,
    'Lịch Sử Sửa Chữa Chi Tiết': p.lichSuSuaChua.length > 0
      ? p.lichSuSuaChua.map((r, rIdx) => `[Lần ${rIdx + 1} - ${r.ngaySua}] ${r.noiDung} (${r.donViSua})`).join(' | ')
      : 'Chưa có sửa chữa',
  }));
  const wsPrinters = XLSX.utils.json_to_sheet(printerRows);
  wsPrinters['!cols'] = [
    { wch: 6 }, { wch: 15 }, { wch: 32 }, { wch: 22 }, { wch: 14 },
    { wch: 18 }, { wch: 16 }, { wch: 16 }, { wch: 65 }
  ];
  XLSX.utils.book_append_sheet(wb, wsPrinters, 'Danh Sách Máy In');

  // Sheet 3: Màn Hình
  const monitorRows = filteredMonitors.map((m, idx) => ({
    'STT': idx + 1,
    'Mã Quản Lý': m.maQuanLy,
    'Tên Màn Hình': m.ten,
    'Khoa Phòng': m.khoaPhong,
    'Tình Trạng': STATUS_LABELS[m.tinhTrang],
    'Ghi Chú': m.ghiChu || ''
  }));
  const wsMonitors = XLSX.utils.json_to_sheet(monitorRows);
  wsMonitors['!cols'] = [{ wch: 6 }, { wch: 16 }, { wch: 32 }, { wch: 22 }, { wch: 16 }, { wch: 30 }];
  XLSX.utils.book_append_sheet(wb, wsMonitors, 'Danh Sách Màn Hình');

  const fileName = isAll
    ? `BaoCao_ThietBi_TatCaKhoa_${new Date().toISOString().slice(0, 10)}.xlsx`
    : `BaoCao_ThietBi_${sanitizeFileName(departmentFilter)}_${new Date().toISOString().slice(0, 10)}.xlsx`;

  XLSX.writeFile(wb, fileName);
};

// 4. XUẤT DỮ LIỆU CÔNG CỤ DỤNG CỤ (CCDC) KÈM TIÊU ĐỀ VÀ LỌC THEO NĂM/KHOA PHÒNG
export const exportToolsToExcel = (
  tools: Tool[],
  selectedYear: string = 'all',
  departmentFilter: string = 'all'
) => {
  let filteredTools = [...tools];

  // Lọc theo Khoa phòng nếu có chọn
  if (departmentFilter !== 'all') {
    filteredTools = filteredTools.filter(t => t.khoaPhong === departmentFilter);
  }

  // Lọc theo Năm kiểm kê nếu có chọn
  if (selectedYear !== 'all' && selectedYear) {
    filteredTools = filteredTools.filter(t => String(t.namKiemKe) === String(selectedYear));
  }

  if (filteredTools.length === 0) {
    alert('Không có dữ liệu công cụ/dụng cụ để xuất!');
    return;
  }

  const wb = XLSX.utils.book_new();

  // 1. Tạo các dòng tiêu đề báo cáo phía trên
  const titleInfo = [
    ['BÁO CÁO KIỂM KÊ CÔNG CỤ, DỤNG CỤ'],
    [`Năm kiểm kê: ${selectedYear !== 'all' ? selectedYear : 'Tất cả các năm'} | Khoa phòng: ${departmentFilter !== 'all' ? departmentFilter : 'Tất cả các khoa'}`],
    [`Ngày xuất báo cáo: ${new Date().toLocaleDateString('vi-VN')}`],
    [] // Dòng trống ngăn cách
  ];

  // 2. Tiêu đề cột dữ liệu
  const headers = [
    'STT',
    'Số Hiệu CCDC',
    'Tên CCDC / Thiết Bị',
    'Khoa / Phòng',
    'Số Lượng',
    'Đơn Vị Tính',
    'Năm Sử Dụng',
    'Thành Tiền (VNĐ)',
    'Năm Kiểm Kê',
    'Tình Trạng',
    'Ghi Chú'
  ];

  // 3. Dữ liệu các dòng CCDC
  const dataRows = filteredTools.map((t, idx) => [
    idx + 1,
    t.soHieuCCDC || '',
    t.tenCCDC || '',
    t.khoaPhong || '',
    t.soLuong || 0,
    t.donViTinh || 'Cái',
    t.namSuDung || '',
    t.giaTien || 0,
    t.namKiemKe || '',
    t.tinhTrang || '',
    t.ghiChu || ''
  ]);

  // Ghép toàn bộ lại thành mảng 2 chiều (array of arrays)
  const finalSheetData = [...titleInfo, headers, ...dataRows];

  const ws = XLSX.utils.aoa_to_sheet(finalSheetData);

  // Đặt độ rộng cột cho đẹp
  ws['!cols'] = [
    { wch: 6 },  // STT
    { wch: 18 }, // Số hiệu
    { wch: 32 }, // Tên CCDC
    { wch: 25 }, // Khoa Phòng
    { wch: 10 }, // Số lượng
    { wch: 12 }, // Đơn vị tính
    { wch: 14 }, // Năm sử dụng
    { wch: 16 }, // Thành tiền
    { wch: 14 }, // Năm kiểm kê
    { wch: 18 }, // Tình trạng
    { wch: 30 }  // Ghi chú
  ];

  // Gộp ô (Merge) cho các dòng tiêu đề phía trên nhìn cân đối
  ws['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 6 } }, // Tiêu đề chính
    { s: { r: 1, c: 0 }, e: { r: 1, c: 6 } }, // Dòng thông tin năm / khoa
    { s: { r: 2, c: 0 }, e: { r: 2, c: 6 } }  // Ngày xuất báo cáo
  ];

  XLSX.utils.book_append_sheet(wb, ws, 'Danh Sách CCDC');

  const yearStr = selectedYear !== 'all' ? `_Nam${selectedYear}` : '';
  const deptStr = departmentFilter !== 'all' ? `_${sanitizeFileName(departmentFilter)}` : '';
  const fileName = `Danh_Sach_CCDC${deptStr}${yearStr}_${new Date().toISOString().slice(0, 10)}.xlsx`;

  XLSX.writeFile(wb, fileName);
};

// 5. XUẤT CHI TIẾT 1 MÁY TÍNH HOẶC MÁY IN
export const exportSingleDeviceReport = (
  device: Computer | Printer,
  deviceType: 'may_tinh' | 'may_in',
  mappedMonitor?: Monitor
) => {
  const wb = XLSX.utils.book_new();

  const titleRow = [
    [`BÁO CÁO THÔNG TIN CHI TIẾT VÀ LỊCH SỬ SỬA CHỮA THIẾT BỊ`],
    [`Ngày xuất báo cáo: ${new Date().toLocaleDateString('vi-VN')}`],
    []
  ];

  let specRows: any[][] = [];
  if (deviceType === 'may_tinh') {
    const comp = device as Computer;
    specRows = [
      ['I. THÔNG TIN THIẾT BỊ MÁY TÍNH'],
      ['Mã quản lý:', comp.maQuanLy, 'Tình trạng sử dụng:', STATUS_LABELS[comp.tinhTrang]],
      ['Khoa phòng:', comp.khoaPhong, 'Vị trí sử dụng:', comp.viTriSuDung],
      ['Cấu hình CPU/Specs:', comp.cauHinh, 'RAM:', comp.ram],
      ['Màn hình gán (Mã QL):', comp.maManHinh || 'Không gán', 'Tên Màn Hình:', mappedMonitor ? mappedMonitor.ten : 'N/A'],
      ['Năm bắt đầu sử dụng:', comp.namSuDung, 'Nguyên giá (VNĐ):', comp.nguyenGia],
      []
    ];
  } else {
    const pr = device as Printer;
    specRows = [
      ['I. THÔNG TIN THIẾT BỊ MÁY IN'],
      ['Mã quản lý:', pr.maQuanLy, 'Tình trạng sử dụng:', STATUS_LABELS[pr.tinhTrang]],
      ['Tên máy in:', pr.ten, 'Khoa phòng:', pr.khoaPhong],
      ['Năm bắt đầu sử dụng:', pr.namSuDung, 'Nguyên giá (VNĐ):', pr.nguyenGia],
      []
    ];
  }

  const repairHeader = [
    ['II. LỊCH SỬ BẢO TRÌ - SỬA CHỮA'],
    ['STT', 'Ngày sửa chữa', 'Nội dung công việc sửa chữa / thay thế', 'Đơn vị thực hiện / Ghi chú']
  ];

  const repairData = device.lichSuSuaChua.map((r, idx) => [
    idx + 1,
    r.ngaySua,
    r.noiDung,
    r.donViSua
  ]);

  const finalRows = [
    ...titleRow,
    ...specRows,
    ...repairHeader,
    ...(repairData.length > 0 ? repairData : [['-', '-', 'Chưa có lịch sử sửa chữa nào', '-']])
  ];

  const ws = XLSX.utils.aoa_to_sheet(finalRows);
  ws['!cols'] = [{ wch: 8 }, { wch: 18 }, { wch: 45 }, { wch: 25 }, { wch: 30 }];

  ws['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 3 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 3 } },
    { s: { r: 3, c: 0 }, e: { r: 3, c: 3 } },
    { s: { r: 10, c: 0 }, e: { r: 10, c: 3 } }
  ];

  XLSX.utils.book_append_sheet(wb, ws, 'ThongTinThietBi');
  XLSX.writeFile(wb, `ChiTiet_${sanitizeFileName(device.maQuanLy)}_${new Date().toISOString().slice(0, 10)}.xlsx`);
};