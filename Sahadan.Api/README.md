# 🏆 Sahadanapp API

Backend API layer of the Sahadanapp project. Developed with .NET 9.0 and N-Tier Architecture principles.

## 📋 Table of Contents

- [Project Structure](#-project-structure)
- [Technologies](#-technologies)
- [Installation](#-installation)
- [API Endpoints](#-api-endpoints)
- [Database](#-database)
- [Development](#-development)

## 🏗️ Project Structure

```
Sahadan.Api/
├── Sahadan.API/                 # Web API layer
│   ├── Controllers/             # API Controllers
│   ├── Middleware/             # Custom middleware
│   ├── Properties/             # Launch settings
│   └── wwwroot/                # Static files
├── Sahadan.Core/               # Domain layer
│   ├── DTOs/                   # Data Transfer Objects
│   ├── Enums/                  # Enum definitions
│   ├── Models/                 # Domain models
│   ├── Repositories/           # Repository interfaces
│   └── Services/               # Service interfaces
├── Sahadan.Repository/         # Data Access layer
│   ├── Configurations/         # EF Core configurations
│   ├── Migrations/             # Database migrations
│   └── Repositories/           # Repository implementations
├── Sahadan.Service/            # Business Logic layer
│   ├── Mapping/                # AutoMapper profiles
│   └── Services/               # Service implementations
└── Sahadan.DataAccess/         # DbContext layer
```

## 🛠️ Technologies

- **.NET 9.0** - Framework
- **Entity Framework Core 9.0.7** - ORM
- **SQL Server** - Database
- **AutoMapper 12.0.1** - Object mapping
- **Swagger/OpenAPI** - API documentation
- **CORS** - Cross-Origin Resource Sharing

## 🚀 Installation

### Requirements
- .NET 9.0 SDK
- SQL Server (LocalDB or Full SQL Server)
- Visual Studio 2022 or VS Code

### Steps

1. **Navigate to project directory:**
```bash
cd Sahadan.Api
```

2. **Configure database connection:**
Edit `Sahadan.API/appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=SahadanDb;Trusted_Connection=true;"
  }
}
```

3. **Run migrations:**
```bash
cd Sahadan.API
dotnet ef database update
```

4. **Start the application:**
```bash
dotnet run
```

The API will run at `https://localhost:7000`.

## 📡 API Endpoints

### 🏟️ League Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/League/get-all` | List all leagues |
| GET | `/api/League/with-id/get-all?id={id}` | Get specific league |
| POST | `/api/League` | Create new league |
| PUT | `/api/League` | Update league |
| DELETE | `/api/League` | Delete league |

### ⚽ Team Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/Team/get-all` | List all teams |
| GET | `/api/Team/with-id/get-all?id={id}` | Get specific team |
| POST | `/api/Team` | Create new team |
| PUT | `/api/Team` | Update team |
| DELETE | `/api/Team` | Delete team |

### 👥 Player Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/Player` | List all players |
| GET | `/api/Player/{id}` | Get specific player |
| POST | `/api/Player` | Create new player |
| PUT | `/api/Player` | Update player |
| DELETE | `/api/Player` | Delete player |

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

### Migration Commands

```bash
# Create new migration
dotnet ef migrations add MigrationName

# Apply migrations to database
dotnet ef database update

# Rollback migration
dotnet ef database update PreviousMigrationName
```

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

### Swagger Documentation

Access Swagger UI when API is running:
- **URL**: `https://localhost:7000/swagger`
- **JSON**: `https://localhost:7000/swagger/v1/swagger.json`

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

## 📝 Notes

- All API responses return in `CustomResponse<T>` format
- Error handling is done with `CustomExceptionMiddleware`
- Static files are stored in `wwwroot` folder
- CORS is open to all origins (for development)

## 📞 Support

For questions: nsrtznkl213@gmail.com
