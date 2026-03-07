# Bangkit Cell Frontend Architecture

Frontend Bangkit Cell dibangun sebagai **Single Page Application (SPA)** yang berkomunikasi dengan backend Laravel melalui REST API.

Tujuan utama frontend:

- Mudah digunakan oleh staff konter
- Cepat untuk transaksi kasir
- Tampilan sederhana untuk user umur 20–60 tahun
- Responsive untuk desktop dan tablet

---

# 1. Tech Stack

## Framework
Vue 3 (Composition API)

## Language
TypeScript

## Styling
TailwindCSS

## State Management
Pinia

## HTTP Client
Axios

## Router
Vue Router

## UI Components
HeadlessUI / Shadcn Vue

---

# 2. Frontend Architecture

Frontend mengikuti layered architecture.

UI Layer  
↓  
Page Layer  
↓  
State Layer (Pinia)  
↓  
Service Layer (API)  
↓  
Backend API (Laravel)

---

# 3. Project Structure

src/

app/  
router/  
layouts/

pages/  
dashboard/  
service/  
pos/  
inventory/  
phones/  
reports/

components/

ui/  
forms/  
tables/  
modals/  
cards/

stores/

serviceStore.ts  
inventoryStore.ts  
transactionStore.ts  
customerStore.ts  

services/

api.ts  
serviceApi.ts  
productApi.ts  
transactionApi.ts  
inventoryApi.ts  

types/

service.ts  
product.ts  
transaction.ts  

utils/

formatCurrency.ts  
dateFormatter.ts  

---

# 4. Layout Structure

Aplikasi menggunakan satu layout utama.

AppLayout terdiri dari:

Sidebar  
Topbar  
Main Content  

Sidebar digunakan untuk navigasi utama aplikasi.

---

# 5. Sidebar Navigation

Menu utama dibuat sederhana agar mudah digunakan oleh staff toko.

Dashboard  
Service HP  
Penjualan  
HP Second  
Stok Sparepart  
Laporan  
Pengaturan  

---

# 6. Dashboard Page

Dashboard menampilkan ringkasan aktivitas toko.

Widgets:

Service masuk hari ini  
Service selesai  
Penjualan hari ini  
Stok hampir habis  

Quick Actions:

+ Service Baru  
+ Transaksi Baru  
+ Tambah HP Second  

---

# 7. Service Page

Halaman untuk mengelola service HP.

Features:

Service List  
Create Service  
Update Service Status  
View Service Detail  

Service Status:

Waiting  
In Progress  
Done  
Taken  

---

# 8. POS (Point of Sale) Page

Halaman transaksi kasir.

Sections:

Product Search  
Cart  
Payment Panel  

Flow:

Search product  
Add to cart  
Calculate total  
Select payment method  
Submit transaction  

---

# 9. Inventory Page

Halaman untuk mengelola stok sparepart.

Features:

Product list  
Current stock  
Low stock warning  

Actions:

Add product  
Update stock  
View stock movement  

---

# 10. Phone Marketplace Page

List HP second yang tersedia.

Fields:

Brand  
Model  
Storage  
Condition  
Price  

Actions:

Add phone  
Edit phone  
Mark as sold  

---

# 11. Reports Page

Owner dapat melihat laporan bisnis.

Reports:

Sales Report  
Service Report  
Inventory Report  

Filter:

Today  
This week  
This month  
Custom date range  

---

# 12. State Management (Pinia)

Store dipisah berdasarkan domain.

Stores:

serviceStore  
inventoryStore  
transactionStore  
customerStore  

Example responsibilities:

serviceStore

fetch services  
create service  
update service status  

---

# 13. API Service Layer

Semua request API dipisah dari component.

Example:

serviceApi.ts

Functions:

getServices()  
createService()  
updateServiceStatus()  

---

# 14. UI Design Principles

Aplikasi harus mudah digunakan oleh staff konter.

Principles:

Button besar  
Form sederhana  
Minim input manual  
Status dengan warna jelas  

Status colors:

Waiting = Yellow  
In Progress = Blue  
Done = Green  
Problem = Red  

---

# 15. Performance Optimization

Lazy loading untuk halaman besar.

Example:

Service Page  
Reports Page  

Code splitting digunakan untuk mengurangi bundle size.

---

# 16. Future Improvements

Offline mode (PWA)

Barcode scanning

Thermal receipt printing

Realtime dashboard