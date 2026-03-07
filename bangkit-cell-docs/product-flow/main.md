# Bangkit Cell Management System
## System Flow Canvas

---

## 1. Login

**User Action**
- User memasukkan username/email dan password

**UI**
- Form login sederhana
- Input:
  - Username / Email
  - Password
- Button: Login

**System Process**
- Laravel authentication
- Validasi user
- Cek role user

**Goal**
- Mengamankan akses sistem

---

## 2. Dashboard

**User Action**
- User melihat ringkasan aktivitas toko

**UI**
- Service masuk hari ini
- Service selesai
- Penjualan hari ini
- Stok hampir habis

**Quick Actions**
- + Service Baru
- + Transaksi Baru
- + Tambah HP Second

**System Process**
- Query data dari:
  - transactions
  - service_jobs
  - inventories

**Goal**
- Memberi gambaran cepat kondisi toko

---

## 3. Service Baru

**User Action**
- Staff membuat data service baru

**UI Form**
- Nama pelanggan
- Nomor HP
- Device
- Masalah HP

**System Process**
- Insert ke table:
  - customers
  - service_jobs

**Default Status**
- Menunggu

**Goal**
- Mencatat service masuk

---

## 4. Progress Service

**User Action**
- Teknisi update status service

**Status Flow**

Menunggu → Dikerjakan → Selesai → Diambil

**UI**
- Tombol besar:
  - Mulai Service
  - Selesaikan Service

**System Process**
- Update `service_jobs.status_id`
- Catat ke `audit_logs`

**Goal**
- Melacak progress service

---

## 5. Pembayaran Service

**User Action**
- Kasir menerima pembayaran

**UI**
- Total biaya
- Pilih metode pembayaran

**Payment Methods**
- Cash
- Transfer
- QRIS

**System Process**
- Insert ke:
  - transactions
  - transaction_details

**Goal**
- Mencatat transaksi service

---

## 6. Penjualan Sparepart

**User Action**
- Kasir menjual sparepart

**UI**
- Search produk
- Tambah ke cart

**Cart Example**

LCD iPhone 11  
Qty: 1  
Price: 350000

**System Process**
- Insert transaksi
- Update stock

Tables:
- transactions
- transaction_details
- stock_movements

**Goal**
- Mencatat penjualan sparepart

---

## 7. Penjualan HP Second

**User Action**
- Kasir menjual HP second

**UI**
- List HP tersedia
- Klik tombol "Jual"

**HP Information**
- Brand
- Model
- Storage
- Kondisi
- Harga

**System Process**
- Update `listing_phones.sold_at`
- Insert transaksi

**Goal**
- Mengelola penjualan HP second

---

## 8. Manajemen Stok Sparepart

**User Action**
- Staff melihat dan menambah stok

**UI**
- List produk
- Current stock
- Indicator stok hampir habis

**Tambah Stok**
- Produk
- Qty
- Catatan

**System Process**
- Update:
  - inventories
  - stock_movements

**Goal**
- Mengontrol stok sparepart

---

## 9. Laporan

**User Action**
- Owner melihat laporan bisnis

**Available Reports**
- Laporan penjualan
- Laporan service
- Laporan stok
- Laporan profit

**Filter**
- Hari ini
- Minggu ini
- Bulan ini
- Custom date

**System Process**
- Query transaksi
- Agregasi data

**Goal**
- Monitoring performa toko

---

# Summary Flow

Login  
↓  
Dashboard  
↓  
Service / Penjualan / HP Second  
↓  
Transaksi  
↓  
Update Stok  
↓  
Laporan

---

# Design Principles

Agar mudah digunakan oleh user umur 20–60 tahun:

- Tombol besar
- Form sederhana
- Minim input manual
- Warna status yang jelas
- Quick action di dashboard

# Fitur Tambahan Penting
2. Backup Database

Auto backup setiap hari.

3. Role Permission

Owner
Kasir
Teknisi

4. Print Nota Thermal

Konter HP pasti butuh.