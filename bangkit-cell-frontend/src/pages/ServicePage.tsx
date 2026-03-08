import React, { useState } from 'react';
import { Search, Filter, Plus, Smartphone, User, ClipboardList, CreditCard, Clock, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';
import Modal from '../components/ui/Modal';
import { Input, Select } from '../components/ui/Input';

const ServicePage = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);

  const services = [
    { id: 'SRV-001', customer: 'Budi Santoso', phone: '08123456789', device: 'Samsung A51', issue: 'LCD Pecah', status: 'Waiting', date: '2023-10-25', fee: 450000 },
    { id: 'SRV-002', customer: 'Siti Aminah', phone: '08571234567', device: 'iPhone 11', issue: 'Baterai Drop', status: 'In Progress', date: '2023-10-25', fee: 350000 },
    { id: 'SRV-003', customer: 'Joko', phone: '08998877665', device: 'Xiaomi Redmi Note 9', issue: 'Bootloop', status: 'Done', date: '2023-10-24', fee: 150000 },
    { id: 'SRV-004', customer: 'Rina', phone: '08112233445', device: 'Oppo Reno 5', issue: 'Speaker Mati', status: 'Taken', date: '2023-10-23', fee: 200000 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Waiting': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Done': return 'bg-green-100 text-green-800 border-green-200';
      case 'Taken': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleOpenDetail = (service: any) => {
    setSelectedService(service);
    setIsDetailModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen Service</h1>
          <p className="text-gray-500 text-sm">Kelola perbaikan perangkat pelanggan</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary text-white px-6 py-3 rounded-xl flex items-center hover:bg-blue-800 transition-all shadow-lg shadow-blue-900/20 font-bold"
        >
          <Plus className="h-5 w-5 mr-2" />
          Service Baru
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input 
            type="text" 
            placeholder="Cari nama, device, atau ID Service..." 
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2.5 border border-gray-200 rounded-xl flex items-center text-gray-600 hover:bg-gray-50 font-medium transition-colors">
            <Filter className="h-5 w-5 mr-2" />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-bold text-gray-600 text-xs uppercase tracking-wider">ID Service</th>
                <th className="px-6 py-4 font-bold text-gray-600 text-xs uppercase tracking-wider">Pelanggan</th>
                <th className="px-6 py-4 font-bold text-gray-600 text-xs uppercase tracking-wider">Device</th>
                <th className="px-6 py-4 font-bold text-gray-600 text-xs uppercase tracking-wider">Masalah</th>
                <th className="px-6 py-4 font-bold text-gray-600 text-xs uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 font-bold text-gray-600 text-xs uppercase tracking-wider">Biaya</th>
                <th className="px-6 py-4 font-bold text-gray-600 text-xs uppercase tracking-wider text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-6 py-4 text-sm font-bold text-primary">{service.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-gray-900">{service.customer}</span>
                      <span className="text-xs text-gray-500">{service.phone}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-medium">{service.device}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 italic">"{service.issue}"</td>
                  <td className="px-6 py-4">
                    <span className={clsx('px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight border', getStatusColor(service.status))}>
                      {service.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-900">
                    Rp {service.fee.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => handleOpenDetail(service)}
                        className="bg-white border border-gray-200 p-2 rounded-lg text-gray-600 hover:border-primary hover:text-primary transition-all shadow-sm"
                        title="Detail"
                      >
                        <Search className="h-4 w-4" />
                      </button>
                      <button className="bg-white border border-gray-200 p-2 rounded-lg text-gray-600 hover:border-green-500 hover:text-green-500 transition-all shadow-sm" title="Edit Status">
                        <Clock className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah Service */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Input Service Baru"
        size="lg"
      >
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900 flex items-center text-sm uppercase tracking-wider text-primary">
                <User className="h-4 w-4 mr-2" /> Informasi Pelanggan
              </h4>
              <Input label="Nama Pelanggan" placeholder="Nama lengkap pelanggan" />
              <Input label="Nomor WhatsApp" placeholder="08xxxxxxxxxx" type="tel" />
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900 flex items-center text-sm uppercase tracking-wider text-primary">
                <Smartphone className="h-4 w-4 mr-2" /> Informasi Perangkat
              </h4>
              <Select 
                label="Brand" 
                options={[
                  { label: 'Pilih Brand', value: '' },
                  { label: 'Samsung', value: 'samsung' },
                  { label: 'iPhone', value: 'iphone' },
                  { label: 'Xiaomi', value: 'xiaomi' },
                  { label: 'Oppo', value: 'oppo' },
                  { label: 'Vivo', value: 'vivo' },
                  { label: 'Realme', value: 'realme' },
                ]} 
              />
              <Input label="Model Perangkat" placeholder="Contoh: iPhone 13 Pro" />
              <Input label="IMEI / SN" placeholder="Opsional" />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-gray-900 flex items-center text-sm uppercase tracking-wider text-primary">
              <ClipboardList className="h-4 w-4 mr-2" /> Detail Masalah
            </h4>
            <div className="space-y-1.5 w-full">
              <label className="text-sm font-semibold text-gray-700 ml-0.5">Keluhan Kerusakan</label>
              <textarea 
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-900 transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-h-[100px]"
                placeholder="Deskripsikan masalah perangkat secara detail..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Estimasi Biaya (Rp)" type="number" placeholder="0" />
            <Input label="Uang Muka / DP (Rp)" type="number" placeholder="0" />
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
            <button 
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-6 py-3 rounded-xl border border-gray-200 font-bold text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
            <button 
              type="submit"
              className="px-8 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-900/20"
            >
              Simpan Data
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal Detail Service */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`Detail Service: ${selectedService?.id}`}
        size="lg"
      >
        {selectedService && (
          <div className="space-y-8">
            <div className="flex items-center justify-between bg-blue-50 p-4 rounded-2xl border border-blue-100">
              <div className="flex items-center">
                <div className={clsx('p-3 rounded-xl mr-4', getStatusColor(selectedService.status))}>
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Status Saat Ini</p>
                  <h4 className="text-xl font-black text-gray-900">{selectedService.status}</h4>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Tanggal Masuk</p>
                <h4 className="text-lg font-bold text-gray-900">{selectedService.date}</h4>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 flex items-center border-b pb-2 text-sm uppercase tracking-wider">
                  <User className="h-4 w-4 mr-2 text-primary" /> Pelanggan
                </h4>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500 uppercase tracking-tighter font-bold">Nama</p>
                  <p className="text-gray-900 font-bold">{selectedService.customer}</p>
                  <p className="text-sm text-gray-500 uppercase tracking-tighter font-bold mt-2">WhatsApp</p>
                  <p className="text-primary font-black underline">{selectedService.phone}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 flex items-center border-b pb-2 text-sm uppercase tracking-wider">
                  <Smartphone className="h-4 w-4 mr-2 text-primary" /> Perangkat
                </h4>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500 uppercase tracking-tighter font-bold">Model</p>
                  <p className="text-gray-900 font-bold">{selectedService.device}</p>
                  <p className="text-sm text-gray-500 uppercase tracking-tighter font-bold mt-2">Keluhan</p>
                  <p className="text-gray-700 italic bg-gray-50 p-3 rounded-xl border border-dashed border-gray-200">
                    "{selectedService.issue}"
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 p-6 rounded-2xl text-white flex justify-between items-center shadow-xl">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Biaya Service</p>
                <h3 className="text-3xl font-black text-yellow-400">Rp {selectedService.fee.toLocaleString()}</h3>
              </div>
              <button className="bg-white text-gray-900 px-6 py-3 rounded-xl font-black flex items-center hover:bg-yellow-400 transition-all">
                <CreditCard className="h-5 w-5 mr-2" />
                Bayar Sekarang
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ServicePage;
