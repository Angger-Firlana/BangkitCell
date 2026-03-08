import React from 'react';
import { Calendar, Download } from 'lucide-react';

const ReportsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Laporan Bisnis</h1>
        <button className="bg-white border border-gray-300 text-gray-600 px-4 py-2 rounded-lg flex items-center hover:bg-gray-50 transition-colors">
          <Download className="h-5 w-5 mr-2" />
          Export Excel
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
        <div className="flex items-center text-gray-600">
          <Calendar className="h-5 w-5 mr-2" />
          <span className="font-medium">Periode:</span>
        </div>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>Hari Ini</option>
          <option>Minggu Ini</option>
          <option>Bulan Ini</option>
          <option>Tahun Ini</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Ringkasan Penjualan</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-gray-600">Total Transaksi</span>
              <span className="font-bold text-gray-900">145</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-gray-600">Pendapatan Kotor</span>
              <span className="font-bold text-green-600">Rp 45.200.000</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-gray-600">Keuntungan Bersih</span>
              <span className="font-bold text-blue-600">Rp 8.500.000</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Performa Service</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-gray-600">Service Masuk</span>
              <span className="font-bold text-gray-900">28</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-gray-600">Service Selesai</span>
              <span className="font-bold text-green-600">25</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-gray-600">Pending</span>
              <span className="font-bold text-orange-600">3</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
