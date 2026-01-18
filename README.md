# News-Portal

This is a React-based news portal platform with multi-user hierarchy-based approval system for news and ads posted on the platform.

## Features

- Modern, responsive UI with dark mode support
- Real-time news updates with breaking news ticker
- Auto-rotating hero slider
- Category-based news filtering
- User authentication and profiles
- Article commenting system
- Newsletter subscription
- Admin dashboard for content management
- SQLite database for data persistence

## Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS for styling
- Lucide React for icons
- Responsive design with mobile-first approach

### Backend
- Node.js with Express
- SQLite database
- RESTful API architecture
- CORS enabled for cross-origin requests

### Database
- SQLite for development (easily replaceable with PostgreSQL/MySQL for production)
- 14 tables covering users, articles, categories, comments, media, analytics, and more

## Database Schema

### Recommended Production Database: PostgreSQL
**Why PostgreSQL?**
- Full-text search capabilities
- JSON support for flexible metadata
- ACID compliance
- Excellent performance with large datasets
- Rich indexing options

### SQLite Schema (Current Implementation)

#### Core Tables

1. **users** - User accounts and profiles
   - user_id (PRIMARY KEY)
   - username, email, password_hash
   - full_name, profile_picture, bio
   - role (reader, journalist, editor, admin)
   - is_verified, is_active
   - created_at, updated_at, last_login

2. **categories** - News categories
   - category_id (PRIMARY KEY)
   - name, slug, description, icon, color
   - parent_category_id (for subcategories)
   - display_order, is_active

3. **articles** - Main news content
   - article_id (PRIMARY KEY)
   - title, slug, subtitle, content, excerpt
   - featured_image, image_caption, thumbnail
   - category_id, author_id
   - status (draft, published, archived)
   - is_breaking, is_featured, is_trending
   - view_count, share_count, comment_count
   - published_at, created_at, updated_at
   - metadata (JSON)

4. **comments** - User comments on articles
   - comment_id (PRIMARY KEY)
   - article_id, user_id, parent_comment_id
   - content, is_approved, is_flagged
   - like_count, created_at, updated_at

#### Supporting Tables

5. **tags** - Article tags
6. **article_tags** - Many-to-many article-tag relationships
7. **media** - File uploads (images, videos)
8. **article_media** - Article-media relationships
9. **newsletters** - Email subscriptions
10. **bookmarks** - User saved articles
11. **notifications** - User notifications
12. **breaking_news** - Breaking news ticker
13. **analytics** - Article view tracking
14. **ad_placements** - Advertisement management

### Entity Relationship Diagram

```
┌─────────────┐     ┌─────────────┐
│    users    │     │  categories │
│─────────────│     │─────────────│
│ user_id PK  │     │category_id PK│
│ username    │     │ name        │
│ email       │     │ slug        │
│ password    │     │ description │
│ role        │     │ color       │
│ ...         │     │ parent_id FK│
└─────────────┘     └─────────────┘
       │                   │
       │ 1..*              │ 1..*
       ▼                   ▼
┌─────────────┐     ┌─────────────┐
│  articles   │◄────┤article_tags │
│─────────────│     │─────────────│
│article_id PK│     │article_id FK│
│ title       │     │ tag_id FK   │
│ content     │     └─────────────┘
│ category_id │           ▲
│ author_id   │           │ 1..*
│ status      │     ┌─────────────┐
│ ...         │     │    tags     │
└─────────────┘     │─────────────│
       ▲            │ tag_id PK   │
       │            │ name        │
       │ 1..*       │ slug        │
       ▼            └─────────────┘
┌─────────────┐
│  comments   │
│─────────────│
│comment_id PK│
│ article_id  │
│ user_id     │
│ content     │
│ ...         │
└─────────────┘
```

### Database Relationships

- **users** → **articles** (1:many, author)
- **categories** → **articles** (1:many)
- **articles** ↔ **tags** (many:many via article_tags)
- **articles** → **comments** (1:many)
- **users** → **comments** (1:many)
- **articles** ↔ **media** (many:many via article_media)
- **users** → **bookmarks** (1:many)
- **users** → **notifications** (1:many)

## UI Components Documentation

### Header Component
**Location:** `src/components/Header/index.jsx`
**Purpose:** Main navigation and site branding
**Features:**
- Breaking news ticker with animated marquee
- Logo and site title
- Search bar (desktop only)
- Notification bell
- Dark mode toggle with sun/moon icons
- Login button with user icon
- Category navigation menu
- Responsive design (mobile hamburger menu implied)

**Props:**
- `darkMode`: boolean - Current theme state
- `setDarkMode`: function - Theme toggle handler

**Animations:**
- Marquee animation for breaking news (20s infinite loop)
- Pulse effect on breaking news banner
- Hover transitions on navigation links

### Footer Component
**Location:** `src/components/Footer/index.jsx`
**Purpose:** Site information and links
**Features:**
- Company information
- Quick links (About, Contact, Careers, Advertise)
- Legal links (Privacy, Terms, Editorial Policy)
- Social media icons (Facebook, Twitter, Instagram, LinkedIn)
- Copyright notice

**Props:**
- `darkMode`: boolean - Theme state for styling

### NewsCard Component
**Location:** `src/components/NewsCard/index.jsx`
**Purpose:** Display individual news articles in lists
**Features:**
- Split layout with gradient background panel
- Play icon for video content
- Category badge
- Title and summary text
- Publication time with calendar icon
- Share and comment buttons
- Hover lift effect

**Props:**
- `news`: object - Article data (title, category, time, summary)
- `darkMode`: boolean - Theme state

**Animations:**
- Hover translate-Y effect
- Button hover color changes

### Sidebar Component
**Location:** `src/components/Sidebar/index.jsx`
**Purpose:** Secondary content and features
**Features:**
- Trending news list with numbered items
- Newsletter subscription form
- Advertisement placeholder
- Responsive grid layout

**Props:**
- `darkMode`: boolean - Theme state

### Home Page
**Location:** `src/pages/Home/index.jsx`
**Purpose:** Main landing page
**Features:**
- Auto-rotating hero slider (4s intervals)
- Latest news grid
- Video reports section
- Sidebar integration
- API data fetching from backend

**State Management:**
- `darkMode`: Theme toggle
- `currentSlide`: Hero slider position
- `newsCards`: Fetched articles from API

**API Integration:**
- Fetches articles from `http://localhost:3001/api/news`
- Formats data for NewsCard components

### Article Page
**Location:** `src/pages/Article/index.jsx`
**Purpose:** Individual article view
**Features:**
- Full article content display
- Author information
- Publication date and read time
- Article image
- Tags display
- Comments section
- Back navigation button

**Props:** None (uses route params for article slug)

## API Endpoints

### Articles
- `GET /api/news` - Fetch all published articles
- `GET /api/news/:slug` - Fetch single article by slug

### Categories
- Sample data pre-loaded (World, Politics, Business, Sports, Technology, Entertainment, Health)

## Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Frontend Setup
```bash
cd /workspaces/News-Portal
npm install
npm run dev
```
Runs on http://localhost:5173

### Backend Setup
```bash
cd backend
npm install
npm run dev
```
Runs on http://localhost:3001

### Database Setup
```bash
cd backend
node initDb.js  # Creates tables and inserts sample data
node insertSample.js  # Adds sample articles
```

## Development

### Adding New Articles
Use the backend scripts or direct database insertion to add content.

### Styling
- Uses Tailwind CSS classes
- Custom animations in `src/styles/main.css`
- Dark mode support throughout

### API Development
- RESTful endpoints in `backend/routes/`
- Controllers in `backend/controllers/`
- Database models using SQLite queries

## Production Deployment

1. Replace SQLite with PostgreSQL
2. Update database connection strings
3. Configure environment variables
4. Set up proper file storage (AWS S3, etc.)
5. Enable HTTPS and security headers
6. Configure reverse proxy (nginx)

## Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## License

MIT License - see LICENSE file for details
