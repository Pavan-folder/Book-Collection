# Book-Collection

## Project Description
Book-Collection is a full-stack application designed to manage and explore a collection of books. It features a backend API built with NestJS and a frontend built with Next.js, providing efficient and scalable server-side operations alongside a modern React-based user interface.

## Table of Contents
- [Features](#features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Setup and Installation](#setup-and-installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)
- [License](#license)

## Features
| Feature                  | Description                                      |
|--------------------------|------------------------------------------------|
| Book Management          | Add, update, delete, and view books             |
| Category Management      | Organize books by categories                      |
| Navigation               | User-friendly navigation for browsing collections|
| Favorites                | Mark books as favorites for quick access         |
| Scraping Service         | Automated scraping of book data from external sources |
| Pagination & Filtering   | Efficient data retrieval with pagination and filters |

## Architecture
![Architecture Diagram](docs/architecture.png)
*Figure: High-level architecture of the Book-Collection application.*

## Technology Stack
| Layer       | Technology          |
|-------------|---------------------|
| Backend     | NestJS, TypeScript   |
| Frontend    | Next.js, React       |
| Database    | SQLite               |
| Caching     | Redis                |
| Job Queue   | Bull                 |
| Containerization | Docker, Docker Compose |

## Setup and Installation

### Prerequisites
- Node.js (>=14.x)
- npm (>=6.x)
- Docker (optional, for containerized setup)

### Installation Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/Pavan-folder/Book-Collection.git
   cd Book-Collection
   ```
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
4. Configure environment variables as needed (refer to `.env.example` files).

5. Run the backend server:
   ```bash
   npm run start:dev
   ```
6. Run the frontend server:
   ```bash
   npm run dev
   ```

## Usage
- Access the frontend UI at `http://localhost:3000`
- Use the backend API at `http://localhost:3001` (or configured port)

## API Endpoints
| Endpoint                 | Method | Description                          |
|--------------------------|--------|------------------------------------|
| `/products`              | GET    | List all products                   |
| `/products/:id`          | GET    | Get product details by ID           |
| `/categories`            | GET    | List all categories                 |
| `/favorites`             | GET    | List user favorites                 |
| `/scraping/start`        | POST   | Start scraping job                  |
| `/navigation`            | GET    | Get navigation structure           |

## Contributing
Contributions are welcome! Please fork the repository and create a pull request with your changes. Ensure code quality and tests are included.

## License
This project is licensed under the MIT License.
