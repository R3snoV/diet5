# 💪 Gym Diet App

A comprehensive fitness diet application for gym users who want to gain weight (bulk), lose weight (cut), or maintain weight. The app provides personalized daily calories, macronutrients, meal plans, and shopping lists.

## 🚀 Features

### 🔐 Authentication
- Email & password registration and login
- JWT-based session management
- Secure password hashing with bcrypt

### 👤 User Profile
- Age, weight (kg), height (cm)
- Gender selection
- Activity level (sedentary → very active)
- Goal selection (gain/lose/maintain weight)

### 🍽️ Diet & Nutrition System
- **BMR Calculation**: Basal Metabolic Rate using Mifflin-St Jeor Equation
- **TDEE Calculation**: Total Daily Energy Expenditure based on activity level
- **Target Calories**: Automatically calculated based on goal
  - Gain: TDEE + 400 calories
  - Lose: TDEE - 400 calories
  - Maintain: TDEE
- **Macronutrients**: 
  - Protein: 2.2g per kg bodyweight (or 30% of calories, whichever is higher)
  - Fats: 25% of calories
  - Carbs: Remaining calories

### 🥗 Meal Plan Generator
- Daily meal plan with:
  - Breakfast
  - Lunch
  - Dinner
  - 2 Snacks
- Uses simple gym foods:
  - Chicken Breast
  - Eggs
  - Rice
  - Oats
  - Vegetables (Broccoli, Spinach)
  - Olive Oil
  - Tuna
  - Greek Yogurt

### 🛒 Shopping List
- Automatically generates weekly shopping list (7 days)
- Based on meal plan requirements
- Easy-to-use checklist format

### 📊 Dashboard
- Daily calories overview
- BMR and TDEE display
- Macronutrient breakdown with visual bars
- Weight progress chart (Chart.js)
- Add weight entries

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Chart.js** - Progress charts
- **React Context** - State management

### Backend
- **Next.js API Routes** - Serverless API
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- MongoDB installed and running (or MongoDB Atlas account)

### Step 1: Clone and Install Dependencies

```bash
cd gym-diet-app
npm install
```

### Step 2: Environment Setup

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/gym-diet-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gym-diet-app
```

**For Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/gym-diet-app
```

### Step 3: Run the Application

**Development Mode:**
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

**Production Build:**
```bash
npm run build
npm start
```

## 🎯 Usage Guide

### 1. Register/Login
- Create a new account or login with existing credentials
- Email and password authentication

### 2. Complete Your Profile
- Navigate to **Profile** page
- Fill in:
  - Age
  - Weight (kg)
  - Height (cm)
  - Gender
  - Activity Level
  - Goal (Gain/Lose/Maintain)

### 3. View Dashboard
- See your calculated:
  - Target Calories
  - BMR (Basal Metabolic Rate)
  - TDEE (Total Daily Energy Expenditure)
  - Macronutrient breakdown (Protein, Carbs, Fats)

### 4. Get Meal Plan
- Navigate to **Meal Plan** page
- View your personalized daily meal plan
- See calories and macros for each meal

### 5. Generate Shopping List
- Navigate to **Shopping List** page
- View weekly shopping list (7 days)
- Check off items as you shop

### 6. Track Progress
- On Dashboard, add weight entries
- View progress chart over time
- Track your fitness journey

## 📁 Project Structure

```
gym-diet-app/
├── components/          # React components
│   ├── Layout.tsx      # Main layout with navigation
│   ├── ProtectedRoute.tsx
│   └── AddProgress.tsx
├── context/            # React Context
│   └── AuthContext.tsx # Authentication state
├── lib/                # Utilities
│   ├── mongodb.ts      # MongoDB connection
│   ├── auth.ts         # JWT utilities
│   ├── nutrition.ts    # BMR, TDEE, macros calculations
│   ├── mealPlan.ts     # Meal plan generator
│   ├── shoppingList.ts # Shopping list generator
│   └── api.ts          # API client
├── middleware/         # API middleware
│   └── auth.ts         # Authentication middleware
├── models/             # Database models
│   ├── User.ts         # User model
│   └── Progress.ts     # Progress tracking model
├── pages/              # Next.js pages
│   ├── api/            # API routes
│   │   ├── auth/       # Authentication endpoints
│   │   ├── profile/     # Profile endpoints
│   │   ├── nutrition/  # Nutrition calculation
│   │   ├── meal-plan/  # Meal plan generation
│   │   ├── shopping-list/ # Shopping list
│   │   └── progress/   # Progress tracking
│   ├── _app.tsx        # App wrapper
│   ├── index.tsx       # Dashboard
│   ├── login.tsx       # Login page
│   ├── register.tsx    # Registration page
│   ├── profile.tsx     # Profile settings
│   ├── meal-plan.tsx   # Meal plan display
│   └── shopping-list.tsx # Shopping list
├── styles/             # Global styles
│   └── globals.css     # Tailwind CSS
└── package.json        # Dependencies
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Profile
- `PUT /api/profile/update` - Update user profile (requires auth)

### Nutrition
- `GET /api/nutrition/calculate` - Calculate BMR, TDEE, macros (requires auth)

### Meal Plan
- `GET /api/meal-plan/generate` - Generate daily meal plan (requires auth)

### Shopping List
- `GET /api/shopping-list/generate` - Generate weekly shopping list (requires auth)

### Progress
- `GET /api/progress/get` - Get all progress entries (requires auth)
- `POST /api/progress/add` - Add new progress entry (requires auth)

## 🎨 Customization

### Adding New Foods
Edit `lib/mealPlan.ts` and add to `FOOD_DATABASE` array:

```typescript
{ name: 'Your Food', calories: 100, protein: 20, carbs: 5, fat: 2, unit: 'g' }
```

### Adjusting Nutrition Formulas
Edit `lib/nutrition.ts`:
- Modify `calculateBMR()` for different BMR formula
- Adjust `ACTIVITY_MULTIPLIERS` for activity levels
- Change calorie surplus/deficit in `calculateTargetCalories()`
- Modify macro ratios in `calculateMacros()`

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
4. Deploy!

### Other Platforms
- Ensure Node.js 18+ is supported
- Set environment variables
- Build command: `npm run build`
- Start command: `npm start`

## 💡 Improvement Suggestions

### Short-term Enhancements
1. **Food Database Expansion**
   - Add more gym-friendly foods
   - Include nutritional information for common brands
   - Add barcode scanning for packaged foods

2. **Meal Customization**
   - Allow users to swap foods in meal plan
   - Save favorite meal combinations
   - Meal plan history

3. **Progress Tracking**
   - Body measurements (waist, chest, etc.)
   - Progress photos
   - Workout tracking integration

4. **Notifications**
   - Meal reminders
   - Water intake tracking
   - Daily calorie reminders

### Long-term Features
1. **Social Features**
   - Share meal plans
   - Community challenges
   - Progress sharing

2. **Advanced Analytics**
   - Macro trends over time
   - Weight prediction
   - Calorie adjustment recommendations

3. **Mobile App**
   - React Native version
   - Offline support
   - Push notifications

4. **AI Integration**
   - Personalized meal recommendations
   - Smart shopping list optimization
   - Adaptive meal planning based on preferences

5. **Integration**
   - MyFitnessPal API
   - Fitbit/Apple Health
   - Gym equipment integration

6. **Premium Features**
   - Custom meal plans
   - Nutritionist consultation
   - Advanced analytics
   - Ad-free experience

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify network access for MongoDB Atlas

### JWT Errors
- Ensure `JWT_SECRET` is set in `.env`
- Clear browser localStorage and re-login

### Build Errors
- Delete `node_modules` and `.next` folder
- Run `npm install` again
- Check Node.js version (18+)

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on the repository.

---

**Built with ❤️ for fitness enthusiasts**

