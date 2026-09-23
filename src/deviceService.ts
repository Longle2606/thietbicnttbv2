import { supabase } from './supabaseClient';
import { Computer, Printer, Monitor, Tool } from './types';

// Bổ sung 'cong_cu' vào DeviceType
export type DeviceType = 'may_tinh' | 'may_in' | 'man_hinh' | 'cong_cu';

// Bổ sung Tool vào DeviceItem
export type DeviceItem = Computer | Printer | Monitor | Tool;

/**
 * 1. THÊM / CẬP NHẬT 1 THIẾT BỊ HOẶC CCDC (Single Insert / Upsert)
 */
export const upsertSingleDevice = async (
  item: DeviceItem,
  type: DeviceType
) => {
  try {
    const payload = {
      id: item.id,
      type: type,
      data: item,
    };

    const { data, error } = await supabase
      .from('devices')
      .upsert(payload, { onConflict: 'id' })
      .select();

    if (error) {
      console.error('Lỗi khi lưu dữ liệu:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (err: any) {
    console.error('Lỗi kết nối Supabase:', err);
    return { success: false, error: err.message };
  }
};

/**
 * 2. THÊM NHIỀU THIẾT BỊ / CCDC CÙNG LÚC (Batch Insert / Import Excel)
 */
export const batchUpsertDevices = async (
  items: DeviceItem[],
  type: DeviceType
) => {
  try {
    // Đóng gói danh sách thiết bị thành định dạng bảng Supabase (id, type, data)
    const payload = items.map((item) => ({
      id: item.id,
      type: type,
      data: item,
    }));

    // Chèn hàng loạt vào Supabase
    const { data, error } = await supabase
      .from('devices')
      .upsert(payload, { onConflict: 'id' })
      .select();

    if (error) {
      console.error('Lỗi batch insert Supabase:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true, count: payload.length, data };
  } catch (err: any) {
    console.error('Lỗi kết nối Supabase:', err);
    return { success: false, error: err.message };
  }
};

/**
 * 3. LẤY DÂN SÁCH THIẾT BỊ / CCDC THEO LOẠI
 */
export const fetchDevicesByType = async (type: DeviceType) => {
  try {
    const { data, error } = await supabase
      .from('devices')
      .select('data')
      .eq('type', type);

    if (error) {
      console.error(`Lỗi khi tải danh sách ${type}:`, error.message);
      return [];
    }

    // Trả về mảng đối tượng data (Computer, Printer, Monitor hoặc Tool)
    return data ? data.map((row) => row.data) : [];
  } catch (err) {
    console.error('Lỗi kết nối Supabase:', err);
    return [];
  }
};

/**
 * 4. XÓA 1 THIẾT BỊ / CCDC THEO ID
 */
export const deleteDeviceById = async (id: string) => {
  try {
    const { error } = await supabase
      .from('devices')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Lỗi khi xóa thiết bị:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: any) {
    console.error('Lỗi kết nối Supabase:', err);
    return { success: false, error: err.message };
  }
};

/**
 * 5. LẤY TẤT CẢ DỮ LIỆU THIẾT BỊ & CCDC
 */
export const fetchAllDevices = async () => {
  try {
    const { data, error } = await supabase.from('devices').select('*');

    if (error) {
      console.error('Lỗi khi tải toàn bộ dữ liệu:', error.message);
      return { computers: [], printers: [], monitors: [], tools: [] };
    }

    const computers: Computer[] = [];
    const printers: Printer[] = [];
    const monitors: Monitor[] = [];
    const tools: Tool[] = [];

    data?.forEach((row) => {
      if (row.type === 'may_tinh') computers.push(row.data);
      else if (row.type === 'may_in') printers.push(row.data);
      else if (row.type === 'man_hinh') monitors.push(row.data);
      else if (row.type === 'cong_cu') tools.push(row.data);
    });

    return { computers, printers, monitors, tools };
  } catch (err) {
    console.error('Lỗi kết nối Supabase:', err);
    return { computers: [], printers: [], monitors: [], tools: [] };
  }
};