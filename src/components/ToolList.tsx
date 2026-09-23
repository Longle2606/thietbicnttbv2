import React from 'react';
import { Tool } from '../types';

interface ToolListProps {
  tools: Tool[];
  onEdit: (item: Tool) => void;
  onDelete: (id: string) => void;
}

export const ToolList: React.FC<ToolListProps> = ({ tools, onEdit, onDelete }) => {
  const getStatusBadge = (status: Tool['tinhTrang']) => {
    switch (status) {
      case 'hoat_dong':
        return (
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold">
            ● Hoạt động
          </span>
        );
      case 'hu_hong':
        return (
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
            ● Đã hư
          </span>
        );
      case 'thanh_ly':
        return (
          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">
            ● Đã thanh lý
          </span>
        );
      default:
        return (
          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">
            ● Khác
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-4">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white">
        <h3 className="font-bold text-gray-800 flex items-center gap-2 text-sm uppercase">
          🛠️ DANH SÁCH CÔNG CỤ DỤNG CỤ ({tools?.length || 0})
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 text-xs font-semibold text-gray-500 uppercase border-b border-gray-100">
              <th className="p-3">SỐ HIỆU CCDC</th>
              <th className="p-3">TÊN CCDC</th>
              <th className="p-3">KHOA PHÒNG</th>
              <th className="p-3">SỐ LƯỢNG</th>
              <th className="p-3">NĂM SỬ DỤNG</th>
              <th className="p-3">THÀNH TIỀN</th>
              <th className="p-3">NĂM KIỂM KÊ</th>
              <th className="p-3">TÌNH TRẠNG</th>
              <th className="p-3 text-center">THAO TÁC</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {tools && tools.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="p-3 font-semibold text-blue-600">{item.soHieuCCDC || '---'}</td>
                <td className="p-3 font-medium text-gray-800">{item.tenCCDC || '---'}</td>
                <td className="p-3 text-gray-600">{item.khoaPhong || '---'}</td>
                <td className="p-3 font-semibold text-gray-700">{item.soLuong ?? 1}</td>
                <td className="p-3 text-gray-600">{item.namSuDung || '---'}</td>
                <td className="p-3 font-medium text-gray-900">
                  {(item.giaTien ?? 0).toLocaleString('vi-VN')} đ
                </td>
                <td className="p-3 font-medium text-gray-700">{item.namKiemKe || '---'}</td>
                <td className="p-3">{getStatusBadge(item.tinhTrang)}</td>
                <td className="p-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button onClick={() => onEdit(item)} className="p-1 text-blue-600 hover:bg-blue-50 rounded cursor-pointer" title="Sửa">
                      ✏️
                    </button>
                    <button onClick={() => onDelete(item.id)} className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer" title="Xóa">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};