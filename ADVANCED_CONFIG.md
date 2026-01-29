# Advanced Features & Configuration Guide

## Environment Variables

### Required
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=toko_online
DB_USER=root
DB_PASS=your_password
JWT_SECRET=your-secret-key-minimum-32-characters
```

### Optional
```env
NODE_ENV=development  # or production
LOG_LEVEL=debug       # debug, info, warn, error
```

## Database Configuration

### MySQL Connection Details
- Host: localhost (atau IP server MySQL)
- Port: 3306 (default MySQL port)
- Database: toko_online
- User: root (atau user lain dengan privileges)

### Create Database & User (Recommended)
```sql
-- Create database
CREATE DATABASE toko_online;

-- Create user dengan password
CREATE USER 'ecommerce'@'localhost' IDENTIFIED BY 'secure_password_123';

-- Grant privileges
GRANT ALL PRIVILEGES ON toko_online.* TO 'ecommerce'@'localhost';
FLUSH PRIVILEGES;
```

Update .env:
```env
DB_USER=ecommerce
DB_PASS=secure_password_123
```

## JWT Configuration

### Secret Key Best Practices
```bash
# Generate secure secret key (Node.js)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Update .env:
```env
JWT_SECRET=your_generated_hex_string
```

### Token Configuration (if you want to modify)
In `src/controllers/authController.js`, line 25:
```javascript
const token = jwt.sign(
  { id: user.id, email: user.email },
  process.env.JWT_SECRET || 'your-secret-key',
  { expiresIn: '24h' }  // Change this for different expiration
);
```

Options:
- '24h' - 24 hours
- '7d' - 7 days
- '30d' - 30 days

## File Upload Configuration

### File Size Limit
In `src/middleware/upload.js`, line 23:
```javascript
limits: {
  fileSize: 5 * 1024 * 1024, // 5MB
}
```

Change to different size:
```javascript
fileSize: 10 * 1024 * 1024, // 10MB
fileSize: 20 * 1024 * 1024, // 20MB
```

### Allowed File Types
In `src/middleware/upload.js`, line 15:
```javascript
const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
```

Add more types:
```javascript
const allowedMimes = [
  'image/jpeg',
  'image/png', 
  'image/gif',
  'image/webp',
  'image/svg+xml'
];
```

### Upload Directory
Default: `src/uploads/`

Change in `src/middleware/upload.js`:
```javascript
const uploadsDir = path.join(__dirname, '../uploads'); // Change path here
```

## Admin User Management

### Create Admin via Script
```bash
npm run setup
```

Default credentials:
- Email: admin@ecommerce.com
- Password: admin123456
- **ALWAYS change in production!**

### Create Admin Manually
```bash
node -e "
const sequelize = require('./src/config/database');
const { User } = require('./src/models');

(async () => {
  await sequelize.authenticate();
  await sequelize.sync();
  
  const admin = await User.create({
    name: 'Administrator',
    email: 'admin@example.com',
    phone: '081234567890',
    password: 'your-secure-password',
    isAdmin: true
  });
  
  console.log('Admin created:', admin.email);
  await sequelize.close();
})();
"
```

## Database Backup & Restore

### Backup Database
```bash
mysqldump -u root -p toko_online > backup_toko_online.sql
```

### Restore Database
```bash
mysql -u root -p toko_online < backup_toko_online.sql
```

## API Rate Limiting (Optional)

Add express-rate-limit:
```bash
npm install express-rate-limit
```

In `src/app.js`:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

## CORS Configuration

Current CORS allows all origins. For production, restrict:

In `src/app.js`:
```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://yourdomain.com',
    'https://app.yourdomain.com'
  ],
  credentials: true
}));
```

## Logging (Optional)

Add Morgan logger:
```bash
npm install morgan
```

In `src/app.js`:
```javascript
const morgan = require('morgan');

app.use(morgan('combined')); // or 'short', 'dev', 'tiny'
```

## Error Handling Enhancement

In `src/app.js`, improve error handler:
```javascript
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  if (process.env.NODE_ENV === 'development') {
    console.error('Error:', err);
  }
  
  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});
```

## Input Validation (Optional)

Add Joi for validation:
```bash
npm install joi
```

Example validator:
```javascript
// src/validators/productValidator.js
const Joi = require('joi');

const productSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
  price: Joi.number().positive().required(),
  stock: Joi.number().integer().min(0),
  categoryId: Joi.number().integer()
});

module.exports = {
  validateProduct: (data) => productSchema.validate(data)
};
```

Usage in controller:
```javascript
const { validateProduct } = require('../validators/productValidator');

const { error, value } = validateProduct(req.body);
if (error) {
  return res.status(400).json({ error: error.details[0].message });
}
```

## Database Query Optimization

### Add Indexes (in production)
```sql
-- User indexes
ALTER TABLE Users ADD INDEX idx_email (email);
ALTER TABLE Users ADD INDEX idx_phone (phone);

-- Product indexes
ALTER TABLE Products ADD INDEX idx_categoryId (categoryId);
ALTER TABLE Products ADD INDEX idx_storeId (storeId);

-- Review indexes
ALTER TABLE Reviews ADD INDEX idx_productId (productId);
ALTER TABLE Reviews ADD INDEX idx_userId (userId);

-- Order indexes
ALTER TABLE Orders ADD INDEX idx_userId (userId);
ALTER TABLE Orders ADD INDEX idx_status (status);

-- OrderItem indexes
ALTER TABLE OrderItems ADD INDEX idx_orderId (orderId);
ALTER TABLE OrderItems ADD INDEX idx_productId (productId);
```

## Performance Monitoring

### Add APM (Application Performance Monitoring)

Install New Relic or DataDog:
```bash
npm install newrelic
```

In `src/server.js`, add at the very top:
```javascript
require('newrelic'); // Requires newrelic.js config file
```

## Production Deployment Checklist

- [ ] Change JWT_SECRET to secure value
- [ ] Change admin password
- [ ] Set NODE_ENV=production
- [ ] Enable database indexes
- [ ] Setup database backups
- [ ] Configure CORS properly
- [ ] Use environment variables from CI/CD
- [ ] Enable HTTPS
- [ ] Setup SSL certificates
- [ ] Configure firewall rules
- [ ] Setup logging & monitoring
- [ ] Test all endpoints
- [ ] Load testing
- [ ] Security audit
- [ ] Implement rate limiting
- [ ] Setup error tracking (Sentry, etc)

## Common Customizations

### Change Pagination Limit
Default limit: 10 per page
To change, update in each controller `list` function default value.

### Change Password Hash Rounds
In `src/models/user.js`:
```javascript
User.addHook('beforeCreate', async (user) => {
  user.password = await bcrypt.hash(user.password, 10); // 10 rounds
});
```

Change rounds (higher = slower but more secure):
```javascript
user.password = await bcrypt.hash(user.password, 12); // 12 rounds
```

### Custom Product Fields
Add new fields to Product model in `src/models/product.js`:
```javascript
sku: {
  type: DataTypes.STRING,
  unique: true,
},
weight: {
  type: DataTypes.DECIMAL(8, 2),
},
```

Remember to update controllers and migration if using migrations.

## Troubleshooting

### Server won't start
- Check port not in use
- Verify database connection
- Check .env file syntax

### Upload not working
- Ensure src/uploads folder exists
- Check file permissions
- Verify multer configuration
- Check Content-Type header

### Database sync errors
- Drop and recreate database
- Check model definitions
- Verify foreign key constraints

### Authentication issues
- Verify JWT_SECRET in .env
- Check token format in Authorization header
- Ensure token not expired

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [Sequelize Documentation](https://sequelize.org/)
- [JWT Documentation](https://jwt.io/)
- [Multer Documentation](https://github.com/expressjs/multer)
- [Bcrypt Documentation](https://github.com/kelektiv/node.bcrypt.js)

---

For more information, see:
- API_DOCUMENTATION.md
- QUICK_START.md
- PROJECT_SUMMARY.md
