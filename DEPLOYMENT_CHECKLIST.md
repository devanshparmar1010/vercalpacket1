# 🚀 Quick Deployment Checklist

## ✅ **Pre-Deployment Checklist**

- [ ] Code committed to GitHub
- [ ] Environment variables prepared
- [ ] Production database ready (MongoDB Atlas)
- [ ] Production email service ready (SendGrid)
- [ ] Razorpay production keys ready
- [ ] Custom domain ready (optional)

## 🚂 **Backend Deployment (Railway)**

- [ ] Install Railway CLI: `npm install -g @railway/cli`
- [ ] Login: `railway login`
- [ ] Initialize: `cd backend && railway init`
- [ ] Deploy: `railway up`
- [ ] Set environment variables in Railway dashboard
- [ ] Test backend health endpoint
- [ ] Copy backend URL for frontend

## 🌐 **Frontend Deployment (Vercel)**

- [ ] Install Vercel CLI: `npm install -g vercel`
- [ ] Deploy: `vercel`
- [ ] Set `VITE_API_URL` environment variable
- [ ] Update API endpoints in code
- [ ] Test frontend functionality
- [ ] Copy frontend URL

## 📧 **Email Service Setup**

- [ ] Create SendGrid account
- [ ] Verify sender email
- [ ] Get API key
- [ ] Add to Railway environment variables:
  ```
  EMAIL_SERVICE=sendgrid
  SENDGRID_API_KEY=your_key
  EMAIL_FROM=your_email@domain.com
  ```
- [ ] Test email functionality

## 🗄️ **Database Setup**

- [ ] Create MongoDB Atlas cluster
- [ ] Create database user
- [ ] Get connection string
- [ ] Add `MONGODB_URI` to Railway
- [ ] Test database connection

## 🧪 **Testing**

- [ ] Test backend endpoints
- [ ] Test payment flow
- [ ] Test email confirmation
- [ ] Test frontend-backend communication
- [ ] Check all functionality works

## 🔒 **Security**

- [ ] Strong JWT secret set
- [ ] HTTPS enabled (automatic with Railway/Vercel)
- [ ] CORS configured correctly
- [ ] Environment variables secured
- [ ] No sensitive data in code

## 📊 **Monitoring**

- [ ] Railway logs accessible
- [ ] Vercel analytics enabled
- [ ] Email delivery monitoring
- [ ] Error tracking set up
- [ ] Performance monitoring

## 🎯 **Final Steps**

- [ ] Update documentation
- [ ] Share deployment URLs with team
- [ ] Set up backup procedures
- [ ] Plan for scaling
- [ ] Celebrate! 🎉

---

## 🚨 **If Something Goes Wrong**

1. **Check Railway logs** for backend errors
2. **Check Vercel logs** for frontend errors
3. **Verify environment variables** are set correctly
4. **Test email service** independently
5. **Check database connection** in Railway
6. **Review CORS settings** if frontend can't reach backend

## 📞 **Quick Commands**

```bash
# Test email locally
cd backend && npm run test:email

# Deploy backend
railway up

# Deploy frontend
vercel

# Check Railway status
railway status

# View Railway logs
railway logs
```
