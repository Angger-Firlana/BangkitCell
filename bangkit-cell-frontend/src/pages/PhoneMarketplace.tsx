import React, { useState } from 'react';
import { Search, Plus, Tag, Smartphone, Info, DollarSign, Camera } from 'lucide-react';
import Modal from '../components/ui/Modal';
import { Input, Select } from '../components/ui/Input';

const PhoneMarketplace = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const phones = [
    { id: 1, name: 'iPhone 11 128GB Black', condition: 'Mulus 95%', price: 5500000, status: 'Available', brand: 'Apple' },
    { id: 2, name: 'Samsung S21 FE 8/128', condition: 'Fullset Original', price: 4200000, status: 'Available', brand: 'Samsung' },
    { id: 3, name: 'Redmi Note 10 Pro', condition: 'Batangan', price: 2100000, status: 'Available', brand: 'Xiaomi' },
    { id: 4, name: 'Oppo Reno 6 5G', condition: 'Lecet Pemakaian', price: 2800000, status: 'Sold', brand: 'Oppo' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pasar HP Second</h1>
          <p className="text-gray-500 text-sm">Kelola stok unit handphone bekas</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary text-white px-5 py-2.5 rounded-xl flex items-center hover:bg-blue-800 transition-all shadow-lg shadow-blue-900/20 font-bold"
        >
          <Plus className="h-5 w-5 mr-2" />
          Tambah Unit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {phones.map((phone) => (
          <div key={phone.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all group flex flex-col">
            <div className="h-48 bg-gray-100 flex items-center justify-center text-gray-400 relative">
              <span className="text-xs font-bold uppercase tracking-widest">No Image</span>
              <div className="absolute top-3 left-3">
                <span className="bg-white/80 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-black uppercase text-gray-600 border border-gray-200">
                  {phone.brand}
                </span>
              </div>
              {phone.status === 'Sold' && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px]">
                  <span className="bg-white text-gray-900 px-4 py-1 rounded-full font-black uppercase tracking-widest text-sm transform -rotate-12 shadow-2xl">
                    Sold Out
                  </span>
                </div>
              )}
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="mb-3">
                <h3 className="font-black text-gray-900 leading-tight group-hover:text-primary transition-colors">{phone.name}</h3>
                <div className="flex items-center text-xs text-gray-500 mt-2 font-bold uppercase tracking-tighter">
                  <Tag className="h-3 w-3 mr-1 text-primary" />
                  {phone.condition}
                </div>
              </div>
              <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
                <p className="text-lg font-black text-primary">Rp {phone.price.toLocaleString()}</p>
                <button className="text-xs font-black text-gray-400 hover:text-primary uppercase tracking-widest">Detail</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Tambah Unit HP */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Tambah Unit HP Second"
        size="lg"
      >
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900 flex items-center text-sm uppercase tracking-wider text-primary">
                <Smartphone className="h-4 w-4 mr-2" /> Spesifikasi Unit
              </h4>
              <Select 
                label="Brand" 
                options={[
                  { label: 'Pilih Brand', value: '' },
                  { label: 'Samsung', value: 'samsung' },
                  { label: 'iPhone', value: 'iphone' },
                  { label: 'Xiaomi', value: 'xiaomi' },
                  { label: 'Oppo', value: 'oppo' },
                ]} 
              />
              <Input label="Model / Seri" placeholder="Contoh: iPhone 11 128GB" />
              <Input label="Kondisi" placeholder="Contoh: Mulus 98%, Fullset" />
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900 flex items-center text-sm uppercase tracking-wider text-primary">
                <Camera className="h-4 w-4 mr-2" /> Foto Unit
              </h4>
              <div className="border-2 border-dashed border-gray-200 rounded-2xl h-[165px] flex flex-col items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-all cursor-pointer bg-gray-50">
                <Plus className="h-8 w-8 mb-2" />
                <span className="text-xs font-bold uppercase tracking-widest">Upload Foto</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-gray-900 flex items-center text-sm uppercase tracking-wider text-primary">
              <DollarSign className="h-4 w-4 mr-2" /> Informasi Harga
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Harga Beli (Rp)" type="number" placeholder="0" helperText="Opsional untuk catatan modal" />
              <Input label="Harga Jual (Rp)" type="number" placeholder="0" />
            </div>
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
              Listing Unit
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PhoneMarketplace;
