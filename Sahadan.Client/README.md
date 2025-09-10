# ⚽ Sahadanapp Client

React TypeScript frontend application of the Sahadanapp project. Developed with modern React 19 and Redux Toolkit.

## 📋 Table of Contents

- [Features](#-features)
- [Technologies](#-technologies)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [Development](#-development)

## ✨ Features

### 🎨 User Interface
- **Responsive Design** - Compatible with all devices
- **Modern UI/UX** - User-friendly interface
- **Loading States** - Loading states
- **Error Handling** - Error management

### 🏟️ League Management
- League list display
- Create new league
- Delete league
- League detail page
- League image management

### ⚽ Team Management
- Team list display
- Create new team
- Delete team
- Team detail page
- Team image management
- League-team relationship

### 👥 Player Management
- Player list display
- Create new player
- Delete player
- Player detail page
- Player image management
- Team-player relationship
- Position selection (single position)

## 🛠️ Technologies

### Core
- **React 19** - UI library
- **TypeScript 4.9.5** - Type safety
- **React Router 7.7.1** - Page routing

### State Management
- **Redux Toolkit 2.8.2** - State management
- **React Redux 9.2.0** - React-Redux connection

### Styling
- **SASS 1.89.2** - CSS preprocessor
- **CSS Modules** - Scoped styling
- **Responsive Design** - Mobile compatible

### Development
- **Create React App** - Project scaffold
- **ESLint** - Code linting
- **Jest** - Unit testing
- **React Testing Library** - Component testing

## 📁 Project Structure

```
Sahadan.Client/
├── public/                     # Static files
│   ├── index.html             # Main HTML file
│   └── images/                # General images
├── src/                       # Source code
│   ├── components/            # Reusable components
│   ├── pages/                 # Page components
│   ├── layouts/               # Layout components
│   ├── app/                   # Redux store and configuration
│   ├── services/              # API services
│   ├── types/                 # TypeScript type definitions
│   ├── utils/                 # Helper functions
│   ├── styles/                # Global styles
│   ├── App.tsx                # Main application component
│   └── index.tsx              # Application entry point
├── package.json               # Dependencies
└── tsconfig.json              # TypeScript configuration
```

## 🚀 Installation

### Requirements
- Node.js 16+ 
- npm or yarn
- Sahadanapp API must be running

### Steps

1. **Navigate to project directory:**
```bash
cd Sahadan.Client/Sahadan.Client
```

2. **Install dependencies:**
```bash
npm install
# or
yarn install
```

3. **Set environment variables:**
Create `.env` file:
```env
REACT_APP_API_URL=https://localhost:7000/api
REACT_APP_IMAGE_URL=https://localhost:7000/images
```

4. **Start the application:**
```bash
npm start
# or
yarn start
```

The application will run at `http://localhost:3000`.

## 💻 Usage

### Main Page
- Select "Leagues", "Teams" or "Players" from the left menu
- Related data is listed in each section
- Large datasets are managed with pagination system

### League Management
1. **League List**: Select "Leagues" from the left menu
2. **New League**: Click "Add League" button to create a new league
3. **League Detail**: Click on league card to view details
4. **Delete League**: Click delete button on league detail page

### Team Management
1. **Team List**: Select "Teams" from the left menu
2. **New Team**: Click "Add Team" button
3. **League Selection**: Select league from dropdown
4. **Team Detail**: Click on team card to view details

### Player Management
1. **Player List**: Select "Players" from the left menu
2. **New Player**: Click "Add Player" button
3. **Position Selection**: Select single position from dropdown (Goalkeeper, Defender, Midfielder, Forward)
4. **Team Assignment**: Select team from dropdown
5. **Player Detail**: Click on player card to view details

## 🔧 Development

### Adding New Page

1. Add new page component to `src/pages/` folder
2. Add route definition to `src/app/routes.ts`
3. Add link to navigation menu

### Adding New Component

1. Add new component to `src/components/` folder
2. Define TypeScript interfaces
3. Add SASS styles

### Redux Store Management

1. Add new slice to `src/app/slices/` folder
2. Add reducer to `src/app/store.ts`
3. Use useSelector and useDispatch in components

### API Services

1. Add new service to `src/services/` folder
2. Define TypeScript types
3. Add error handling

## 🧪 Testing

### Running Tests
```bash
npm test
# or
yarn test
```

### Test Coverage
```bash
npm run test:coverage
# or
yarn test:coverage
```

## 📦 Build

### Development Build
```bash
npm run build
# or
yarn build
```

### Production Build
```bash
npm run build:prod
# or
yarn build:prod
```

## 🚀 Deployment

### Netlify
1. Create build files
2. Upload `build` folder to Netlify
3. Set environment variables

### Vercel
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set output folder: `build`

## 🐛 Debugging

### Common Issues

1. **API Connection Error**
   - Ensure API is running
   - Check CORS settings
   - Check environment variables

2. **Build Error**
   - Check TypeScript errors
   - Fix import/export errors
   - Resolve dependency conflicts

3. **Routing Error**
   - Check route definitions
   - Ensure BrowserRouter is used correctly

## 📝 Notes

- All API calls use async/await pattern
- Error management is done with error boundaries
- Responsive design is developed with mobile-first approach
- TypeScript strict mode is active

## 📞 Support

For questions: nsrtznkl213@gmail.com
