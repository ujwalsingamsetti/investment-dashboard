# Investment Dashboard (Upstox Clone)

A full-stack investment dashboard application built with React.js and Node.js, featuring portfolio tracking, real-time market data, order placement simulation, and comprehensive analytics.

## 🚀 Features

### Authentication
- User registration and login with JWT
- Secure password encryption
- Session management
- Protected routes

### Dashboard
- Portfolio summary with P&L calculations
- Interactive charts for performance tracking
- Market overview with trending stocks
- Real-time data visualization

### Portfolio Management
- Holdings tracking with detailed metrics
- Portfolio allocation visualization
- P&L analysis per stock
- Investment summary

### Order Management
- Buy/sell order placement
- Order history and tracking
- Balance management
- Transaction validation

### Market Data
- Stock search functionality
- Real-time price quotes
- Market trends and analytics
- Mock data for demonstration

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd investment-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Configuration**
   - Copy `.env.example` to `.env`
   - Update MongoDB URI and JWT secret
   ```
   MONGODB_URI=mongodb://localhost:27017/investment-dashboard
   JWT_SECRET=your-secret-key-here
   PORT=5000
   ```

4. **Start MongoDB**
   ```bash
   mongod
   ```

5. **Run the application**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on http://localhost:5001
   - Frontend development server on http://localhost:3000

## 🏗️ Project Structure

```
investment-dashboard/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── store/          # Redux store and slices
│   │   └── App.js          # Main app component
│   └── package.json
├── server/                 # Express backend
│   └── index.js           # Server entry point
├── routes/                # API routes
│   ├── auth.js            # Authentication routes
│   ├── portfolio.js       # Portfolio management
│   ├── orders.js          # Order management
│   └── market.js          # Market data
├── models/                # MongoDB models
│   ├── User.js            # User model
│   ├── Portfolio.js       # Portfolio model
│   └── Order.js           # Order model
├── middleware/            # Custom middleware
│   └── auth.js            # JWT authentication
└── package.json           # Root package.json
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get user profile

### Portfolio
- `GET /api/portfolio` - Get user portfolio
- `GET /api/portfolio/analytics` - Portfolio analytics

### Orders
- `POST /api/orders` - Place new order
- `GET /api/orders` - Get order history

### Market
- `GET /api/market/search/:query` - Search stocks
- `GET /api/market/quote/:symbol` - Get stock quote
- `GET /api/market/trending` - Get trending stocks

## 🎯 Key Features Demonstration

### User Authentication
- Secure registration and login system
- JWT-based session management
- Protected routes and middleware

### Portfolio Tracking
- Real-time portfolio valuation
- P&L calculations and analytics
- Holdings management with detailed metrics

### Order Management
- Simulated buy/sell operations
- Order validation and execution
- Transaction history tracking

### Market Integration
- Stock search and discovery
- Price quotes and market data
- Trending stocks display

### Data Visualization
- Interactive charts using Recharts
- Portfolio allocation pie charts
- Performance trend analysis

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
Set the following in production:
- `MONGODB_URI` - Production MongoDB connection
- `JWT_SECRET` - Strong secret key
- `NODE_ENV=production`

## 🧪 Testing

Run tests with:
```bash
npm test
```

## 📈 Future Enhancements

- Real-time WebSocket integration
- Advanced charting and technical analysis
- News and market sentiment integration
- Mobile app development
- Advanced order types (limit, stop-loss)
- Portfolio optimization algorithms

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

**Ujwal Singamsetti**
- Full Stack Developer
- Specializing in React.js, Node.js, and FinTech applications

---

**Built with passion for financial technology and modern web development practices.**