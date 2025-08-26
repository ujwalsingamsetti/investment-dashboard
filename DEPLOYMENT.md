# Deployment Guide

## GitHub Deployment

### 1. Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `investment-dashboard` or your preferred name
3. Don't initialize with README (we already have one)

### 2. Push to GitHub

```bash
# Add remote origin (replace with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/investment-dashboard.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 3. Environment Setup for Production

Create a `.env` file with production values:
```
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_strong_secret_key
PORT=5001
NODE_ENV=production
```

## Deployment Options

### Option 1: Heroku Deployment

1. **Install Heroku CLI**
2. **Login to Heroku**:
   ```bash
   heroku login
   ```

3. **Create Heroku App**:
   ```bash
   heroku create your-app-name
   ```

4. **Set Environment Variables**:
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set NODE_ENV=production
   ```

5. **Deploy**:
   ```bash
   git push heroku main
   ```

### Option 2: Vercel Deployment (Frontend)

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy Frontend**:
   ```bash
   cd client
   vercel --prod
   ```

3. **Deploy Backend** (separate deployment):
   - Use Heroku, Railway, or Render for backend

### Option 3: Railway Deployment

1. **Connect GitHub Repository** to Railway
2. **Set Environment Variables** in Railway dashboard
3. **Deploy** automatically on push

### Option 4: Render Deployment

1. **Connect GitHub Repository** to Render
2. **Create Web Service** for backend
3. **Create Static Site** for frontend
4. **Set Environment Variables**

## Production Checklist

- [ ] MongoDB Atlas setup for production database
- [ ] Strong JWT secret key
- [ ] Environment variables configured
- [ ] CORS configured for production domain
- [ ] Build optimized for production
- [ ] Error logging implemented
- [ ] Security headers added
- [ ] Rate limiting implemented

## Local Development Setup

1. **Clone Repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/investment-dashboard.git
   cd investment-dashboard
   ```

2. **Install Dependencies**:
   ```bash
   npm run install-all
   ```

3. **Setup Environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your values
   ```

4. **Start Development**:
   ```bash
   npm run dev
   ```

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Create Pull Request

## Support

For deployment issues, check:
- Environment variables are set correctly
- Database connection is working
- All dependencies are installed
- Build process completes successfully