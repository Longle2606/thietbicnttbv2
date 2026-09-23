import React, { useState, useEffect } from 'react';
import { X, HardDrive, Printer, Monitor as MonitorIcon, Wrench, Save, Loader2 } from 'lucide-react';
import { Computer, EquipmentStatus, Monitor, Printer as PrinterType, Tool } from '../types';
import { upsertSingleDevice } from '../deviceService';

interface EquipmentFormModalProps {
  type: 'may_tinh' | 'may_in' | 'man_hinh' | 'cong_cu';
  editingItem: Computer | PrinterType | Monitor | Tool | null;
  monitorsList: Monitor[];
  departments: string[];
  onClose: () => void;
  onSaveComputer: (computer: Computer) => void;
  onSavePrinter: (printer: PrinterType) => void;
  onSaveMonitor: (monitor: Monitor) => void;
  onSaveTool: (tool: Tool) => void;
}

export const EquipmentFormModal: React.FC<EquipmentFormModalProps> = ({
  type,
  editingItem,
  monitorsList,
  departments,
  onClose,
  onSaveComputer,
  onSavePrinter,
  onSaveMonitor,
  onSaveTool,
}) => {
  // Trạng thái chờ khi lưu Supabase
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form fields dùng chung
  const [maQuanLy, setMaQuanLy] = useState('');
  const [khoaPhong, setKhoaPhong] = useState(departments[0] || 'Khoa Khám Bệnh');
  const [tinhTrang, setTinhTrang] = useState<EquipmentStatus>('hoat_dong');

  // Máy tính
  const [cauHinh, setCauHinh] = useState('');
  const [ram, setRam] = useState('');
  const [viTriSuDung, setViTriSuDung] = useState('');
  const [maManHinh, setMaManHinh] = useState('');
  const [namSuDung, setNamSuDung] = useState<number>(new Date().getFullYear());
  const [nguyenGia, setNguyenGia] = useState<number>(0);

  // Máy in & Màn hình
  const [ten, setTen] = useState('');
  const [ghiChu, setGhiChu] = useState('');

  // Công cụ dụng cụ (CCDC)
  const [soHieuCCDC, setSoHieuCCDC] = useState('');
  const [tenCCDC, setTenCCDC] = useState('');
  const [soLuong, setSoLuong] = useState<number>(1);
  const [giaTien, setGiaTien] = useState<number>(0);
  const [namKiemKe, setNamKiemKe] = useState<number>(new Date().getFullYear());

  useEffect(() => {
    if (editingItem) {
      setKhoaPhong(editingItem.khoaPhong || departments[0] || '');
      setTinhTrang(editingItem.tinhTrang || 'hoat_dong');

      if (type === 'may_tinh') {
        const comp = editingItem as Computer;
        setMaQuanLy(comp.maQuanLy || '');
        setCauHinh(comp.cauHinh || '');
        setRam(comp.ram || '');
        setViTriSuDung(comp.viTriSuDung || '');
        setMaManHinh(comp.maManHinh || '');
        setNamSuDung(comp.namSuDung || new Date().getFullYear());
        setNguyenGia(comp.nguyenGia || 0);
      } else if (type === 'may_in') {
        const pr = editingItem as PrinterType;
        setMaQuanLy(pr.maQuanLy || '');
        setTen(pr.ten || '');
        setNamSuDung(pr.namSuDung || new Date().getFullYear());
        setNguyenGia(pr.nguyenGia || 0);
      } else if (type === 'man_hinh') {
        const mon = editingItem as Monitor;
        setMaQuanLy(mon.maQuanLy || '');
        setTen(mon.ten || '');
        setGhiChu(mon.ghiChu || '');
      } else if (type === 'cong_cu') {
        const tool = editingItem as Tool;
        setSoHieuCCDC(tool.soHieuCCDC || '');
        setTenCCDC(tool.tenCCDC || '');
        setSoLuong(tool.soLuong || 1);
        setNamSuDung(tool.namSuDung || new Date().getFullYear());
        setGiaTien(tool.giaTien || 0);
        setNamKiemKe(tool.namKiemKe || new Date().getFullYear());
        setGhiChu(tool.ghiChu || '');
      }
    }
  }, [editingItem, type, departments]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (type === 'may_tinh') {
        if (!maQuanLy.trim()) { alert('Vui lòng nhập Mã Quản Lý!'); setIsSubmitting(false); return; }
        const computerData: Computer = {
          id: editingItem ? editingItem.id : 'pc-' + Date.now(),
          maQuanLy: maQuanLy.trim(),
          cauHinh: cauHinh.trim(),
          ram: ram.trim(),
          viTriSuDung: viTriSuDung.trim(),
          khoaPhong,
          maManHinh,
          namSuDung: Number(namSuDung) || new Date().getFullYear(),
          nguyenGia: Number(nguyenGia) || 0,
          tinhTrang,
          lichSuSuaChua: editingItem ? (editingItem as Computer).lichSuSuaChua || [] : [],
        };
        await upsertSingleDevice(computerData, 'may_tinh');
        onSaveComputer(computerData);
      } else if (type === 'may_in') {
        if (!maQuanLy.trim()) { alert('Vui lòng nhập Mã Quản Lý!'); setIsSubmitting(false); return; }
        if (!ten.trim()) { alert('Vui lòng nhập Tên Máy In!'); setIsSubmitting(false); return; }
        const printerData: PrinterType = {
          id: editingItem ? editingItem.id : 'pr-' + Date.now(),
          maQuanLy: maQuanLy.trim(),
          ten: ten.trim(),
          khoaPhong,
          namSuDung: Number(namSuDung) || new Date().getFullYear(),
          nguyenGia: Number(nguyenGia) || 0,
          tinhTrang,
          lichSuSuaChua: editingItem ? (editingItem as PrinterType).lichSuSuaChua || [] : [],
        };
        await upsertSingleDevice(printerData, 'may_in');
        onSavePrinter(printerData);
      } else if (type === 'man_hinh') {
        if (!maQuanLy.trim()) { alert('Vui lòng nhập Mã Quản Lý!'); setIsSubmitting(false); return; }
        if (!ten.trim()) { alert('Vui lòng nhập Tên Màn Hình!'); setIsSubmitting(false); return; }
        const monitorData: Monitor = {
          id: editingItem ? editingItem.id : 'mh-' + Date.now(),
          maQuanLy: maQuanLy.trim(),
          ten: ten.trim(),
          khoaPhong,
          tinhTrang,
          ghiChu: ghiChu.trim(),
        };
        await upsertSingleDevice(monitorData, 'man_hinh');
        onSaveMonitor(monitorData);
      } else if (type === 'cong_cu') {
        if (!soHieuCCDC.trim()) { alert('Vui lòng nhập Số Hiệu CCDC!'); setIsSubmitting(false); return; }
        if (!tenCCDC.trim()) { alert('Vui lòng nhập Tên Công Cụ Dụng Cụ!'); setIsSubmitting(false); return; }
        const toolData: Tool = {
          id: editingItem ? editingItem.id : 'cc-' + Date.now(),
          soHieuCCDC: soHieuCCDC.trim(),
          tenCCDC: tenCCDC.trim(),
          khoaPhong,
          soLuong: Number(soLuong) || 1,
          namSuDung: Number(namSuDung) || new Date().getFullYear(),
          giaTien: Number(giaTien) || 0,
          namKiemKe: Number(namKiemKe) || new Date().getFullYear(),
          tinhTrang,
          ghiChu: ghiChu.trim(),
        };
        await upsertSingleDevice(toolData, 'cong_cu');
        onSaveTool(toolData);
      }

      onClose();
    } catch (err) {
      console.error('Lỗi khi lưu thiết bị:', err);
      alert('Có lỗi xảy ra khi kết nối dữ liệu!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const modalTitle = editingItem
    ? `Chỉnh Sửa ${type === 'may_tinh' ? 'Máy Tính' : type === 'may_in' ? 'Máy In' : type === 'man_hinh' ? 'Màn Hình' : 'Công Cụ Dụng Cụ'}`
    : `Thêm Mới ${type === 'may_tinh' ? 'Máy Tính' : type === 'may_in' ? 'Máy In' : type === 'man_hinh' ? 'Màn Hình' : 'Công Cụ Dụng Cụ'}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 my-8">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 text-white rounded-xl">
              {type === 'may_tinh' && <HardDrive className="w-5 h-5" />}
              {type === 'may_in' && <Printer className="w-5 h-5" />}
              {type === 'man_hinh' && <MonitorIcon className="w-5 h-5" />}
              {type === 'cong_cu' && <Wrench className="w-5 h-5" />}
            </div>
            <h3 className="text-base font-bold text-white">{modalTitle}</h3>
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          
          {/* CCDC Specific Top Fields */}
          {type === 'cong_cu' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                    Số Hiệu CCDC (*)
                  </label>
                  <input
                    type="text"
                    value={soHieuCCDC}
                    onChange={(e) => setSoHieuCCDC(e.target.value)}
                    required
                    placeholder="VD: CCDC-KKB-01"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                    Khoa Phòng (*)
                  </label>
                  <select
                    value={khoaPhong}
                    onChange={(e) => setKhoaPhong(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white cursor-pointer"
                  >
                    {departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                  Tên CCDC (*)
                </label>
                <input
                  type="text"
                  value={tenCCDC}
                  onChange={(e) => setTenCCDC(e.target.value)}
                  required
                  placeholder="VD: Bộ đo huyết áp điện tử / Bàn làm việc"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Số Lượng</label>
                  <input
                    type="number"
                    min="1"
                    value={soLuong}
                    onChange={(e) => setSoLuong(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Năm Sử Dụng</label>
                  <input
                    type="number"
                    value={namSuDung}
                    onChange={(e) => setNamSuDung(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Năm Kiểm Kê</label>
                  <input
                    type="number"
                    value={namKiemKe}
                    onChange={(e) => setNamKiemKe(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Giá Tiền (VNĐ)</label>
                <input
                  type="number"
                  value={giaTien}
                  onChange={(e) => setGiaTien(Number(e.target.value))}
                  placeholder="VD: 1500000"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>
            </>
          ) : (
            /* Common Top Fields cho Máy Tính, Máy In, Màn Hình */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                  Mã Quản Lý (*)
                </label>
                <input
                  type="text"
                  value={maQuanLy}
                  onChange={(e) => setMaQuanLy(e.target.value)}
                  required
                  placeholder={type === 'may_tinh' ? 'VD: PC-KKB-01' : type === 'may_in' ? 'VD: IN-KKB-01' : 'VD: MH-KKB-01'}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                  Khoa Phòng (*)
                </label>
                <select
                  value={khoaPhong}
                  onChange={(e) => setKhoaPhong(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white cursor-pointer"
                >
                  {departments.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Máy tính Specific */}
          {type === 'may_tinh' && (
            <>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Cấu Hình CPU / Chip / Ổ Cứng
                </label>
                <input
                  type="text"
                  value={cauHinh}
                  onChange={(e) => setCauHinh(e.target.value)}
                  placeholder="VD: Intel Core i5-11400 / SSD NVMe 512GB"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Dung Lượng RAM</label>
                  <input
                    type="text"
                    value={ram}
                    onChange={(e) => setRam(e.target.value)}
                    placeholder="VD: 8GB DDR4 hoặc 16GB"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Gán Màn Hình Máy Tính
                  </label>
                  <select
                    value={maManHinh}
                    onChange={(e) => setMaManHinh(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white cursor-pointer"
                  >
                    <option value="">-- Chọn Màn Hình (Tự chọn hoặc bỏ trống) --</option>
                    {monitorsList.map((m) => (
                      <option key={m.id} value={m.maQuanLy}>
                        [{m.maQuanLy}] {m.ten} ({m.khoaPhong})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Vị Trí Sử Dụng</label>
                <input
                  type="text"
                  value={viTriSuDung}
                  onChange={(e) => setViTriSuDung(e.target.value)}
                  placeholder="VD: Bàn tiếp nhận bệnh nhân số 2 - Tầng 1"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>
            </>
          )}

          {/* Máy in & Màn hình Specific */}
          {(type === 'may_in' || type === 'man_hinh') && (
            <div>
              <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                {type === 'may_in' ? 'Tên Máy In (*)' : 'Tên Màn Hình (*)'}
              </label>
              <input
                type="text"
                value={ten}
                onChange={(e) => setTen(e.target.value)}
                required
                placeholder={type === 'may_in' ? 'VD: Canon LBP 2900 (In Laser)' : 'VD: Dell Professional P2419H 24"'}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />
            </div>
          )}

          {/* Năm SD & Nguyên Giá cho Máy Tính & Máy In */}
          {(type === 'may_tinh' || type === 'may_in') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Năm Sử Dụng</label>
                <input
                  type="number"
                  value={namSuDung}
                  onChange={(e) => setNamSuDung(Number(e.target.value))}
                  placeholder="VD: 2021"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nguyên Giá (VNĐ)</label>
                <input
                  type="number"
                  value={nguyenGia}
                  onChange={(e) => setNguyenGia(Number(e.target.value))}
                  placeholder="VD: 14500000"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>
            </div>
          )}

          {/* Ghi chú chung (cho Màn hình & CCDC) */}
          {(type === 'man_hinh' || type === 'cong_cu') && (
            <div>
              <label className="block font-bold text-slate-700 mb-1">Ghi Chú</label>
              <input
                type="text"
                value={ghiChu}
                onChange={(e) => setGhiChu(e.target.value)}
                placeholder="Ghi chú thêm thông tin..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />
            </div>
          )}

          {/* Tình Trạng */}
          <div>
            <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
              Tình Trạng Sử Dụng (*)
            </label>
            <div className="grid grid-cols-3 gap-2">
              <label
                className={`p-2.5 rounded-xl border text-center font-bold cursor-pointer transition-all ${
                  tinhTrang === 'hoat_dong'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <input
                  type="radio"
                  name="tinhTrang"
                  value="hoat_dong"
                  checked={tinhTrang === 'hoat_dong'}
                  onChange={() => setTinhTrang('hoat_dong')}
                  className="sr-only"
                />
                🟢 Hoạt động
              </label>

              <label
                className={`p-2.5 rounded-xl border text-center font-bold cursor-pointer transition-all ${
                  tinhTrang === 'hu_hong'
                    ? 'bg-amber-50 border-amber-500 text-amber-800 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <input
                  type="radio"
                  name="tinhTrang"
                  value="hu_hong"
                  checked={tinhTrang === 'hu_hong'}
                  onChange={() => setTinhTrang('hu_hong')}
                  className="sr-only"
                />
                🟡 Đã hư hỏng
              </label>

              <label
                className={`p-2.5 rounded-xl border text-center font-bold cursor-pointer transition-all ${
                  tinhTrang === 'thanh_ly'
                    ? 'bg-slate-200 border-slate-400 text-slate-800 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <input
                  type="radio"
                  name="tinhTrang"
                  value="thanh_ly"
                  checked={tinhTrang === 'thanh_ly'}
                  onChange={() => setTinhTrang('thanh_ly')}
                  className="sr-only"
                />
                🔴 Đã thanh lý
              </label>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{editingItem ? 'Lưu Thay Đổi' : 'Thêm Mới'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};