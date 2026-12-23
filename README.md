 ## RNR VASTRA 

A full-stack clothing e-commerce website.

 ## Features
- Category-wise products and product details
- Search, Today's Deals, New Arrivals
- Signup / Login with hashed passwords (bcrypt) and JWT cookie
- Cart and Wishlist saved per user
- Checkout with address, current location and demo payment (UPI, Card, Cash on Delivery)
- Active orders, order history and order cancel

## Tech Stack
- **Frontend:** React, Vite, React Router, Context API, CSS
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas

## Folder Structure
```
Backend/      Express server, models, routes
rnr-vastra/   React app
```

## How to Run

### Backend
Create `Backend/.env`:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```
Then:
```
cd Backend
npm install
node server.js
```

### Frontend
```
cd rnr-vastra
npm install
npm run dev
```
Open http://localhost:5173

## Note
Payment is a demo only. Do not enter real card or UPI details.
