# 🚀 Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- MongoDB running locally OR MongoDB Atlas account

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file in the root directory:

**For Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/gym-diet-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gym-diet-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

### 3. Start MongoDB (if using local)
```bash
# Windows
mongod

# macOS/Linux
sudo mongod
```

### 4. Run the Application
```bash
npm run dev
```

### 5. Open Browser
Navigate to: `http://localhost:3000`

## First Steps

1. **Register** - Create a new account
2. **Complete Profile** - Fill in your age, weight, height, gender, activity level, and goal
3. **View Dashboard** - See your calculated calories and macros
4. **Get Meal Plan** - View your personalized daily meal plan
5. **Generate Shopping List** - Get your weekly shopping list
6. **Track Progress** - Add weight entries to track your journey

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check your connection string in `.env`
- For Atlas: Verify network access and credentials

### Port Already in Use
- Change port: `npm run dev -- -p 3001`
- Or kill the process using port 3000

### Module Not Found
- Delete `node_modules` and `.next` folders
- Run `npm install` again

## Need Help?
Check the full README.md for detailed documentation.

