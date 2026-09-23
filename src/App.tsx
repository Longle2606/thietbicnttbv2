import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { LoginModal } from './components/LoginModal';
import { DashboardStats } from './components/DashboardStats';
import { ComputerList } from './components/ComputerList';
import { PrinterList } from './components/PrinterList';
import { MonitorList } from './components/MonitorList';
import { ToolList } from './components/ToolList';
import { RepairModal } from './components/RepairModal';
import { ImportModal } from './components/ImportModal';
import { EquipmentFormModal } from './components/EquipmentFormModal';

import { Computer, EquipmentStatus, Monitor, Printer, RepairRecord, Tool } from './types';
import { DEPARTMENTS_LIST, INITIAL_COMPUTERS, INITIAL_MONITORS, INITIAL_PRINTERS, INITIAL_TOOLS } from './data/initialData';
import { 
  exportEquipmentToExcel, 
  exportToolsToExcel, 
  exportSingleDeviceReport, 
  ParsedImportResult 
} from './utils/excelHelpers';

import { supabase } from './supabaseClient';
import { upsertSingleDevice, batchUpsertDevices, deleteDeviceById } from './deviceService';

export default function App() {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('it_app_auth') === 'true';
  });
  const [username, setUsername] = useState<string>(() => {
    return localStorage.getItem('it_app_user') || 'admin';
  });

  // Equipment Datasets State
  const [computers, setComputers] = useState<Computer[]>([]);
  const [printers, setPrinters] = useState<Printer[]>([]);
  const [monitors, setMonitors] = useState<Monitor[]>([]);
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Filters State
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'all' | 'may_tinh' | 'may_in' | 'man_hinh' | 'cong_cu'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | EquipmentStatus>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modal States
  const [showImportModal, setShowImportModal] = useState<boolean>(false);
  const [showFormModal, setShowFormModal] = useState<boolean>(false);
  const [formModalType, setFormModalType] = useState<'may_tinh' | 'may_in' | 'man_hinh' | 'cong_cu'>('may_tinh');
  const [editingItem, setEditingItem] = useState<Computer | Printer | Monitor | Tool | null>(null);

  const [showRepairModal, setShowRepairModal] = useState<boolean>(false);
  const [repairDevice, setRepairDevice] = useState<Computer | Printer | null>(null);
  const [repairDeviceType, setRepairDeviceType] = useState<'may_tinh' | 'may_in'>('may_tinh');

  // Load Data on Mount from Supabase
  useEffect(() => {
    fetchDataFromSupabase();
  }, []);

  // 1. LẤY DỮ LIỆU TỪ SUPABASE
  const fetchDataFromSupabase = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('devices').select('*');

      if (error) throw error;

      if (data && data.length > 0) {
        const loadedComputers = data.filter((item) => item.type === 'may_tinh').map((item) => item.data);
        const loadedPrinters = data.filter((item) => item.type === 'may_in').map((item) => item.data);
        const loadedMonitors = data.filter((item) => item.type === 'man_hinh').map((item) => item.data);
        const loadedTools = data.filter((item) => item.type === 'cong_cu').map((item) => item.data);

        setComputers(loadedComputers);
        setPrinters(loadedPrinters);
        setMonitors(loadedMonitors);
        setTools(loadedTools);
      } else {
        // Khởi tạo dữ liệu mẫu nếu DB trống
        await batchUpsertDevices(INITIAL_COMPUTERS, 'may_tinh');
        await batchUpsertDevices(INITIAL_PRINTERS, 'may_in');
        await batchUpsertDevices(INITIAL_MONITORS, 'man_hinh');
        if (INITIAL_TOOLS) await batchUpsertDevices(INITIAL_TOOLS, 'cong_cu');

        setComputers(INITIAL_COMPUTERS);
        setPrinters(INITIAL_PRINTERS);
        setMonitors(INITIAL_MONITORS);
        setTools(INITIAL_TOOLS || []);
      }
    } catch (err) {
      console.error('Lỗi lấy dữ liệu từ Supabase:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = (user: string) => {
    setIsLoggedIn(true);
    setUsername(user);
    localStorage.setItem('it_app_auth', 'true');
    localStorage.setItem('it_app_user', user);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('it_app_auth');
    localStorage.removeItem('it_app_user');
  };

  const handleResetData = async () => {
    if (confirm('Bạn có chắc muốn khôi phục dữ liệu ban đầu? Tất cả thay đổi sẽ bị làm mới.')) {
      try {
        await supabase.from('devices').delete().neq('id', '0');
        
        await batchUpsertDevices(INITIAL_COMPUTERS, 'may_tinh');
        await batchUpsertDevices(INITIAL_PRINTERS, 'may_in');
        await batchUpsertDevices(INITIAL_MONITORS, 'man_hinh');
        if (INITIAL_TOOLS) await batchUpsertDevices(INITIAL_TOOLS, 'cong_cu');

        fetchDataFromSupabase();
        alert('Đã khôi phục dữ liệu gốc thành công!');
      } catch (err) {
        console.error(err);
      }
    }
  };

  // --- CRUD HANDLERS ---
  const handleAddNew = (type: 'may_tinh' | 'may_in' | 'man_hinh' | 'cong_cu') => {
    setFormModalType(type);
    setEditingItem(null);
    setShowFormModal(true);
  };

  const handleEditComputer = (computer: Computer) => {
    setFormModalType('may_tinh');
    setEditingItem(computer);
    setShowFormModal(true);
  };

  const handleEditPrinter = (printer: Printer) => {
    setFormModalType('may_in');
    setEditingItem(printer);
    setShowFormModal(true);
  };

  const handleEditMonitor = (monitor: Monitor) => {
    setFormModalType('man_hinh');
    setEditingItem(monitor);
    setShowFormModal(true);
  };

  const handleEditTool = (tool: Tool) => {
    setFormModalType('cong_cu');
    setEditingItem(tool);
    setShowFormModal(true);
  };

  const handleDeleteComputer = async (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa máy tính này khỏi hệ thống?')) {
      setComputers(computers.filter((c) => c.id !== id));
      await deleteDeviceById(id);
    }
  };

  const handleDeletePrinter = async (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa máy in này khỏi hệ thống?')) {
      setPrinters(printers.filter((p) => p.id !== id));
      await deleteDeviceById(id);
    }
  };

  const handleDeleteMonitor = async (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa màn hình này khỏi hệ thống?')) {
      setMonitors(monitors.filter((m) => m.id !== id));
      await deleteDeviceById(id);
    }
  };

  const handleDeleteTool = async (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa CCDC này khỏi hệ thống?')) {
      setTools(tools.filter((t) => t.id !== id));
      await deleteDeviceById(id);
    }
  };

  // CALLBACK LƯU TỪ MODAL
  const handleSaveComputer = async (computerData: Computer) => {
    if (editingItem) {
      setComputers(computers.map((c) => (c.id === computerData.id ? computerData : c)));
    } else {
      setComputers([computerData, ...computers]);
    }
    await upsertSingleDevice(computerData, 'may_tinh');
  };

  const handleSavePrinter = async (printerData: Printer) => {
    if (editingItem) {
      setPrinters(printers.map((p) => (p.id === printerData.id ? printerData : p)));
    } else {
      setPrinters([printerData, ...printers]);
    }
    await upsertSingleDevice(printerData, 'may_in');
  };

  const handleSaveMonitor = async (monitorData: Monitor) => {
    if (editingItem) {
      setMonitors(monitors.map((m) => (m.id === monitorData.id ? monitorData : m)));
    } else {
      setMonitors([monitorData, ...monitors]);
    }
    await upsertSingleDevice(monitorData, 'man_hinh');
  };

  const handleSaveTool = async (toolData: Tool) => {
    if (editingItem) {
      setTools(tools.map((t) => (t.id === toolData.id ? toolData : t)));
    } else {
      setTools([toolData, ...tools]);
    }
    await upsertSingleDevice(toolData, 'cong_cu');
  };

  // --- REPAIR MODAL HANDLER ---
  const handleOpenComputerRepairModal = (computer: Computer) => {
    setRepairDevice(computer);
    setRepairDeviceType('may_tinh');
    setShowRepairModal(true);
  };

  const handleOpenPrinterRepairModal = (printer: Printer) => {
    setRepairDevice(printer);
    setRepairDeviceType('may_in');
    setShowRepairModal(true);
  };

  const handleSaveRepairHistory = async (deviceId: string, repairs: RepairRecord[]) => {
    if (repairDeviceType === 'may_tinh') {
      const target = computers.find((c) => c.id === deviceId);
      if (target) {
        const updatedDevice = { ...target, lichSuSuaChua: repairs };
        setComputers(computers.map((c) => (c.id === deviceId ? updatedDevice : c)));
        if (repairDevice && repairDevice.id === deviceId) {
          setRepairDevice(updatedDevice);
        }
        await upsertSingleDevice(updatedDevice, 'may_tinh');
      }
    } else {
      const target = printers.find((p) => p.id === deviceId);
      if (target) {
        const updatedDevice = { ...target, lichSuSuaChua: repairs };
        setPrinters(printers.map((p) => (p.id === deviceId ? updatedDevice : p)));
        if (repairDevice && repairDevice.id === deviceId) {
          setRepairDevice(updatedDevice);
        }
        await upsertSingleDevice(updatedDevice, 'may_in');
      }
    }
  };

  // --- IMPORT & EXPORT HANDLERS ---
  const handleImportConfirm = async (
    result: ParsedImportResult, 
    type: 'man_hinh' | 'may_tinh' | 'may_in' | 'cong_cu'
  ) => {
    if (type === 'man_hinh') {
      const newItems: Monitor[] = result.monitors.map((m, idx) => ({
        id: 'mh-imp-' + Date.now() + '-' + idx,
        maQuanLy: m.maQuanLy || 'MH-NEW-' + idx,
        ten: m.ten || 'Màn hình import',
        khoaPhong: m.khoaPhong || 'Khoa Khám Bệnh',
        tinhTrang: m.tinhTrang || 'hoat_dong',
        ghiChu: m.ghiChu || 'Import từ file Excel',
      }));
      setMonitors([...newItems, ...monitors]);
      await batchUpsertDevices(newItems, 'man_hinh');
      alert(`Đã nhập thành công ${newItems.length} màn hình vào hệ thống!`);
    } else if (type === 'may_tinh') {
      const newItems: Computer[] = result.computers.map((c, idx) => ({
        id: 'pc-imp-' + Date.now() + '-' + idx,
        maQuanLy: c.maQuanLy || 'PC-NEW-' + idx,
        cauHinh: c.cauHinh || '',
        ram: c.ram || '',
        viTriSuDung: c.viTriSuDung || '',
        khoaPhong: c.khoaPhong || 'Khoa Khám Bệnh',
        maManHinh: c.maManHinh || '',
        namSuDung: c.namSuDung || new Date().getFullYear(),
        nguyenGia: c.nguyenGia || 0,
        tinhTrang: c.tinhTrang || 'hoat_dong',
        lichSuSuaChua: [],
      }));
      setComputers([...newItems, ...computers]);
      await batchUpsertDevices(newItems, 'may_tinh');
      alert(`Đã nhập thành công ${newItems.length} máy tính vào hệ thống!`);
    } else if (type === 'may_in') {
      const newItems: Printer[] = result.printers.map((p, idx) => ({
        id: 'pr-imp-' + Date.now() + '-' + idx,
        maQuanLy: p.maQuanLy || 'IN-NEW-' + idx,
        ten: p.ten || 'Máy in import',
        khoaPhong: p.khoaPhong || 'Khoa Khám Bệnh',
        namSuDung: p.namSuDung || new Date().getFullYear(),
        nguyenGia: p.nguyenGia || 0,
        tinhTrang: p.tinhTrang || 'hoat_dong',
        lichSuSuaChua: [],
      }));
      setPrinters([...newItems, ...printers]);
      await batchUpsertDevices(newItems, 'may_in');
      alert(`Đã nhập thành công ${newItems.length} máy in vào hệ thống!`);
    } else if (type === 'cong_cu') {
      const toolsToImport = result.tools || [];
      const newItems: Tool[] = toolsToImport.map((t, idx) => ({
        id: 'tl-imp-' + Date.now() + '-' + idx,
        soHieuCCDC: t.soHieuCCDC || t.maQuanLy || 'CCDC-NEW-' + idx,
        tenCCDC: t.tenCCDC || t.ten || 'Công cụ dụng cụ import',
        donViTinh: t.donViTinh || 'Cái',
        soLuong: Number(t.soLuong) || 1,
        khoaPhong: t.khoaPhong || 'Khoa Khám Bệnh',
        namSuDung: Number(t.namSuDung) || new Date().getFullYear(),
        giaTien: Number(t.giaTien ?? t.donGia) || 0,
        namKiemKe: Number(t.namKiemKe) || new Date().getFullYear(),
        tinhTrang: t.tinhTrang || 'hoat_dong',
        ghiChu: t.ghiChu || 'Import từ file Excel',
      }));
      setTools([...newItems, ...tools]);
      await batchUpsertDevices(newItems, 'cong_cu');
      alert(`Đã nhập thành công ${newItems.length} công cụ dụng cụ vào hệ thống!`);
    }
  };

  const handleExportExcelAll = () => {
    if (activeTab === 'cong_cu') {
      exportToolsToExcel(tools, selectedYear, selectedDept);
    } else {
      exportEquipmentToExcel(computers, printers, monitors, selectedDept);
    }
  };

  const handleExportSingleReport = (device: Computer | Printer) => {
    const isComputer = 'cauHinh' in device;
    let mappedMon: Monitor | undefined = undefined;
    if (isComputer) {
      const comp = device as Computer;
      mappedMon = monitors.find((m) => m.maQuanLy.toLowerCase() === comp.maManHinh?.toLowerCase());
    }
    exportSingleDeviceReport(device, isComputer ? 'may_tinh' : 'may_in', mappedMon);
  };

  // --- FILTERED LISTS ---
  const matchesSearch = (text: string) => {
    if (!searchQuery.trim()) return true;
    return text.toLowerCase().includes(searchQuery.toLowerCase().trim());
  };

  const filteredComputers = computers.filter((c) => {
    const deptOk = selectedDept === 'all' || c.khoaPhong === selectedDept;
    const statusOk = statusFilter === 'all' || c.tinhTrang === statusFilter;
    const searchOk =
      matchesSearch(c.maQuanLy) ||
      matchesSearch(c.khoaPhong) ||
      matchesSearch(c.cauHinh) ||
      matchesSearch(c.viTriSuDung) ||
      matchesSearch(c.ram) ||
      matchesSearch(c.maManHinh);
    return deptOk && statusOk && searchOk;
  });

  const filteredPrinters = printers.filter((p) => {
    const deptOk = selectedDept === 'all' || p.khoaPhong === selectedDept;
    const statusOk = statusFilter === 'all' || p.tinhTrang === statusFilter;
    const searchOk =
      matchesSearch(p.maQuanLy) ||
      matchesSearch(p.ten) ||
      matchesSearch(p.khoaPhong);
    return deptOk && statusOk && searchOk;
  });

  const filteredMonitors = monitors.filter((m) => {
    const deptOk = selectedDept === 'all' || m.khoaPhong === selectedDept;
    const statusOk = statusFilter === 'all' || m.tinhTrang === statusFilter;
    const searchOk =
      matchesSearch(m.maQuanLy) ||
      matchesSearch(m.ten) ||
      matchesSearch(m.khoaPhong) ||
      matchesSearch(m.ghiChu || '');
    return deptOk && statusOk && searchOk;
  });

  const filteredTools = tools.filter((t) => {
    const deptOk = selectedDept === 'all' || t.khoaPhong === selectedDept;
    const yearOk = selectedYear === 'all' || String(t.namKiemKe) === String(selectedYear);
    const statusOk = statusFilter === 'all' || t.tinhTrang === statusFilter;
    const searchOk =
      matchesSearch(t.soHieuCCDC || '') ||
      matchesSearch(t.tenCCDC || '') ||
      matchesSearch(t.khoaPhong || '') ||
      matchesSearch(t.ghiChu || '');
    return deptOk && yearOk && statusOk && searchOk;
  });

  const inventoryYears = useMemo(() => {
    const years = tools
      .map((t) => t.namKiemKe)
      .filter((y): y is string | number => y !== undefined && y !== null && y !== '');
    return Array.from(new Set(years)).sort((a, b) => Number(b) - Number(a));
  }, [tools]);

  const allDepartments = Array.from(
    new Set([
      ...DEPARTMENTS_LIST,
      ...computers.map((c) => c.khoaPhong),
      ...printers.map((p) => p.khoaPhong),
      ...monitors.map((m) => m.khoaPhong),
      ...tools.map((t) => t.khoaPhong),
    ])
  ).filter(Boolean);

  if (!isLoggedIn) {
    return <LoginModal onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-100/70 font-sans text-slate-800 pb-12">
      {/* Header Bar */}
      <Header
        username={username}
        onLogout={handleLogout}
        onOpenImportModal={() => setShowImportModal(true)}
        onExportExcel={handleExportExcelAll}
        onResetData={handleResetData}
        onAddNew={handleAddNew}
        selectedDept={selectedDept}
        setSelectedDept={setSelectedDept}
        departments={allDepartments}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Dashboard Overview Stats */}
        <DashboardStats
          computers={computers}
          printers={printers}
          monitors={monitors}
          tools={tools}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedDept={selectedDept}
          setSelectedDept={setSelectedDept}
          departments={allDepartments}
        />

        {/* Equipment Tab Content */}
        {loading ? (
          <div className="p-12 text-center bg-white rounded-2xl shadow-sm">
            <span className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent mb-3" />
            <p className="text-xs font-semibold text-slate-600">Đang đồng bộ dữ liệu từ Cloud Supabase...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {(activeTab === 'all' || activeTab === 'may_tinh') && (
              <ComputerList
                computers={filteredComputers}
                monitors={monitors}
                onEdit={handleEditComputer}
                onDelete={handleDeleteComputer}
                onOpenRepairModal={handleOpenComputerRepairModal}
                onExportSingleReport={handleExportSingleReport}
              />
            )}

            {(activeTab === 'all' || activeTab === 'may_in') && (
              <PrinterList
                printers={filteredPrinters}
                onEdit={handleEditPrinter}
                onDelete={handleDeletePrinter}
                onOpenRepairModal={handleOpenPrinterRepairModal}
                onExportSingleReport={handleExportSingleReport}
              />
            )}

            {(activeTab === 'all' || activeTab === 'man_hinh') && (
              <MonitorList
                monitors={filteredMonitors}
                onEdit={handleEditMonitor}
                onDelete={handleDeleteMonitor}
              />
            )}

            {(activeTab === 'all' || activeTab === 'cong_cu') && ToolList && (
              <div className="space-y-4">
                {/* Thanh Lọc Năm kiểm kê & Nút Xuất Excel CCDC khi xem Tab CCDC */}
                {activeTab === 'cong_cu' && (
                  <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex items-center space-x-3">
                      <label htmlFor="year-filter-select" className="text-sm font-semibold text-slate-700">
                        Lọc theo Năm kiểm kê:
                      </label>
                      <select
                        id="year-filter-select"
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      >
                        <option value="all">-- Tất cả các năm --</option>
                        {inventoryYears.map((yr) => (
                          <option key={yr} value={yr}>
                            Năm {yr}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      onClick={handleExportExcelAll}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm cursor-pointer"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
                      </svg>
                      Xuất Excel CCDC
                    </button>
                  </div>
                )}

                <ToolList
                  tools={filteredTools}
                  onEdit={handleEditTool}
                  onDelete={handleDeleteTool}
                />
              </div>
            )}
          </div>
        )}
      </main>

      {/* MODALS */}
      {showImportModal && (
        <ImportModal
          onClose={() => setShowImportModal(false)}
          onImportConfirm={handleImportConfirm}
        />
      )}

      {showFormModal && (
        <EquipmentFormModal
          type={formModalType}
          editingItem={editingItem}
          monitorsList={monitors}
          departments={allDepartments}
          onClose={() => setShowFormModal(false)}
          onSaveComputer={handleSaveComputer}
          onSavePrinter={handleSavePrinter}
          onSaveMonitor={handleSaveMonitor}
          onSaveTool={handleSaveTool}
        />
      )}

      {showRepairModal && (
        <RepairModal
          device={repairDevice}
          deviceType={repairDeviceType}
          onClose={() => setShowRepairModal(false)}
          onSaveRepair={handleSaveRepairHistory}
          onExportSingleReport={handleExportSingleReport}
        />
      )}
    </div>
  );
}