# Product Requirements

## 1. Target Users & Roles

| Role                         | Primary Experience          | Core Responsibilities                                                                                 |
| ---------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Customer**                 | Marketplace & Storefronts   | Discover pharmacies, search/browse medicines, upload prescriptions, place and track orders.           |
| **Pharmacy Owner / Manager** | Pharmacy Portal (`/portal`) | Manage storefront configuration, catalogue, inventory, pricing, staff, and orders.                    |
| **Registered Pharmacist**    | Pharmacy Portal (`/portal`) | Review and approve/reject prescriptions for Schedule H/H1/X orders prior to dispensing.               |
| **Platform Administrator**   | Platform Admin (`/admin`)   | Verify pharmacy licenses, manage component catalogue & pricing, audit compliance, handle escalations. |

---

## 2. Core Functional Areas

### 2.1 Pharmacy Onboarding, Identity & Verification

- Pharmacies register with business details, physical address, **Form 20 / Form 21** retail drug license numbers, issuing state authority, and **Registered Pharmacist** credentials.
- Platform Admin verifies documents before activating the pharmacy's public storefront.
- **Mandatory Identity & Disclosures:** Every storefront unconditionally displays the pharmacy's legal name, license number, supervising pharmacist, address, and regulatory notices outside the customisable section system.

### 2.2 Pharmacy Storefront Customisation

- Shared config-driven renderer at `/pharmacy/[slug]` using validated theme tokens and ordered sections (`hero_banner`, `promo_banner`, `featured_products`, `product_carousel`, `category_grid`, `offers_section`, `pharmacy_intro`, `contact_location`).
- Component availability and pricing are driven by the backend component catalogue.
- Builder lifecycle: add, remove, reorder, configure, preview, save draft, and publish.

### 2.3 Product Catalogue, Inventory & Pricing

- **Master Reference vs. Pharmacy Inventory:**
  - _Recommended default:_ Platform maintains a shared master medicine/product reference (composition, manufacturer, pack size, schedule classification: `OTC`, `SCHEDULE_H`, `SCHEDULE_H1`, `SCHEDULE_X`), while each pharmacy manages its own SKU availability, stock quantity, batch/expiry, and selling price (capped at MRP).
  - _Trade-off:_ Purely per-pharmacy free-form catalogues are simpler initially but fragment search and schedule classification.

### 2.4 Search & Product Discovery

- Customer marketplace supports searching medicines/wellness items, browsing categories, and discovering nearby/verified pharmacies.
- Storefront pages support browsing and searching within a single pharmacy's catalogue.

### 2.5 Cart, Orders & Order Lifecycle

- **Single-Pharmacy Cart (Recommended MVP Default):** Restrict each cart/checkout to one pharmacy to avoid split-fulfilment complexity, mismatched delivery fees, and multi-pharmacist prescription checks.
  - _Trade-off:_ Multi-pharmacy cart improves convenience for rare items but complicates checkout, shipping, and Rx verification.
- **Order Lifecycle:** `DRAFT` → `PENDING_RX_REVIEW` (if Rx items present) → `CONFIRMED` → `PACKED` → `OUT_FOR_DELIVERY` → `DELIVERED` (or `CANCELLED` / `RX_REJECTED`).

### 2.6 Payments, Delivery & Notifications

- **Payments:** Online payment (UPI/cards via Indian payment gateway, e.g., Razorpay/Cashfree — _gateway selection pending_) and optional Cash on Delivery (COD).
  - _Recommended default for Rx orders:_ Authorize/collect payment only after pharmacist prescription approval (or hold/auto-refund on rejection).
- **Delivery:** Pharmacy self-delivery in local radius for MVP; third-party logistics (3PL) integration deferred.
- **Notifications:** Order status and Rx review alerts via email/SMS/in-app (_provider pending_).

### 2.7 Admin Operations & Auditability

- Immutable audit log for pharmacy verification, license status changes, storefront publish events, Schedule H1/X prescription approvals, and admin overrides.

---

## 3. Indian Pharmacy Regulations & Compliance

### Initial Regulatory Baseline (Subject to Legal Review)

Under the **Drugs and Cosmetics Act, 1940** and **Drugs and Cosmetics Rules, 1945** (enforced by **CDSCO** and State Drug Control Departments):

1. **Brick-and-Mortar License Backing:** Draft E-Pharmacy Rules (G.S.R. 817(E), 2018) are not yet enacted as standalone final law; offline retail rules apply to online orders. Every fulfilling retail pharmacy must hold the **applicable Form 20 / Form 21 retail drug licences**—distinct from wholesale licences—and operate under a **Registered Pharmacist** (Pharmacy Act, 1948).
2. **Schedule Controls:**
   - **Schedule H:** Prescription from a Registered Medical Practitioner (RMP) required; `Rx` warning applies.
   - **Schedule H1:** Prescription required plus a separate dispensing register (patient name/address, prescriber, drug, quantity) retained for **3 years**.
   - **Schedule X:** Strictly regulated schedule under the Drugs and Cosmetics Rules, 1945 (distinct from separate NDPS Act narcotic/psychotropic classifications), requiring a separate retail licence and duplicate prescription retention for **2 years** (_recommended MVP default: exclude Schedule X from online ordering pending legal review_).
3. **Advertising Restrictions:** Under the **Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954** and D&C Rules, platforms must not advertise or promote prescription-only (`Schedule H/H1/X`) medicines.
4. **Data Privacy (DPDP Act, 2023):** Prescriptions and medical records constitute personal data requiring granular consent, purpose limitation (e.g., masking prescription images from delivery riders), security safeguards (encryption + RBAC), breach notification, and statutory retention alignment, subject to notified DPDP Rules and legal counsel sign-off.

### Items Requiring Legal Validation (Pending)

- Marketplace intermediary liability boundaries vs. direct-seller obligations under Indian e-commerce & D&C rules.
- Whether Schedule X should be permanently excluded or supported later with physical duplicate pickup.
- Exact digital signature / e-prescription format acceptance across target Indian states.
- State-specific GST invoicing and drug-control reporting requirements.
