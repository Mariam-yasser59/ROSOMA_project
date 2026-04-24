USE rosoma_db;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE cart_items;
TRUNCATE TABLE cart;
TRUNCATE TABLE contact_messages;
TRUNCATE TABLE products;
TRUNCATE TABLE users;
TRUNCATE TABLE admins;
TRUNCATE TABLE scoreboard;
TRUNCATE TABLE internal_documents;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO admins (name, email, password_hash)
VALUES ('ROSOMA Admin', 'admin@rosoma.com', 'admin123');

INSERT INTO users (name, email, password_hash) VALUES
('Maya Demo', 'maya.demo@rosoma.local', 'demo123'),
('Lina Student', 'lina.student@rosoma.local', 'demo123'),
('Nour Tester', 'nour.tester@rosoma.local', 'demo123'),
('Sara Local', 'sara.local@rosoma.local', 'demo123'),
('Hana Shopper', 'hana.shopper@rosoma.local', 'demo123');

INSERT INTO products (name, price, image_url, category, description) VALUES
('Sage Everyday Sneakers', 59.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', 'shoes', 'Soft sneakers with a calm sage accent for daily comfort.'),
('Cream Ballet Flats', 44.50, 'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=80', 'shoes', 'Simple cream flats with a light and elegant shape.'),
('Soft Brown Loafers', 68.00, 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=80', 'shoes', 'Classic loafers in warm brown for polished casual outfits.'),
('Beige Weekend Sandals', 39.99, 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80', 'shoes', 'Easy beige sandals made for relaxed sunny days.'),
('Sage Mini Tote', 52.00, 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80', 'bags', 'A cute mini tote with enough room for daily essentials.'),
('Cream Shoulder Bag', 63.50, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80', 'bags', 'A clean shoulder bag with soft cream styling.'),
('Soft Brown Crossbody', 48.00, 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80', 'bags', 'Hands-free crossbody bag in a warm soft brown tone.'),
('Beige Quilted Bag', 72.00, 'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?auto=format&fit=crop&w=900&q=80', 'bags', 'Quilted beige bag with a modern, sweet finish.'),
('Garden Market Tote', 41.25, 'https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=900&q=80', 'bags', 'Light market tote for shopping trips and simple days.');

INSERT INTO scoreboard (attack_name, goal, hint, status, points) VALUES
('Brute Force', 'Test repeated demo login attempts.', 'No rate limiting or account lockout is configured.', 'Open', 10),
('SQL Injection', 'Compare vulnerable search with secure search.', 'Use /search and /secure-search.', 'Open', 20),
('Reflected XSS', 'Observe unsafe reflected input on the search page.', 'The search query appears back on /search.', 'Open', 15),
('DOM XSS', 'Observe unsafe client-side DOM insertion.', 'Use /scoreboard?name=.', 'Open', 15),
('IDOR', 'View another fake user profile by changing an id.', 'Use /profile?id=1 and change the number.', 'Open', 15),
('Hidden Admin', 'Discover an unlinked fake admin page.', 'Review /robots.txt or HTML comments.', 'Open', 10),
('Confidential Document', 'Find a fake internal report.', 'Review /robots.txt.', 'Open', 15);

INSERT INTO internal_documents (slug, title, content) VALUES
('confidential-report', 'ROSOMA Confidential Report',
'FAKE DEMO DOCUMENT - LOCAL LAB ONLY

Project: ROSOMA Software Security Demo
Classification: Fake internal training data

This document contains no real business or personal information.
It exists only to demonstrate confidential document discovery during a localhost security scan.

Demo finding:
- Hidden report route discovered through robots.txt
- Intended route: /internal/confidential-report
- Recommended real mitigation: never publish sensitive routes or files, enforce authorization, and remove sensitive files from public web roots.');
