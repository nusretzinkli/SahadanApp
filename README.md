# 🏆 Sahadanapp - Football Management System

Sahadanapp is a modern web application developed for managing football leagues, teams, and players. It includes a .NET Core Web API backend and React TypeScript frontend built with N-Tier Architecture principles.

## 📋 Table of Contents

- [Features](#-features)
- [Technologies](#-technologies)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [API Documentation](#-api-documentation)
- [Usage](#-usage)
- [Contributing](#-contributing)

## ✨ Features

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
- Position selection (Goalkeeper, Defender, Midfielder, Forward - single position)

### 🖼️ Image Management
- Image upload and storage
- Static file service

## 🛠️ Technologies

### Backend (.NET Core)
- **.NET 9.0** - Latest .NET version
- **Entity Framework Core** - ORM
- **SQL Server** - Database
- **AutoMapper** - Object mapping
- **Swagger/OpenAPI** - API documentation
- **N-Tier Architecture** - Architectural pattern

### Frontend (React)
- **React 19** - UI library
- **TypeScript** - Type safety
- **Redux Toolkit** - State management
- **React Router** - Page routing
- **SASS** - CSS preprocessor
- **Responsive Design** - Mobile compatible

## 📁 Project Structure

```
sahadanapp/
├── Sahadan.Api/                 # .NET Core Web API
│   ├── Sahadan.API/            # API layer
│   ├── Sahadan.Core/           # Domain layer
│   ├── Sahadan.Repository/     # Data Access layer
│   ├── Sahadan.Service/        # Business Logic layer
│   └── Sahadan.DataAccess/     # DbContext
├── Sahadan.Client/             # React Frontend
│   └── Sahadan.Client/         # React application
└── README.md                   # This file
```

### N-Tier Architecture
- **Presentation Layer (API)**: Handles HTTP requests, Swagger documentation
- **Business Logic Layer (Service)**: Business rules, AutoMapper configuration
- **Data Access Layer (Repository)**: Data access, Entity Framework configuration
- **Data Layer (DbContext)**: Database connection and context

## 🚀 Installation

### Requirements
- .NET 9.0 SDK
- SQL Server (LocalDB or Full SQL Server)
- Node.js 16+ and npm
- Visual Studio 2022 or VS Code

### Backend Installation

1. **Clone the repository:**
```bash
git clone https://github.com/username/sahadanapp.git
cd sahadanapp
```

2. **Navigate to API project:**
```bash
cd Sahadan.Api
```

3. **Configure database connection string:**
Edit the connection string in `Sahadan.API/appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=SahadanDb;Trusted_Connection=true;"
  }
}
```

4. **Run migrations:**
```bash
cd Sahadan.API
dotnet ef database update
```

5. **Run the API:**
```bash
dotnet run
```

The API will run at `https://localhost:7000`.

### Frontend Installation

1. **Navigate to client folder:**
```bash
cd Sahadan.Client/Sahadan.Client
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the application:**
```bash
npm start
```

The frontend will run at `http://localhost:3000`.

## 📚 API Documentation

You can access Swagger documentation when the API is running:
- **Swagger UI**: `https://localhost:7000/swagger`

### Main Endpoints

#### Leagues
- `GET /api/League/get-all` - List all leagues
- `GET /api/League/with-id/get-all?id={id}` - Get specific league
- `POST /api/League` - Create new league
- `PUT /api/League` - Update league
- `DELETE /api/League` - Delete league

#### Teams
- `GET /api/Team/get-all` - List all teams
- `GET /api/Team/with-id/get-all?id={id}` - Get specific team
- `POST /api/Team` - Create new team
- `PUT /api/Team` - Update team
- `DELETE /api/Team` - Delete team

#### Players
- `GET /api/Player` - List all players
- `GET /api/Player/{id}` - Get specific player
- `POST /api/Player` - Create new player
- `PUT /api/Player` - Update player
- `DELETE /api/Player` - Delete player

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

## 🗄️ Database

### Models

#### League
- `LeagueId` (int, Primary Key)
- `LeagueName` (string) - League name
- `Value` (decimal) - League value
- `ImagePath` (string) - League logo path
- `Teams` (ICollection<Team>) - Teams

#### Team
- `TeamId` (int, Primary Key)
- `TeamName` (string) - Team name
- `LeagueId` (int, Foreign Key) - Associated league
- `ImagePath` (string) - Team logo path
- `Players` (ICollection<Player>) - Players

#### Player
- `Id` (int, Primary Key)
- `Name` (string) - Player name
- `Positions` (List<Position>) - Position (single position)
- `Salary` (decimal) - Salary
- `TeamId` (int?, Foreign Key) - Associated team
- `ImagePath` (string) - Player photo path

## 🔧 Development

### Adding New Controller

1. Add new controller to `Sahadan.API/Controllers/` folder
2. Add interface to `Sahadan.Core/Services/` folder
3. Add implementation to `Sahadan.Service/Services/` folder
4. Configure dependency injection in `Program.cs`

### Adding New Model

1. Add model to `Sahadan.Core/Models/` folder
2. Add EF Core configuration to `Sahadan.Repository/Configurations/` folder
3. Add DbSet to `SahadanDbContext.cs`
4. Create and apply migration

### Frontend Development

1. **New Component**: Add to `src/components/` folder
2. **Redux State**: Create slice in `src/features/` folder
3. **API Service**: Add to `src/services/` folder
4. **TypeScript Types**: Define in `src/types/` folder

## 🐛 Debugging

### Common Issues

1. **Database Connection Error**
   - Check connection string
   - Ensure SQL Server is running

2. **Migration Error**
   - Run `dotnet ef database update` command
   - Delete and recreate database

3. **CORS Error**
   - Ensure frontend URL is defined in CORS policy

4. **API Connection Error**
   - Ensure API is running
   - Check environment variables

## 📝 Notes

- All API responses return in `CustomResponse<T>` format
- Error handling is done with `CustomExceptionMiddleware`
- Static files are stored in `wwwroot` folder
- CORS is open to all origins (for development)
- Responsive design is developed with mobile-first approach
- TypeScript strict mode is active

## 🤝 Contributing

1. Fork this repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👨‍💻 Developer

This project was developed by [Developer Name].

## 📞 Contact

For questions: nsrtznkl213@gmail.com

---

⭐ If you liked this project, don't forget to give it a star!