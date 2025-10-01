A modern, full-stack inventory management system built with React.js frontend and Express.js backend. Manage your inventory items with ease, featuring real-time search, filtering, and low-stock alerts.

🚀 Features
📦 Inventory Management - Add, edit, delete, and view inventory items

🔍 Smart Search & Filter - Search by name/supplier and filter by category

⚠️ Low Stock Alerts - Visual alerts for items below reorder level

📊 Real-time Updates - Instant updates across the application

🎨 Responsive Design - Works perfectly on desktop and mobile devices

🔒 Security Features - Helmet, CORS, Rate Limiting, and Compression

⚡ Performance Optimized - Caching and optimization middleware

🛠️ Tech Stack
Frontend
React.js - UI framework

Vite - Build tool and dev server

Axios - HTTP client for API calls

CSS3 - Styling with modern features

Backend
Node.js - Runtime environment

Express.js - Web framework

Security Middleware - Helmet, CORS, Rate Limiting

Performance - Compression, caching headers

📁 Project Structure
text
inventoryhub/
├── backend/
│   ├── models/
│   │   └── inventory.js
│   ├── routes/
│   │   └── inventory.js
│   ├── middleware/
│   │   └── optimization.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── InventoryList.jsx
│   │   │   ├── AddItemForm.jsx
│   │   │   └── SearchFilter.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── README.md
🚀 Quick Start
Prerequisites
Node.js (v14 or higher)

npm or yarn

Installation & Running
Clone the repository

bash
git clone <repository-url>
cd inventoryhub
Setup Backend

bash
cd backend
npm install
npm run dev
Backend runs on: http://localhost:5000

Setup Frontend (in a new terminal)

bash
cd frontend
npm install
npm run dev
Frontend runs on: http://localhost:3000

Access the Application
Open your browser and navigate to: http://localhost:3000

📚 API Endpoints
Method	Endpoint	Description
GET	/api/inventory	Get all inventory items
GET	/api/inventory/:id	Get single item by ID
POST	/api/inventory	Create new inventory item
PUT	/api/inventory/:id	Update existing item
DELETE	/api/inventory/:id	Delete inventory item
GET	/api/inventory/search/:query	Search items
GET	/api/inventory/data/categories	Get all categories
🎯 Usage Guide
Adding Items
Fill out the "Add New Item" form

Required fields: Name, Category, Quantity, Price

Optional: Supplier, Reorder Level

Click "Add to Inventory"

Managing Items
Edit: Click the "Edit" button on any item

Delete: Click the "Delete" button (with confirmation)

Search: Use the search bar to find items by name or supplier

Filter: Use category dropdown to filter items

Low Stock Alerts
Items with quantity at or below reorder level are highlighted in red

Low stock badge appears next to item names

Summary shows total low stock items

🔧 Configuration
Backend Configuration
Port: 5000 (configurable via environment variable)

Rate limiting: 100 requests per 15 minutes

CORS enabled for frontend integration

Frontend Configuration
Port: 3000 (configurable in vite.config.js)

API proxy to backend

Responsive breakpoints for mobile devices

🛡️ Security Features
Helmet.js - Security headers

CORS - Cross-origin resource sharing

Rate Limiting - Abuse prevention

Input Validation - Server-side validation

Compression - Gzip compression for responses

🚀 Deployment
Backend Deployment
bash
cd backend
npm start
Frontend Production Build
bash
cd frontend
npm run build
The built files will be in the dist folder, ready for deployment to any static hosting service.

🤝 Contributing
Fork the project

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📝 License
This project is licensed under the MIT License - see the LICENSE file for details.

👥 Authors
Your Name - Initial work

🙏 Acknowledgments
React.js community

Express.js team

Vite.js for excellent developer experience

📞 Support
If you have any questions or run into issues, please open an issue on the GitHub repository.