# 🪔 Puja Bazar

**Puja Bazar** is a MERN Stack e-commerce web application designed to help customers easily discover and purchase puja essentials and festive products in one place.

## ✨ Features

- User registration and login
- Browse and explore puja products
- Add products to cart
- User-specific shopping cart
- Secure authentication using JWT
- Checkout and order placement
- My Orders section to view order history
- Order cancellation
- Responsive user interface
- Festival and puja essentials shopping

## 🛠️ Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- JavaScript
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

**Tools**
- Git and GitHub
- VS Code
- Postman
- MongoDB Atlas

## 🚀 Deployment

- **Frontend:** Deployed on Vercel
- **Backend:** Deployed on Render

Backend URL: https://puja-bazar.onrender.com

## 📁 Project Structure

```text
Puja-Bazar/
├── Frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       └── utils/
│
└── backend/
    ├── controllers/
    ├── models/
    ├── routes/
    ├── middleware/
    └── server.js
```

## ⚙️ Run Locally

1. Clone the repository:

```bash
git clone https://github.com/manshi-mathuri/Puja-Bazar.git
```

2. Install frontend dependencies:

```bash
cd Frontend
npm install
npm run dev
```

3. For the backend, open another terminal:

```bash
cd backend
npm install
```

Configure the required environment variables in the backend `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm start
```

## 👩‍💻 Author

**Manshi Kumari**

GitHub: https://github.com/manshi-mathuri

---

*Built with ❤️ for making puja shopping easier.*
