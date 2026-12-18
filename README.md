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

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_FRONTEND_GITHUB_URL
cd pizzahub-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
BETTER_AUTH_URL=http://localhost:3000
```

Add other environment variables if they are used by your local frontend configuration, such as your ImgBB public API key.

### 4. Start the development server

```bash
npm run dev
```

Open:

`http://localhost:3000`

## Backend Setup

The frontend requires the PizzaHub Express backend to be running.

Follow the installation instructions in the backend repository README.

## Build for Production

```bash
npm run build
npm start
```

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Payment: Stripe

Configure the production environment variables and authentication callback URLs before deployment.

## Important Notes

- Never commit `.env` or `.env.local` files.
- Never expose secret API keys in frontend code.
- Configure the production API URL before deployment.
- Configure Google OAuth redirect URLs for the deployed domain.
- Configure Stripe webhook endpoints for production.

## Author

PizzaHub — Tazbir Khan Prince

