# 📊 Analytics API Documentation Index

Selamat datang ke dokumentasi Analytics API untuk E-Commerce Backend Anda!

## 🚀 Mulai Dari Sini

### 1. **Quick Reference** (2 min read)
📄 [ANALYTICS_QUICKREF.md](./ANALYTICS_QUICKREF.md)
- Setup cepat
- Cheat sheet
- Contoh singkat

👉 **Mulai di sini jika Anda ingin langsung bereksperimen**

### 2. **Setup Guide** (10 min read)
📄 [README_ANALYTICS.md](./README_ANALYTICS.md)
- Penjelasan lengkap setup
- Features overview
- Use cases
- Best practices
- Troubleshooting

👉 **Baca ini untuk pemahaman lengkap**

### 3. **API Reference** (5 min read)
📄 [ANALYTICS_API.md](./ANALYTICS_API.md)
- Detail setiap endpoint
- Request/response examples
- Error handling
- Event types

👉 **Referensi saat membuat requests**

### 4. **Testing Examples** (practical)
📄 [ANALYTICS_EXAMPLES.http](./ANALYTICS_EXAMPLES.http)
- HTTP request examples
- cURL examples
- JavaScript fetch examples
- Expected responses

👉 **Copy-paste untuk testing**

### 5. **Implementation Summary**
📄 [ANALYTICS_IMPLEMENTATION.md](./ANALYTICS_IMPLEMENTATION.md)
- Apa yang telah ditambahkan
- Database schema
- File structure
- Development tips

👉 **Referensi teknis lengkap**

### 6. **Implementation Checklist**
📄 [ANALYTICS_CHECKLIST.md](./ANALYTICS_CHECKLIST.md)
- Setup checklist
- Feature checklist
- Testing checklist
- Pre-deployment tasks

👉 **Gunakan saat preparing untuk production**

---

## 📚 By Use Case

### Saya ingin mulai sekarang!
1. Baca [ANALYTICS_QUICKREF.md](./ANALYTICS_QUICKREF.md)
2. Jalankan `npm run setup-analytics`
3. Test dengan [ANALYTICS_EXAMPLES.http](./ANALYTICS_EXAMPLES.http)

### Saya ingin memahami semuanya
1. Baca [README_ANALYTICS.md](./README_ANALYTICS.md) - complete guide
2. Referensi [ANALYTICS_API.md](./ANALYTICS_API.md) untuk details
3. Check [ANALYTICS_IMPLEMENTATION.md](./ANALYTICS_IMPLEMENTATION.md) untuk tech details

### Saya developer, mau implementasi di frontend
1. Baca [ANALYTICS_API.md](./ANALYTICS_API.md) - API spec
2. Lihat [ANALYTICS_EXAMPLES.http](./ANALYTICS_EXAMPLES.http) - request format
3. Check [README_ANALYTICS.md](./README_ANALYTICS.md) frontend section

### Saya admin, mau setup production
1. Baca [ANALYTICS_IMPLEMENTATION.md](./ANALYTICS_IMPLEMENTATION.md)
2. Ikuti [ANALYTICS_CHECKLIST.md](./ANALYTICS_CHECKLIST.md)
3. Deploy dengan confidence

---

## 🎯 Key Information At A Glance

### Setup
```bash
npm run setup-analytics    # Initialize tables
npm run dev               # Start server
```

### Basic Event Tracking
```bash
POST /api/analytics/track
{
  "eventType": "view|add_to_cart|purchase|review|favorite",
  "productId": 1
}
```

### Get Insights
```bash
GET /api/analytics/products/:id        # Product performance
GET /api/analytics/stores/:id          # Store performance
GET /api/analytics                     # All analytics (admin)
```

---

## 📊 What You Get

✅ Real-time event tracking
✅ Product performance metrics
✅ Store analytics & revenue
✅ Visitor tracking
✅ Conversion rate calculation
✅ Admin dashboard support
✅ Data cleanup tools
✅ CSV export ready

---

## 🔗 Quick Links

### Models (3 tables created)
- `Analytics` - Individual events
- `ProductAnalytics` - Daily product metrics
- `StoreAnalytics` - Daily store metrics

### Controller
- `analyticsController.js` - All API logic

### Routes
- `POST /api/analytics/track` - Track events
- `GET /api/analytics/products/:id` - Product analytics
- `GET /api/analytics/stores/:id` - Store analytics
- `GET /api/analytics` - All analytics (admin)
- `DELETE /api/analytics/cleanup` - Delete old data (admin)

### Utils
- `analyticsUtils.js` - Helper functions

---

## 🆘 Need Help?

### Issue: Don't know where to start
→ Read [ANALYTICS_QUICKREF.md](./ANALYTICS_QUICKREF.md)

### Issue: Tables not created
→ Run `npm run setup-analytics`
→ Check [README_ANALYTICS.md](./README_ANALYTICS.md) Troubleshooting section

### Issue: Want to understand API
→ Read [ANALYTICS_API.md](./ANALYTICS_API.md)

### Issue: Need code examples
→ Check [ANALYTICS_EXAMPLES.http](./ANALYTICS_EXAMPLES.http)

### Issue: Preparing for production
→ Follow [ANALYTICS_CHECKLIST.md](./ANALYTICS_CHECKLIST.md)

### Issue: Can't find something
→ Check [ANALYTICS_IMPLEMENTATION.md](./ANALYTICS_IMPLEMENTATION.md) file list

---

## 📅 Reading Time

| Document | Time | Best For |
|----------|------|----------|
| ANALYTICS_QUICKREF.md | 2 min | Quick start |
| README_ANALYTICS.md | 10 min | Complete overview |
| ANALYTICS_API.md | 5 min | API reference |
| ANALYTICS_EXAMPLES.http | variable | Testing |
| ANALYTICS_IMPLEMENTATION.md | 8 min | Technical details |
| ANALYTICS_CHECKLIST.md | 5 min | Deployment prep |

---

## 🎓 Learning Path

### Beginner (Just started)
1. [ANALYTICS_QUICKREF.md](./ANALYTICS_QUICKREF.md) - 2 min
2. Run setup
3. Try tracking an event
4. ✅ You have working analytics!

### Intermediate (Want to use it)
1. [README_ANALYTICS.md](./README_ANALYTICS.md) - 10 min
2. [ANALYTICS_EXAMPLES.http](./ANALYTICS_EXAMPLES.http) - testing
3. Integrate into frontend
4. ✅ You have tracking working!

### Advanced (Building dashboard)
1. [ANALYTICS_API.md](./ANALYTICS_API.md) - endpoints
2. [ANALYTICS_IMPLEMENTATION.md](./ANALYTICS_IMPLEMENTATION.md) - schema
3. Query analytics table
4. Build visualization
5. ✅ You have dashboard ready!

### Expert (Deploying to production)
1. [ANALYTICS_CHECKLIST.md](./ANALYTICS_CHECKLIST.md) - pre-deployment
2. [ANALYTICS_IMPLEMENTATION.md](./ANALYTICS_IMPLEMENTATION.md) - setup details
3. All testing steps
4. Deploy & monitor
5. ✅ You have production analytics!

---

## ✨ Features

### Event Tracking
- View, Click, Purchase, Review, Favorite
- Optional metadata support
- IP address logging
- User agent logging
- Timestamp auto-included

### Analytics
- Per-product metrics
- Per-store metrics  
- Daily aggregation
- Historical data
- Date filtering
- Pagination

### Admin Features
- System-wide analytics
- Data filtering
- Cleanup old data
- Admin-only access control

---

## 🔐 Security

- Optional auth for public events
- Required auth for user-specific data
- Role-based access control
- SQL injection prevention (ORM)
- Input validation

---

## 🚀 Next Steps

1. **Right now**: Read ANALYTICS_QUICKREF.md
2. **In 5 min**: Run setup script
3. **In 15 min**: Test an endpoint
4. **In 1 hour**: Integrate into frontend
5. **In 1 day**: Have working analytics tracking
6. **In 1 week**: Build analytics dashboard

---

## 📝 Version Info

- **Created:** 2026-02-05
- **Status:** ✅ Production Ready
- **Dependencies:** Express, Sequelize (already in project)
- **Database:** MySQL/MySQL 5.7+

---

## 🎯 Success Indicators

You've successfully implemented analytics when:
- ✅ `npm run setup-analytics` creates 3 tables
- ✅ Events are being tracked in Analytics table
- ✅ ProductAnalytics auto-updates
- ✅ Can retrieve product analytics
- ✅ Can retrieve store analytics
- ✅ Frontend can track events

---

## 📞 Questions?

Refer to the specific documentation file for your question type or check the troubleshooting sections in [README_ANALYTICS.md](./README_ANALYTICS.md).

---

**Happy analytics tracking! 📊**

Choose your starting point above and begin your analytics journey!
