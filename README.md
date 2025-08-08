# RAIQA Health Assignment - Counter App

A professional React/Next.js application built for the RAIQA Health coding assignment. This app demonstrates counter functionality, list management, and sorting capabilities with a beautiful, responsive UI.

## 🚀 Features

### Core Requirements
- ✅ **Counter Component**: Increment/decrement with minimum value of 0
- ✅ **Add to List**: Add current counter value to list (only if > 0)
- ✅ **Auto Reset**: Counter resets to 0 after adding to list
- ✅ **List Display**: Shows all added numbers in a responsive grid
- ✅ **Sorting**: Toggle between ascending and descending order
- ✅ **Clean UI**: Modern, responsive design with Tailwind CSS

### Bonus Features Implemented
- 🎯 **Duplicate Prevention**: Prevents adding the same number twice
- 🏆 **Min/Max Highlighting**: Visual indicators for highest and lowest values
- 🗑️ **Clear List**: Reset button to clear all numbers
- 💾 **LocalStorage Persistence**: Data persists between browser sessions
- 📊 **Statistics**: Shows total count, highest, and lowest values
- 🎨 **Professional UI**: Beautiful gradients, animations, and visual feedback

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React useState hooks
- **Persistence**: Browser localStorage

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd raiqa_health_assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build & Deploy

1. **Build for production**
   ```bash
   npm run build
   # or
   yarn build
   ```

2. **Start production server**
   ```bash
   npm start
   # or
   yarn start
   ```

## 📁 Project Structure

```
raiqa_health_assignment/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── Counter.tsx
│       └── ListView.tsx
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🎯 Component Details

### Counter.tsx
- Displays current count with visual styling
- Increment (+) and Decrement (-) buttons
- Add to List button (disabled when count is 0)
- Auto-reset functionality after adding

### ListView.tsx
- Grid display of all numbers
- Sort toggle (ascending/descending)
- Visual highlighting of min/max values
- Statistics panel
- Clear list functionality

### Main Page (page.tsx)
- Integrates Counter and ListView components
- Handles localStorage persistence
- Manages global state
- Responsive layout with header and footer

## 🎨 UI/UX Features

- **Responsive Design**: Works on all screen sizes
- **Visual Feedback**: Hover effects, button states, animations
- **Color Coding**: Different colors for min/max values
- **Loading States**: Smooth loading experience
- **Professional Styling**: Modern gradients and shadows
- **Accessibility**: Proper contrast and interactive elements

## 🚀 Deployment

This project is ready for deployment on Vercel:

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy with default settings

## 📋 Assignment Checklist

- ✅ Counter functionality (increment/decrement/add)
- ✅ List display and management
- ✅ Sorting feature (ascending/descending)
- ✅ Clean, responsive UI
- ✅ TypeScript implementation
- ✅ Next.js framework
- ✅ No build errors
- ✅ Ready for GitHub and Vercel deployment
- ✅ All bonus features implemented

## 🏆 Additional Features

This implementation goes above and beyond the requirements with:
- Professional-grade UI/UX design
- Complete TypeScript typing
- LocalStorage data persistence
- Comprehensive error handling
- Performance optimizations
- Accessibility considerations
- Detailed documentation

---

**Built with ❤️ for RAIQA Health**

