# PizzaHub — Pizza Ordering & Delivery Platform

PizzaHub is a role-based pizza ordering and delivery platform where customers can explore and order pizzas, vendors can manage their pizza menus and orders, and admins can manage users and approve menu items.
## Features

### Authentication
- Email and password registration and login.
- Google authentication.
- Role-based registration for Customers and Vendors.
- Protected dashboards for Customer, Vendor, and Admin.
- Profile management.

### Customer
- Browse available pizzas.
- Search and filter menu items.
- Filter by category and location.
- Sort pizzas by price.
- View pizza details.
- Place orders with delivery information.
- View and cancel pending orders.
- Customer dashboard with order statistics.

### Vendor
- Vendor dashboard with statistics and charts.
- Create, update, and delete menu items.
- Manage menu item availability.
- View customer orders.
- Accept or reject orders.
- Free plan supports a maximum of 3 active menu items.
- Premium plan supports unlimited active menu items.
- Upgrade to Premium using Stripe Checkout.
- Premium badge and featured menu items.
- Manage profile and business information.

### Admin
- Admin dashboard with platform statistics.
- View registered users.
- Block and unblock users.
- Review pending menu items.
- Approve or reject menu submissions.

### Payment
- Stripe Checkout integration for Vendor Premium upgrades.
- Stripe webhook payment verification.
- Premium Lifetime activation after successful payment.
- Transaction records stored in MongoDB.

## Technologies Used

- Next.js (App Router)
- React
- JavaScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Lucide React
- Better Auth
- Express.js (Backend API)
- MongoDB
- Stripe

## Author

PizzaHub — Tazbir Khan Prince

