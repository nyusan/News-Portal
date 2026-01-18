import db from '../config/db.js';

const insertSampleArticles = () => {
import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const db = new sqlite3.Database(join(__dirname, '../news_portal.db'), (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

const insertSampleArticles = () => {
  const articles = [
    {
      title: 'Breaking: Major Economic Summit Concludes',
      slug: 'breaking-major-economic-summit-concludes',
      subtitle: 'World leaders reach historic agreements',
      content: 'In a groundbreaking development, world leaders gathered at the annual Global Economic Summit have reached unprecedented agreements on international trade and climate policies. The summit, held in Geneva, Switzerland, brought together representatives from over 50 countries to address pressing global challenges. The key outcomes include a new framework for sustainable trade practices, commitment to reduce carbon emissions by 40% by 2030, and establishment of a global fund for developing nations.',
      excerpt: 'World leaders reach historic agreements on trade and climate.',
      category_id: 3, // Business
      author_id: null,
      status: 'published',
      is_breaking: 1,
      published_at: '2026-01-13 10:00:00'
    },
    {
      title: 'Tech Giants Announce Revolutionary AI Partnership',
      slug: 'tech-giants-announce-revolutionary-ai-partnership',
      subtitle: 'New collaboration promises to advance AI research',
      content: 'Leading technology companies have announced a groundbreaking partnership to accelerate artificial intelligence development. The alliance brings together major players in the tech industry to share resources and research findings. This collaboration is expected to fast-track innovations in machine learning, natural language processing, and autonomous systems.',
      excerpt: 'Tech companies form alliance for AI advancement.',
      category_id: 5, // Technology
      status: 'published',
      published_at: '2026-01-13 09:00:00'
    },
    {
      title: 'Climate Agreement Reaches Historic Milestone',
      slug: 'climate-agreement-reaches-historic-milestone',
      subtitle: 'Nations commit to ambitious emission reduction targets',
      content: 'Countries around the world have signed a comprehensive climate agreement aimed at reducing global emissions by 50% by 2030. The accord represents the most ambitious climate action plan in history, with participating nations pledging significant investments in renewable energy and sustainable technologies.',
      excerpt: 'Global climate accord signed with ambitious targets.',
      category_id: 1, // World
      status: 'published',
      published_at: '2026-01-13 08:00:00'
    },
    {
      title: 'Championship Finals Draw Record Viewership',
      slug: 'championship-finals-record-viewership',
      subtitle: 'Sports event breaks all previous ratings records',
      content: 'The annual championship finals have shattered viewership records, with over 2 billion people tuning in worldwide. The high-stakes competition featured spectacular performances and unexpected upsets, keeping audiences engaged throughout the event. Sports analysts attribute the record numbers to the exceptional quality of play and global marketing campaigns.',
      excerpt: 'Championship finals achieve unprecedented viewership.',
      category_id: 4, // Sports
      status: 'published',
      published_at: '2026-01-12 20:00:00'
    },
    {
      title: 'Innovation in Renewable Energy Sector',
      slug: 'renewable-energy-innovation-breakthrough',
      subtitle: 'New solar technology promises 50% efficiency increase',
      content: 'Scientists have developed a revolutionary solar panel technology that achieves 50% higher efficiency than current commercial products. The breakthrough uses advanced nanomaterials and quantum dot technology to capture a broader spectrum of sunlight. Industry experts predict this innovation could significantly reduce the cost of solar energy and accelerate the global transition to renewable power sources.',
      excerpt: 'Revolutionary solar technology achieves record efficiency.',
      category_id: 5, // Technology
      status: 'published',
      published_at: '2026-01-12 15:00:00'
    },
    {
      title: 'Cultural Festival Celebrates Diversity',
      slug: 'cultural-festival-diversity-celebration',
      subtitle: 'International event showcases global traditions',
      content: 'The annual International Cultural Festival has opened with spectacular displays of music, dance, and cuisine from around the world. The event brings together artists and performers from over 80 countries, celebrating the rich diversity of human culture. Attendees can experience traditional performances, sample authentic cuisine, and participate in cultural workshops throughout the week-long celebration.',
      excerpt: 'Global cultural festival highlights world diversity.',
      category_id: 6, // Entertainment
      status: 'published',
      published_at: '2026-01-12 12:00:00'
    },
    {
      title: 'Healthcare Breakthrough in Cancer Treatment',
      slug: 'healthcare-cancer-treatment-breakthrough',
      subtitle: 'New immunotherapy shows promising results',
      content: 'Medical researchers have announced promising results from a new immunotherapy treatment for advanced cancer patients. The clinical trials show a 70% success rate in reducing tumor growth, with minimal side effects compared to traditional chemotherapy. The treatment uses genetically modified immune cells to target and destroy cancer cells specifically.',
      excerpt: 'New cancer immunotherapy shows remarkable success.',
      category_id: 7, // Health
      status: 'published',
      published_at: '2026-01-12 10:00:00'
    },
    {
      title: 'Election Results Spark Political Reforms',
      slug: 'election-results-political-reforms',
      subtitle: 'Historic election leads to major policy changes',
      content: 'The recent national elections have resulted in significant political shifts, with progressive candidates winning key positions across multiple districts. Voters expressed strong support for policies addressing climate change, economic inequality, and social justice. Political analysts predict these results will lead to comprehensive reforms in education, healthcare, and environmental protection.',
      excerpt: 'Election outcomes drive major political reforms.',
      category_id: 2, // Politics
      status: 'published',
      published_at: '2026-01-11 18:00:00'
    },
    {
      title: 'Space Mission Discovers Earth-like Planet',
      slug: 'space-mission-earth-like-planet-discovery',
      subtitle: 'NASA mission finds potentially habitable exoplanet',
      content: 'NASA scientists have announced the discovery of an Earth-like planet in the habitable zone of a nearby star system. The exoplanet, designated Kepler-452b-like, shows signs of liquid water and a temperate climate. This finding significantly increases the chances of finding extraterrestrial life and provides new targets for future space exploration missions.',
      excerpt: 'NASA discovers potentially habitable exoplanet.',
      category_id: 5, // Technology
      status: 'published',
      published_at: '2026-01-11 14:00:00'
    },
    {
      title: 'Global Markets React to New Policy Changes',
      slug: 'global-markets-policy-changes-reaction',
      subtitle: 'Stock markets respond to international trade reforms',
      content: 'Global financial markets have shown mixed reactions to the recent international trade policy reforms announced at the economic summit. While some sectors experienced significant gains, others faced volatility due to uncertainty about implementation timelines. Economic analysts predict the reforms will ultimately benefit long-term growth despite short-term market fluctuations.',
      excerpt: 'Markets respond to international trade policy changes.',
      category_id: 3, // Business
      status: 'published',
      published_at: '2026-01-11 11:00:00'
    },
    {
      title: 'Wildlife Conservation Efforts Show Success',
      slug: 'wildlife-conservation-success-stories',
      subtitle: 'Endangered species populations rebound',
      content: 'Conservation efforts have led to remarkable recoveries in several endangered species populations. Recent surveys show significant increases in numbers for previously threatened animals, including tigers, elephants, and marine mammals. Environmental organizations credit international cooperation and advanced protection technologies for these positive outcomes.',
      excerpt: 'Endangered species show population recovery.',
      category_id: 1, // World
      status: 'published',
      published_at: '2026-01-10 16:00:00'
    },
    {
      title: 'Education Technology Revolutionizes Learning',
      slug: 'education-technology-learning-revolution',
      subtitle: 'AI-powered platforms transform education worldwide',
      content: 'Artificial intelligence and machine learning technologies are revolutionizing education systems globally. New adaptive learning platforms personalize education for individual students, improving learning outcomes by up to 40%. Educational institutions worldwide are adopting these technologies to provide more effective and accessible education.',
      excerpt: 'AI transforms global education systems.',
      category_id: 5, // Technology
      status: 'published',
      published_at: '2026-01-10 13:00:00'
    },
    {
      title: 'Olympic Games Set New Sustainability Standards',
      slug: 'olympic-games-sustainability-standards',
      subtitle: 'Green Olympics demonstrate environmental commitment',
      content: 'The upcoming Olympic Games have set unprecedented environmental standards, becoming the most sustainable sporting event in history. The organizers have implemented comprehensive green initiatives, including zero-waste venues, renewable energy systems, and carbon-neutral transportation. This approach serves as a model for future large-scale sporting events.',
      excerpt: 'Olympics establish new environmental standards.',
      category_id: 4, // Sports
      status: 'published',
      published_at: '2026-01-10 10:00:00'
    },
    {
      title: 'Mental Health Awareness Campaign Gains Momentum',
      slug: 'mental-health-awareness-campaign-momentum',
      subtitle: 'Global initiative reduces stigma and improves access',
      content: 'A worldwide mental health awareness campaign has successfully reduced stigma and improved access to mental health services. The initiative, supported by governments and organizations across 150 countries, has led to increased funding for mental health programs and better integration of mental health care into primary healthcare systems.',
      excerpt: 'Global mental health campaign reduces stigma.',
      category_id: 7, // Health
      status: 'published',
      published_at: '2026-01-09 15:00:00'
    },
    {
      title: 'Quantum Computing Achieves Major Breakthrough',
      slug: 'quantum-computing-major-breakthrough',
      subtitle: 'Scientists demonstrate error-corrected quantum computer',
      content: 'Researchers have successfully demonstrated the first error-corrected quantum computer capable of performing complex calculations. This breakthrough overcomes one of the major obstacles in quantum computing development. The achievement brings practical quantum computing applications closer to reality, with potential impacts on cryptography, drug discovery, and materials science.',
      excerpt: 'Error-corrected quantum computer demonstrated.',
      category_id: 5, // Technology
      status: 'published',
      published_at: '2026-01-09 12:00:00'
    }
  ];

  const insertArticle = db.prepare(`
    INSERT OR IGNORE INTO articles
    (title, slug, subtitle, content, excerpt, category_id, author_id, status, is_breaking, published_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  articles.forEach(article => {
    insertArticle.run(
      article.title,
      article.slug,
      article.subtitle,
      article.content,
      article.excerpt,
      article.category_id,
      article.author_id,
      article.status,
      article.is_breaking,
      article.published_at
    );
  });

  insertArticle.finalize();

  console.log('Sample articles inserted.');

  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Sample data insertion complete.');
    }
  });
};

insertSampleArticles();

  const insertArticle = db.prepare(`
    INSERT OR IGNORE INTO articles 
    (title, slug, subtitle, content, excerpt, category_id, author_id, status, is_breaking, published_at) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  articles.forEach(article => {
    insertArticle.run(
      article.title,
      article.slug,
      article.subtitle,
      article.content,
      article.excerpt,
      article.category_id,
      article.author_id,
      article.status,
      article.is_breaking,
      article.published_at
    );
  });

  insertArticle.finalize();

  console.log('Sample articles inserted.');

  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Sample data insertion complete.');
    }
  });
};

insertSampleArticles();