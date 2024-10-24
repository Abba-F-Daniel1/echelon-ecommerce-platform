# ECHELON: Luxury & Local Brands E-Commerce Web App

## Project Overview
**ECHELON** is an e-commerce platform connecting Nigerian consumers with both international luxury brands and emerging African designers. The platform overcomes shipping barriers, currency issues, and increases visibility for African brands. It offers a seamless shopping experience with global shipping, local payment options, and tailored promotions.

## Problem Statement

### 1. Restricted Access to Global Luxury Brands
- **Challenge**: Nigerian consumers face barriers in purchasing from global luxury brands due to shipping restrictions and limited payment options.
- **Solution**: ECHELON partners with global delivery aggregators, displays prices in local currencies, and integrates with local payment systems like Paystack and Flutterwave.

### 2. Lack of Visibility for Emerging African Designers
- **Challenge**: African brands struggle to gain exposure and compete with global brands.
- **Solution**: The "Discover" section features African designers, showcasing their stories, products, and customer reviews.

## Project Goals
- **Global Accessibility**: Allow Nigerian consumers to easily shop from luxury brands with local delivery and payment options.
- **Support for Local Brands**: Promote and support emerging African designers globally.
- **Seamless User Experience**: Create a smooth shopping experience with currency support, secure payments, and reliable delivery.

## Key Features
- **International Luxury Brands**: Access products from brands like Gucci and Louis Vuitton.
- **Emerging African Designers**: Discover unique African brands in the "Discover" section.
- **Currency and Payment Support**: Prices in local currency and integration with Paystack, Flutterwave, and mobile money.
- **Personalization**: Recommendations based on user preferences.
- **Global Delivery**: Seamless delivery through international shipping providers.

## Tech Stack
### Frontend:
- **React.js**: User interface development
- **Next.js**: Server-side rendering
- **Tailwind CSS**: Styling
- **Axios**: API requests

### Backend:
- **Node.js with Express**: Backend logic and API
- **MongoDB**: NoSQL database
- **JWT**: Authentication and session management
- **Payment Integration**: Paystack and Flutterwave

### Third-Party Integrations:
- **Shipping API**: DHL or other shipping providers
- **Social Media API**: Integrate with Instagram, Facebook, and Twitter
- **Firebase**: User authentication and media storage

## Website Pages
- **Home Page**: Overview of luxury and local brands
- **Product Listing Page**: Filter and sort products by category, price, and brand
- **Product Detail Page**: Detailed view with reviews, pricing, and purchase options
- **Discover Section**: Features African designers with brand stories and reviews
- **Cart Page**: View added products, adjust quantities, and proceed to checkout
- **Checkout Page**: Enter shipping details and complete payment
- **User Profile Page**: Manage account and order history
- **Admin Dashboard**: Manage products, orders, and users
- **Login/Signup Pages**: Secure user authentication

## Target Users & Personas
- **High-Income Luxury Shoppers**: Ages 25-45, high-income professionals seeking global luxury goods.
- **Fashion-Conscious Consumers**: Ages 18-35, trendsetters interested in unique African brands.
- **Emerging African Designers**: African fashion designers looking for global visibility.

## Git Setup and Version Control Workflow
### Repository Structure:

### Branching Strategy:
- **main**: Stable, production-ready code.
- **develop**: Pre-production integration of frontend and backend.
- **feature/branch-name**: Feature branches for individual development tasks.

### Workflow:
1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo.git
2. Create a new feature branch:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/branch-name
3. Commit your changes:
   ```bash
   git add .
   git commit -m "Added feature description"
4. Push your changes:
   ```bash
   git push origin feature/branch-name
5. Open a pull request (PR) for review before merging into develop.

[Project Documentation](https://docs.google.com/document/d/11Bc6lEjsZJXoskcCT1UDI_clMQnCOw6yaWWTxSkigEk/edit?usp=sharing)
