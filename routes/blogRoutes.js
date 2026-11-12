const express = require('express');
const router = express.Router();

// This is a small, static news catalogue. No database is required.
const posts = [
  {
    slug: 'website-launch',
    title: 'PSSL Launches Its New Corporate Website',
    category: 'Company News',
    categoryKey: 'company',
    year: 'November, 2026',
    image: '/images/blog-website.png',
    alt: 'PSSL corporate website displayed on a laptop',
    excerpt: 'PSSL introduces a modern, user-friendly website connecting clients, prospective employees and the wider public with its services and updates.'
  },
  {
    slug: '22nd-anniversary-church-service',
    title: 'PSSL Commemorates 22 Years of Service with Anniversary Church Service',
    category: 'Events & Celebrations',
    categoryKey: 'events',
    year: 'September, 2026',
    image: '/images/blog-church.png',
    alt: 'PSSL 22nd anniversary church service',
    excerpt: 'Under the theme “Called to Serve — Chosen to Protect,” PSSL marked 22 years alongside clients, its Board of Directors, management, employees and families.'
  }
];


function common(extra = {}) {
    return {
        posts,
        title: "Blog | Premium Security Services Limited",
        bodyClass: "blogpage",
        activePage: "blog",
        ...extra
    };
}

router.get('/blog', (req, res) => {
  res.render('pages/blog', common());
});

router.get('/blog/all', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 100) : '';
  const category = ['all', 'company', 'events'].includes(req.query.category) ? req.query.category : 'all';
  const filteredPosts = posts.filter(post => {
    const matchesCategory = category === 'all' || post.categoryKey === category;
    const matchesText = !q || `${post.title} ${post.category} ${post.excerpt}`.toLowerCase().includes(q.toLowerCase());
    return matchesCategory && matchesText;
  });
  res.render('pages/news-all', common({ filteredPosts, q, category }));
});

router.get('/blog/website-launch', (req, res) => {
  res.render('pages/news-website-launch', common({ post: posts[0] }));
});

router.get('/blog/22nd-anniversary-church-service', (req, res) => {
  res.render('pages/news-anniversary', common({ post: posts[1] }));
});

module.exports = router;
