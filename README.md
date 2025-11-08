# Menu Management System API

A Node.js backend server for menu management that allows creating and managing categories, subcategories, and items with their respective attributes.

## Features

- Create, read, and update operations for Categories, SubCategories, and Items
- Hierarchical structure: Categories -> SubCategories -> Items
- Tax management at each level
- Search functionality for items
- Automated price calculation with discounts

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <repository-name>
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:
```env
PORT=5000
MONGODB_URL=mongodb://localhost:27017/menu_management
CORS_ORIGIN=http://localhost:3000
```

4. Start the server:
```bash
npm run dev
```

## API Endpoints

### Categories

- `POST /api/categories` - Create a new category
- `GET /api/categories` - Get all categories
- `GET /api/categories/id/:id` - Get category by ID
- `GET /api/categories/name/:name` - Get category by name
- `PUT /api/categories/:id` - Update category

### SubCategories

- `POST /api/subcategories` - Create a new subcategory
- `GET /api/subcategories` - Get all subcategories
- `GET /api/subcategories/category/:categoryId` - Get subcategories by category ID
- `GET /api/subcategories/id/:id` - Get subcategory by ID
- `GET /api/subcategories/name/:name` - Get subcategory by name
- `PUT /api/subcategories/:id` - Update subcategory

### Items

- `POST /api/items` - Create a new item
- `GET /api/items` - Get all items
- `GET /api/items/category/:categoryId` - Get items by category ID
- `GET /api/items/subcategory/:subCategoryId` - Get items by subcategory ID
- `GET /api/items/id/:id` - Get item by ID
- `GET /api/items/search?name=:name` - Search items by name
- `PUT /api/items/:id` - Update item

## Request Examples

### Create Category
```json
POST /api/categories
{
    "name": "Beverages",
    "image": "https://example.com/beverages.jpg",
    "description": "All types of drinks",
    "taxApplicability": true,
    "tax": 5,
    "taxType": "GST"
}
```

### Create SubCategory
```json
POST /api/subcategories
{
    "name": "Hot Drinks",
    "image": "https://example.com/hot-drinks.jpg",
    "description": "Hot beverages including coffee and tea",
    "categoryId": "category_id_here",
    "taxApplicability": true,
    "tax": 5
}
```

### Create Item
```json
POST /api/items
{
    "name": "Cappuccino",
    "image": "https://example.com/cappuccino.jpg",
    "description": "Italian coffee drink",
    "categoryId": "category_id_here",
    "subCategoryId": "subcategory_id_here",
    "taxApplicability": true,
    "tax": 5,
    "baseAmount": 100,
    "discount": 10
}
```

## Development

To start the server in development mode with auto-reload:

```bash
npm run dev
```

## Testing

You can test the APIs using Postman. Import the provided collection (if available) or use the example requests above.

## Error Handling

The API returns appropriate HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 404: Not Found
- 500: Internal Server Error

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request