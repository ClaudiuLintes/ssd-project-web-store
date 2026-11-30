# SSD Project — Full-Stack E-Commerce Web Store

A full-stack e-commerce web application built specifically for browsing and purchasing Solid State Drives (SSDs) and storage accessories. Built with **React** and **Firebase**, the platform provides a responsive storefront for customers alongside an integrated **Database Control Panel** for store staff to manage inventory, pricing, and order fulfillment in real time.

---

**Live Demo:** [https://ssd-projectupt.web.app](https://ssd-projectupt.web.app) *(Public storefront & customer checkout flow enabled; the employee Database Control Panel is restricted to authorized admin accounts).*

## Tech Stack

* **Frontend:** React, JavaScript (ES6+), HTML5, CSS3
* **Backend & Cloud Services:** Firebase Authentication, Cloud Firestore, Firebase Hosting
* **Tooling & Environment:** npm, `.env` environment configuration

---

## Key Features

### Public Storefront (Guest Access)
* **Product Catalog & Discovery:** Browse SSDs and accessories across dedicated category sections or narrow results using the live search bar and multi-criteria filter menus.
* **Informational Pages:** View detailed product specifications as well as dedicated Store Info and Contact pages.
* **Authentication:** Register a new account with email/password or sign in using Google OAuth.

### Customer Account & Checkout
* **Persistent Shopping Basket:** Add items, update quantities, remove products, apply promotional discount codes, and view real-time cost and shipping calculations.
* **Order Placement:** Complete checkout via a structured order form supporting delivery/billing addresses, courier selection, delivery options, and payment method selection.
* **Order History & Profile Management:** View and filter personal order history under **Account → My Orders**, and update saved contact details or account passwords under **Security Options**.

### Employee Database Control Panel
* **Catalog Management (CRUD):** Add new products, edit specifications, preview product listings before publishing, and remove discontinued items via the **Database Product Editor**.
* **Live Inventory & Pricing Controls:** Quickly update stock availability and product pricing directly from the **Product List**.
* **Order Fulfillment:** Browse and filter all incoming customer orders and update order statuses (e.g., marking orders as delivered or canceled).

### User Experience & Responsiveness
* **Action Feedback & Error Handling:** Displays contextual alerts and validation feedback for successful actions and invalid inputs.
* **Responsive Layout:** Adapts across desktop and mobile viewports (designed primarily around `1920x1080` desktop displays).

---

## Firestore Database Architecture

Cloud Firestore stores application state across five top-level collections:

| Collection | Document Key | Stored Fields & Sub-structures |
| :--- | :--- | :--- |
| **`products`** | `ProdID` | `ID`, `GroupId`, `Title`, `Brand`, `Category`, `Type`, `Use`, `Model`, `Size`, `Color`, `Description`, `Image`, `Price`, `OldPrice`, `InStock` |
| **`brands`** | `BrandName` | `Name` (used to standardize brand tagging in the Product Editor) |
| **`users`** | `UserID` | `FirstName`, `LastName`, `Email`, `Phone`, `Address` (saved profile details for faster checkout) |
| **`basket`** | `UserID` | `Basket` (product ID list), `Cost`, `Discount`, `ShippingCost` |
| **`orders`** | `OrderID` | `ID`, `Date`, `OrderCost`, `Discount`, `DeliveryOption`, `CourierChoice`, `PaymentMethod`, `BillingAddress`, `DeliveryAddress`, `CustomerDetails` (`FirstName`, `LastName`, `Email`, `Phone`), `Products` (ordered item list) |

---

## Prerequisites
* **Node.js** (v18+ recommended) and **npm**
* A **Firebase** project with **Authentication** (Email/Password and Google providers) and **Cloud Firestore** enabled

## Future Improvements

* **Backend Role Enforcement:** Migrate employee access control from client-side UID lists to Firestore user role documents backed by granular Firestore Security Rules.
* **Account & Checkout Hardening:** Add email verification, multi-factor authentication (2FA), bot protection on registration/contact forms, and server-side discount/order validation via Firebase Cloud Functions.