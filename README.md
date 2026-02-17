# PopMenu Challenge - Restaurant Menu Management System

A comprehensive Ruby on Rails API application with a React frontend for managing restaurants, menus, and menu items with intelligent item reusability across menus. **API-only backend** (JSON responses) with Swagger UI documentation.

[![Ruby](https://img.shields.io/badge/Ruby-3.3.0-red)](https://www.ruby-lang.org/)
[![Rails](https://img.shields.io/badge/Rails-8.0.2-red)](https://rubyonrails.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16.4-blue)](https://www.postgresql.org/)
[![RSpec](https://img.shields.io/badge/Tests-RSpec-green)](https://rspec.info/)

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [JSON Import](#json-import)
- [Database Schema](#database-schema)
- [Testing](#testing)
- [Development](#development)

## Features

### Multi-Restaurant Management
- Full CRUD operations for restaurants
- Each restaurant can have multiple menus

### Smart Menu System
- Create multiple menus per restaurant (Breakfast, Lunch, Dinner, etc.)
- Nested resource structure for clean URL patterns
- Menu-specific item management

### Intelligent Menu Item Reusability
**The Core Innovation:**
- **Globally Unique Items**: Menu items are unique by name across the entire system
- **Zero Duplication**: No duplicate menu items in the database
- **Multi-Menu Support**: The same item can appear on multiple menus
- **Automatic Reuse**: Adding an item with an existing name automatically reuses it
- **Flexible Pricing**: Prices can be updated when reusing items

**Example (via JSON Import):**
```bash
# Import creates "Caesar Salad" on lunch menu, reuses it on dinner menu
curl -X POST http://localhost:3000/api/v1/imports/restaurants \
  -H "Content-Type: application/json" \
  -d '{"restaurants":[{"name":"Cafe","menus":[{"name":"lunch","menu_items":[{"name":"Caesar Salad","price":8.99}]},{"name":"dinner","menu_items":[{"name":"Caesar Salad"}]}]}]}'
# The item exists once in the database but appears on both menus!
```

### Data Integrity
- Restaurant names are unique
- MenuItem names are globally unique
- Menu-MenuItem combinations are unique (no duplicates on same menu)
- Proper foreign key constraints and indexes
- Cascading deletes with smart cleanup

### Comprehensive Testing
- RSpec test suite with 100+ tests
- API-focused testing approach
- Tests for nested resource scoping
- Security tests preventing cross-restaurant access
- Tests for item reusability and cascade behaviors

## Architecture

### Database Relationships

```
Restaurant (1) ──< (N) Menu (N) ──< (N) MenuItem
                            └──────────┘
                         MenuMenuItem
                        (Join Table)
```

- **Restaurant** has many **Menus** (1:N)
- **Menu** belongs to **Restaurant** (N:1)
- **Menu** has many **MenuItems** through **MenuMenuItems** (N:N)
- **MenuItem** has many **Menus** through **MenuMenuItems** (N:N)

### Key Models

**Restaurant**
- Attributes: `name` (unique)
- Associations: `has_many :menus`

**Menu**
- Attributes: `name`, `restaurant_id`
- Associations: `belongs_to :restaurant`, `has_many :menu_items through :menu_menu_items`

**MenuItem**
- Attributes: `name` (unique), `price_in_cents`
- Associations: `has_many :menus through :menu_menu_items`
- Validations: Name uniqueness, price > 0

**MenuMenuItem**
- Attributes: `menu_id`, `menu_item_id`
- The join table enabling many-to-many relationship
- Unique constraint on `[menu_id, menu_item_id]` combination

## Getting Started

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) (20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (2.0+)

### Quick Setup

```bash
# Clone the repository
git clone git@github.com:marcus-souza-soares/popmenu.git
cd popmenu

# Build and start services (PostgreSQL, Redis, Rails API, React frontend)
docker compose build
docker compose up -d db redis

# Setup database
docker compose run --rm app bin/rails db:create
docker compose run --rm app bin/rails db:migrate
docker compose run --rm app bin/rails db:seed

# Start app and frontend
docker compose up
```

### Docker Compose Services

| Service   | Port | Description                    |
|-----------|------|--------------------------------|
| **app**   | 3000 | Rails API (backend)            |
| **frontend** | 8080 | Vite + React (SPA)          |
| **db**    | 5430 | PostgreSQL 16.4                |
| **redis** | 6379 | Redis 7                        |

### Accessing the Application

- **Frontend (React)**: http://localhost:8080
- **API Base URL**: http://localhost:3000/api/v1
- **API Documentation (Swagger UI)**: http://localhost:3000/api-docs/
- **OpenAPI Specification**: http://localhost:3000/api-docs/openapi.yaml
- **Health Check**: http://localhost:3000/up

> **Note:** The backend is **API-only** (JSON). There are no HTML views except the api-docs Swagger UI.

## API Documentation

### Interactive API Documentation

The API includes **interactive Swagger UI documentation** where you can:
- Browse all available endpoints
- Try out API calls directly from the browser
- See request/response examples
- Download the OpenAPI specification

**Access Swagger UI**: http://localhost:3000/api-docs/

The complete OpenAPI 3.1 specification is available at:
- YAML: http://localhost:3000/api-docs/openapi.yaml

### Base URL
```
http://localhost:3000/api/v1
```

All endpoints are namespaced under `/api/v1/`:
- `GET/POST /api/v1/restaurants`
- `GET/PATCH/PUT/DELETE /api/v1/restaurants/:id`
- `GET/POST /api/v1/restaurants/:restaurant_id/menus`
- `GET/PATCH/PUT/DELETE /api/v1/restaurants/:restaurant_id/menus/:id`
- `POST /api/v1/imports/restaurants` (JSON import)

Menu items are returned as nested data within menus (no separate CRUD endpoints).

### Authentication
Currently, no authentication is required.

### HTTP Status Codes

- `200 OK` - Successful GET, PUT, PATCH, DELETE requests
- `201 Created` - Successful POST request
- `404 Not Found` - Resource not found
- `422 Unprocessable Entity` - Validation errors

### Error Response Format

```json
{
  "name": ["can't be blank"],
  "price_in_cents": ["must be greater than 0"]
}
```

## JSON Import

Import restaurant data from JSON files via HTTP endpoint!

### Quick Start

```bash
# Import the sample data file
curl -X POST http://localhost:3000/api/v1/imports/restaurants \
  -F "file=@restaurant_data.json"
```

### Features

- **HTTP Endpoint** - POST JSON files to `/api/v1/imports/restaurants`
- **Smart Processing** - Uses adapter pattern and Interactor services
- **Detailed Logs** - Success/fail status for each restaurant, menu, and item
- **Error Handling** - Comprehensive validation and exception handling
- **Item Reuse** - Automatically reuses menu items across menus


## Database Schema

### Key Tables

**restaurants**
```sql
- id: bigint (PK)
- name: string (UNIQUE, NOT NULL)
- created_at: datetime
- updated_at: datetime
```

**menus**
```sql
- id: bigint (PK)
- name: string (NOT NULL)
- restaurant_id: bigint (FK, NOT NULL)
- created_at: datetime
- updated_at: datetime
```

**menu_items**
```sql
- id: bigint (PK)
- name: string (UNIQUE, NOT NULL)
- description: text
- price_in_cents: integer (NOT NULL)
- menu_id: bigint (FK, NOT NULL)
- created_at: datetime
- updated_at: datetime
```

**menu_menu_items**
```sql
- id: bigint (PK)
- menu_id: bigint (FK, NOT NULL)
- menu_item_id: bigint (FK, NOT NULL)
- created_at: datetime
- updated_at: datetime
- UNIQUE INDEX on [menu_id, menu_item_id]
```

### Cascading Behavior

- Deleting a **Restaurant** → Deletes all its **Menus**
- Deleting a **Menu** → Deletes all **MenuMenuItems** (but preserves **MenuItems**)
- Removing an item from a menu → Deletes the **MenuMenuItem** only

## Testing

### Running Tests

```bash
# Run all tests
docker compose run --rm app bin/rspec

# Run specific test file
docker compose run --rm app bin/rspec spec/controllers/restaurants_controller_spec.rb

# Run tests with documentation format
docker compose run --rm app bin/rspec --format documentation
```

### Test Coverage

- **Controllers**: Full API testing for all endpoints
- **Models**: Validation and association tests
- **Integration**: Nested resource scoping and security

### Sample Test Output

```
RestaurantsController
  GET #index
    returns a success response
    returns all restaurants
    includes menus in restaurant data

Finished in 2.34 seconds (files took 1.2 seconds to load)
120 examples, 0 failures
```

## Development

### Code Style

This project follows Ruby community style guidelines enforced by RuboCop:

```bash
# Check code style
docker compose run --rm app bin/rubocop

# Auto-fix issues
docker compose run --rm app bin/rubocop -a
```

### Sample Data

The seed file creates realistic test data:

- **3 Restaurants**: Tasty Bites, Ocean Grill & Bar, Bella Italia
- **10 Menus**: Various themed menus per restaurant
- **37 Unique Menu Items**: Diverse items demonstrating reusability
- **63 Menu-MenuItem associations**: Strategic item placements

## Project Stats

- **Ruby Version**: 3.3.0
- **Rails Version**: 8.0.2
- **Database**: PostgreSQL 16.4
- **Test Framework**: RSpec 8.0
- **Code Lines**: ~2,000+ lines
- **Test Coverage**: 120+ examples
- **API Endpoints**: 15+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Author

**Marcus Souza Soares**
- GitHub: [@marcus-souza-soares](https://github.com/marcus-souza-soares)

## Acknowledgments

- Built with Ruby on Rails
- Created as part of the PopMenu technical challenge

---
