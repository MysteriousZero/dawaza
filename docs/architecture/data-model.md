# Data Model Overview _(Reference — Backend Repository)_

> **Repository Scope:** Database schema, Flyway migrations, and tenant-isolation queries belong to the **separate Java + Spring Boot backend repository (name TBD)**. This document is retained in `MysteriousZero/dawaza` as an initial domain reference.

PostgreSQL is the single source of truth, owned exclusively by the Spring Boot backend and managed via versioned **Flyway** SQL migrations.

## Core Entities & Relationships

- **Identity & Access:** `users` ←→ `pharmacy_staff` (links owners/pharmacists to a `pharmacy_id` with role).
- **Pharmacies & Compliance:** `pharmacies` (`slug` unique, `status`: `PENDING_VERIFICATION | ACTIVE | SUSPENDED`) → `pharmacy_licenses` (Form 20/21 numbers, expiry, authority, supervising pharmacist).
- **Storefront:** `storefront_components` (catalogue, pricing) & `storefront_configs` (`pharmacy_id`, `status`: `DRAFT | PUBLISHED`, `theme_json`, `sections_json`, `version`).
- **Catalogue & Inventory:** `master_products` (name, composition, schedule `OTC | SCHEDULE_H | SCHEDULE_H1 | SCHEDULE_X`, MRP) → `pharmacy_products` (`pharmacy_id`, `master_product_id`, `selling_price`, `active`) → `inventory_batches` (`batch_number`, `expiry_date`, `quantity`).
- **Orders & Prescriptions:** `orders` (`customer_id`, `pharmacy_id`, `status`, `total_amount`) → `order_items`; `prescriptions` (`order_id`, `object_key`, `reviewed_by_pharmacist_id`, `review_status`, `notes`); `schedule_h1_register` (immutable 3+ year statutory log).
- **Audit:** `audit_logs` (append-only: `actor_id`, `action`, `entity_type`, `entity_id`, `metadata_json`, `created_at`).

## Multi-Pharmacy Data Isolation

- **Recommended Default:** Shared database and shared schema with mandatory `pharmacy_id` foreign keys on all pharmacy-scoped tables (`pharmacy_products`, `inventory_batches`, `storefront_configs`, `orders`, `pharmacy_staff`).
- Every portal query must derive `pharmacy_id` from the authenticated user's `pharmacy_staff` membership—never trusting a client-supplied `pharmacyId` without server-side ownership verification.
- _Trade-off:_ Separate schemas per pharmacy complicate migrations and cross-pharmacy marketplace search; shared schema + strict service/query scoping is simpler and scales well for thousands of pharmacies.
