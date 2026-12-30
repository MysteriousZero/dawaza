# Backend Module Boundaries _(Reference — Backend Repository)_

> **Repository Scope:** Backend module design belongs to the **separate Java + Spring Boot backend repository (name TBD)**. This document is retained in `MysteriousZero/dawaza` as an initial cross-repository reference.

The Spring Boot backend is structured as a **modular monolith** with strict package boundaries. Cross-module communication uses Spring service interfaces or internal domain events—never direct repository/table access across modules.

| Module         | Responsibilities                                                                   | Owns Data                                                                 |
| -------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `identity`     | Users, authentication, JWT/session tokens, RBAC roles                              | `users`, `user_roles`, `refresh_tokens`                                   |
| `pharmacy`     | Pharmacy onboarding, license metadata, verification status, staff membership       | `pharmacies`, `pharmacy_licenses`, `pharmacy_staff`                       |
| `storefront`   | Component catalogue, pricing/entitlements, draft/published storefront configs      | `storefront_components`, `storefront_configs`                             |
| `catalog`      | Master product reference, pharmacy SKUs, inventory, batch/expiry, pricing          | `master_products`, `pharmacy_products`, `inventory_batches`               |
| `order`        | Carts, checkout, order state machine, prescription uploads, Rx review, H1 register | `carts`, `orders`, `order_items`, `prescriptions`, `schedule_h1_register` |
| `payment`      | Payment intents, gateway webhooks, refunds, settlement records                     | `payments`, `refunds`                                                     |
| `notification` | Outbox-driven SMS, email, and in-app notifications                                 | `notification_outbox`                                                     |
| `audit`        | Append-only compliance & admin action audit trail                                  | `audit_logs`                                                              |

## Frontend Alignment (`MysteriousZero/dawaza`)

The SvelteKit frontend mirrors these domain boundaries via route groups (`(marketplace)`, `(portal)`, `(admin)`), generic UI (`src/lib/components/ui/`), domain UI (`src/lib/domains/`), and typed REST clients (`src/lib/api/`).
