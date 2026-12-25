# Smart Inventory & Expiry Management System

A starter full-stack inventory application built with React, Spring Boot and MySQL.

## Features
- Product create, update, list and delete
- Stock quantity and low-stock status
- Product batches with expiry dates
- Expired and next-30-day expiry alerts
- Sales recording with automatic stock reduction
- Dashboard summary and recent sales

> This is a functional MVP starter. It does not yet include user login/role permissions, PDF/Excel exports, scheduled email/SMS notifications, or forecasting. Add those before presenting it as a production-ready system.

## Requirements
- JDK 21
- Maven 3.6+ (or use Eclipse's Maven integration)
- Node.js 20+
- MySQL 8+

## 1. Database
Open MySQL Workbench and run:
```sql
CREATE DATABASE smart_inventory;
```
Edit `backend/src/main/resources/application.properties` and replace `CHANGE_ME` with your MySQL password. Keep your real password private and do not commit it to GitHub.

## 2. Run backend
In a terminal:
```bash
cd backend
mvn spring-boot:run
```
Backend: http://localhost:8080

## 3. Run frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

## API endpoints
- `GET/POST /api/products`
- `GET/PUT/DELETE /api/products/{id}`
- `GET/POST /api/batches`
- `GET /api/batches/alerts`
- `GET/POST /api/sales`
- `GET /api/dashboard`

## Notes
- Spring Boot creates/updates tables automatically using Hibernate (`ddl-auto=update`).
- Expiry alert window is 30 days.
- A batch addition increases the product's aggregate stock.
- A sale decreases aggregate product stock. For a production system, sales should consume specific batches using FEFO (first-expiry-first-out), and all stock changes should be wrapped in database transactions.
