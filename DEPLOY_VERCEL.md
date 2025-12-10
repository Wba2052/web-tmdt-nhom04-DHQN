# Deploy to Vercel - Complete Guide

## 📋 Prerequisites
- GitHub account (repo đã push)
- Vercel account (https://vercel.com)
- PostgreSQL database (Railway/Neon/etc) với connection string

## 🚀 Step-by-Step Deployment

### 1. Chuẩn bị Repository
Đảm bảo tất cả changes đã commit & push:

```powershell
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### 2. Deploy via Vercel Dashboard

#### 2a. Kết nối GitHub
1. Vào https://vercel.com
2. Nhấn "New Project"
3. Chọn "Import Git Repository"
4. Tìm & select repo `tmdt-nhom04-DHQN` của bạn
5. Nhấn "Import"

#### 2b. Cấu hình Project
1. **Framework Preset**: Select "Other" (hoặc Node.js)
2. **Root Directory**: Để trống (mặc định)
3. **Build Command**: `npm install` (Vercel sẽ tự detect)
4. **Output Directory**: Để trống
5. **Environment Variables**: Thêm các biến (xem bước 3)

### 3. Thêm Environment Variables trên Vercel

Trong project settings → Environment Variables, thêm:

| Name | Value |
|------|-------|
| `DATABASE_URL` | `postgresql://postgres:nWCpOTShJPHCCrgTHGmIVgZAUJVjNKzH@yamabiko.proxy.rlwy.net:42136/railway` |
| `NODE_ENV` | `production` |
| `JWT_SECRET` | `38U0NF2GJW0JGROUP20230F9IE1049HDWH983@ERRGGGGSUPERSECRETGGGGGNABSNFENAHJA` |
| `JWT_EXPIRES` | `7d` |
| `JWT_COOKIE_EXPIRES` | `7` |

### 4. Deploy
1. Nhấn "Deploy"
2. Chờ build hoàn tất (~2-3 phút)
3. Kiểm tra logs & Function logs

### 5. Kiểm tra Deployment
- **Logs**: Tìm dòng "Connected to Postgres database"
- **Visit App**: Nhấn nút "Visit" hoặc vào domain được cấp
- **Test Pages**: Thử các trang dùng database

---

## ⚠️ Troubleshooting

### Error: "Internal Server Error" 500
**Nguyên nhân**: Database connection failed hoặc code error

**Cách fix**:
1. Check Vercel **Function Logs** (chi tiết lỗi)
2. Đảm bảo `DATABASE_URL` chính xác
3. Nếu still fails, check PostgreSQL firewall (allow Vercel IPs)
4. Local test: `npm run dev` với `DATABASE_URL` set

### Error: "Cannot find module 'pg'"
**Nguyên nhân**: Dependencies không được cài đặt

**Cách fix**:
1. Đảm bảo `pg` trong `package.json` dependencies
2. Run locally: `npm install`
3. Commit `package-lock.json`
4. Redeploy

### Error: "ENOTFOUND postgres.railway.internal"
**Nguyên nhân**: Vercel không thể kết nối tới Railway internal network

**Cách fix**: Use Railway PUBLIC URL thay vì internal:
```
postgresql://postgres:password@yamabiko.proxy.rlwy.net:42136/railway
```

### App chạy nhưng không load dữ liệu
**Nguyên nhân**: Database chưa import schema + data

**Cách fix**: Import SQL vào Railway DB:
```powershell
$env:PGPASSWORD="nWCpOTShJPHCCrgTHGmIVgZAUJVjNKzH"
psql -h yamabiko.proxy.rlwy.net -p 42136 -U postgres -d railway -f .\src\config\data\ie104_group2.sql
```

---

## 📝 Files Modified for Vercel

- `vercel.json` — Vercel configuration
- `index.js` — Export app + conditional listen
- `.env.example` — Environment variables template

---

## 🔄 CI/CD & Auto-Redeploy
- Mỗi lần push lên `main` branch → Vercel tự động redeploy
- Check deployment history trong Vercel dashboard

## ✅ Success Indicators
- ✓ Build successful (no errors)
- ✓ "Connected to Postgres database" in logs
- ✓ App loads homepage
- ✓ Database queries work (no 500 errors)

---

## 📞 Contact Railway Support (if needed)
- Database connection issues → https://railway.app/support
- Firewall/IP whitelist → Check Railway docs

---

## 💡 Tips
- Use `vercel logs` command for real-time logs (after install Vercel CLI)
- Monitor logs during peak hours to catch errors
- Keep `vercel.json` minimal for best compatibility
