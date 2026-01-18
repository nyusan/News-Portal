import db from '../config/db.js';

// Create tables
const createTables = () => {
  return new Promise((resolve, reject) => {
    const tables = [
      `CREATE TABLE IF NOT EXISTS users (
        user_id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        full_name TEXT,
        profile_picture TEXT,
        role TEXT DEFAULT 'reader',
        bio TEXT,
        is_verified INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_login DATETIME
      )`,
      `CREATE TABLE IF NOT EXISTS categories (
        category_id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        description TEXT,
        icon TEXT,
        color TEXT,
        parent_category_id INTEGER REFERENCES categories(category_id),
        display_order INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE TABLE IF NOT EXISTS tags (
        tag_id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        usage_count INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE TABLE IF NOT EXISTS articles (
        article_id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        subtitle TEXT,
        content TEXT NOT NULL,
        excerpt TEXT,
        featured_image TEXT,
        image_caption TEXT,
        thumbnail TEXT,
        category_id INTEGER REFERENCES categories(category_id),
        author_id INTEGER REFERENCES users(user_id),
        status TEXT DEFAULT 'draft',
        is_breaking INTEGER DEFAULT 0,
        is_featured INTEGER DEFAULT 0,
        is_trending INTEGER DEFAULT 0,
        priority INTEGER DEFAULT 0,
        meta_title TEXT,
        meta_description TEXT,
        keywords TEXT,
        view_count INTEGER DEFAULT 0,
        share_count INTEGER DEFAULT 0,
        comment_count INTEGER DEFAULT 0,
        published_at DATETIME,
        scheduled_at DATETIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        metadata TEXT
      )`,
      `CREATE TABLE IF NOT EXISTS article_tags (
        article_id INTEGER REFERENCES articles(article_id) ON DELETE CASCADE,
        tag_id INTEGER REFERENCES tags(tag_id) ON DELETE CASCADE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (article_id, tag_id)
      )`,
      `CREATE TABLE IF NOT EXISTS comments (
        comment_id INTEGER PRIMARY KEY AUTOINCREMENT,
        article_id INTEGER REFERENCES articles(article_id) ON DELETE CASCADE,
        user_id INTEGER REFERENCES users(user_id),
        parent_comment_id INTEGER REFERENCES comments(comment_id),
        content TEXT NOT NULL,
        is_approved INTEGER DEFAULT 0,
        is_flagged INTEGER DEFAULT 0,
        like_count INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE TABLE IF NOT EXISTS media (
        media_id INTEGER PRIMARY KEY AUTOINCREMENT,
        filename TEXT NOT NULL,
        original_filename TEXT,
        file_path TEXT NOT NULL,
        file_url TEXT NOT NULL,
        file_type TEXT,
        mime_type TEXT,
        file_size INTEGER,
        width INTEGER,
        height INTEGER,
        duration INTEGER,
        alt_text TEXT,
        caption TEXT,
        uploaded_by INTEGER REFERENCES users(user_id),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE TABLE IF NOT EXISTS article_media (
        article_id INTEGER REFERENCES articles(article_id) ON DELETE CASCADE,
        media_id INTEGER REFERENCES media(media_id) ON DELETE CASCADE,
        display_order INTEGER DEFAULT 0,
        is_featured INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (article_id, media_id)
      )`,
      `CREATE TABLE IF NOT EXISTS newsletters (
        subscription_id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        full_name TEXT,
        is_active INTEGER DEFAULT 1,
        frequency TEXT DEFAULT 'daily',
        verification_token TEXT,
        is_verified INTEGER DEFAULT 0,
        subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        unsubscribed_at DATETIME
      )`,
      `CREATE TABLE IF NOT EXISTS bookmarks (
        bookmark_id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
        article_id INTEGER REFERENCES articles(article_id) ON DELETE CASCADE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_id, article_id)
      )`,
      `CREATE TABLE IF NOT EXISTS notifications (
        notification_id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
        type TEXT NOT NULL,
        title TEXT NOT NULL,
        message TEXT,
        link TEXT,
        is_read INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE TABLE IF NOT EXISTS breaking_news (
        breaking_id INTEGER PRIMARY KEY AUTOINCREMENT,
        headline TEXT NOT NULL,
        link TEXT,
        priority INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1,
        expires_at DATETIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE TABLE IF NOT EXISTS analytics (
        analytics_id INTEGER PRIMARY KEY AUTOINCREMENT,
        article_id INTEGER REFERENCES articles(article_id) ON DELETE CASCADE,
        user_id INTEGER REFERENCES users(user_id),
        event_type TEXT,
        session_id TEXT,
        ip_address TEXT,
        user_agent TEXT,
        referrer TEXT,
        device_type TEXT,
        location TEXT,
        metadata TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      `CREATE TABLE IF NOT EXISTS ad_placements (
        ad_id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        position TEXT,
        image_url TEXT,
        click_url TEXT,
        alt_text TEXT,
        width INTEGER,
        height INTEGER,
        is_active INTEGER DEFAULT 1,
        start_date DATETIME,
        end_date DATETIME,
        impressions INTEGER DEFAULT 0,
        clicks INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`
    ];

    let completed = 0;
    const total = tables.length;

    tables.forEach((sql, index) => {
      db.run(sql, (err) => {
        if (err) {
          console.error(`Error creating table ${index + 1}:`, err.message);
          reject(err);
        } else {
          console.log(`Table ${index + 1} created successfully.`);
          completed++;
          if (completed === total) {
            resolve();
          }
        }
      });
    });
  });
};

const insertSampleData = () => {
  const sampleCategories = [
    { name: 'World', slug: 'world', description: 'International news and global events', color: '#dc2626' },
    { name: 'Politics', slug: 'politics', description: 'Political news and analysis', color: '#2563eb' },
    { name: 'Business', slug: 'business', description: 'Business and economy news', color: '#059669' },
    { name: 'Sports', slug: 'sports', description: 'Sports news and updates', color: '#ea580c' },
    { name: 'Technology', slug: 'technology', description: 'Tech news and innovation', color: '#7c3aed' },
    { name: 'Entertainment', slug: 'entertainment', description: 'Entertainment and lifestyle', color: '#db2777' },
    { name: 'Health', slug: 'health', description: 'Health and wellness news', color: '#0891b2' }
  ];

  const insertCategory = db.prepare('INSERT OR IGNORE INTO categories (name, slug, description, color) VALUES (?, ?, ?, ?)');

  sampleCategories.forEach(cat => {
    insertCategory.run(cat.name, cat.slug, cat.description, cat.color);
  });

  insertCategory.finalize();

  console.log('Sample categories inserted.');
};

createTables().then(() => {
  insertSampleData();
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database setup complete.');
    }
  });
}).catch((err) => {
  console.error('Error setting up database:', err);
  db.close();
});