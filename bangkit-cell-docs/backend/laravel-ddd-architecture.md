# Bangkit Cell Backend Architecture
Domain Driven Design (DDD)

Backend dibangun menggunakan Laravel dengan pendekatan **Domain Driven Design (DDD)** untuk menjaga kode tetap modular, scalable, dan mudah dikembangkan ketika sistem berkembang menjadi SaaS multi toko.

---

# 1. High Level Architecture

Presentation Layer  
↓  
Application Layer  
↓  
Domain Layer  
↓  
Infrastructure Layer  
↓  
Database  

---

# 2. Laravel Project Structure (DDD)

app/

Domains/
├── User
├── Customer
├── Service
├── Inventory
├── Sales
├── Phone
└── Report

Application/
├── Actions
├── DTOs
└── UseCases

Infrastructure/
├── Persistence
│   ├── Models
│   ├── Repositories
│   └── Mappers
└── Services

Http/
├── Controllers
├── Requests
└── Resources

Shared/
├── Enums
├── Traits
├── Exceptions
└── Helpers

Routes/
└── api.php

---

# 3. Bounded Context

Sistem dibagi menjadi beberapa domain utama:

User Domain  
Customer Domain  
Service Domain  
Inventory Domain  
Sales Domain  
Phone Domain  
Report Domain  

Setiap domain memiliki entity, repository, dan domain service masing-masing.

---

# 4. Database Mapping (ERD → Domain)

## User Domain

Tables

users  
roles  

Entities

User  
Role  

---

## Customer Domain

Tables

customers  

Entities

Customer  

---

## Service Domain

Tables

service_jobs  
service_status  
devices  

Entities

ServiceJob  
Device  
ServiceStatus  

Aggregate Root

ServiceJob

---

## Inventory Domain

Tables

products  
inventories  
stock_movements  

Entities

Product  
Inventory  
StockMovement  

Aggregate Root

Product

---

## Sales Domain

Tables

transactions  
transaction_details  
payment_methods  

Entities

Transaction  
TransactionDetail  
PaymentMethod  

Aggregate Root

Transaction

---

## Phone Domain

Tables

listing_phones  
devices  

Entities

ListingPhone  
Device  

Aggregate Root

ListingPhone

---

# 5. Database Improvements

## Add shop_id (Future SaaS)

Tambahkan field:

shop_id

pada tabel:

users  
transactions  
service_jobs  
products  
inventories  

---

## Add audit_logs table

audit_logs

Fields:

id  
user_id  
action  
table_name  
record_id  
old_value  
new_value  
created_at  

---

## Add timestamps

Tambahkan:

created_at  
updated_at  

---

## Add soft delete

Gunakan soft delete pada:

customers  
products  
listing_phones  

---

# 6. Backend Request Flow

Client Request  
↓  
Controller  
↓  
Request Validation  
↓  
Application Action  
↓  
Domain Service  
↓  
Repository  
↓  
Database  

---

# 7. Example Flow: Create Service

## Step 1 Controller

ServiceController menerima request.

---

## Step 2 Request Validation

CreateServiceRequest

Validasi:

customer_id  
device_id  
problem_description  

---

## Step 3 Application Layer

CreateServiceAction

---

## Step 4 Domain Layer

ServiceDomainService

Logic:

create service  
update status  
calculate cost  

---

## Step 5 Repository

ServiceRepository

---

# 8. Service Workflow

Customer datang  
↓  
Staff input service  
↓  
Status = WAITING  

Teknisi mulai service  

WAITING → IN_PROGRESS  

Teknisi selesai  

IN_PROGRESS → DONE  

Kasir menerima pembayaran  

---

# 9. Inventory Flow

Barang masuk  

StockMovement = IN  

Update:

inventories.current_stock

---

Barang keluar  

StockMovement = OUT  

Update:

inventories.current_stock

---

# 10. POS Transaction Flow

Kasir membuat transaksi

Select product  
Add to cart  
Calculate total  
Select payment  
Create transaction  

Tables affected:

transactions  
transaction_details  
stock_movements  

---

# 11. Phone Marketplace Flow

HP second masuk

Insert ke:

listing_phones

Status:

AVAILABLE

Ketika terjual:

status = SOLD

---

# 12. Reports

Reports menggunakan query dari:

transactions  
service_jobs  
stock_movements  

Contoh laporan:

Sales Report  
Service Report  
Inventory Report  

---

# 13. API Endpoint Structure

/api/v1

Auth

POST /login  
POST /logout  

Customers

GET /customers  
POST /customers  

Services

GET /services  
POST /services  
PATCH /services/{id}/status  

Inventory

GET /products  
POST /products  

Stock

POST /stock/in  
POST /stock/out  

Transactions

POST /transactions  
GET /transactions  

Phones

GET /phones  
POST /phones  

Reports

GET /reports/sales  
GET /reports/service  

---

# 14. Role Permissions

Owner  
Cashier  
Technician  

Owner

Full access

Cashier

Transactions  
Customers  

Technician

Update service status

---

# 15. Future Scalability

Jika sistem berkembang menjadi SaaS:

service-api  
inventory-api  
sales-api  
report-api  

Untuk saat ini cukup menggunakan **Modular Monolith dengan DDD**.

---

# Conclusion

Arsitektur ini memberikan:

- modular domain structure
- scalable backend
- maintainable code
- clean business logic