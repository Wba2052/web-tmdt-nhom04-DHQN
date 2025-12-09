# Hướng dẫn Deploy lên Render.com

## Các bước chuẩn bị

### 1. Chuẩn bị Database
- Tạo một MySQL database trên Render.com hoặc sử dụng dịch vụ MySQL bên ngoài
- Lấy thông tin kết nối: `host`, `user`, `password`, `database`

### 2. Cập nhật Environment Variables
Thêm các biến môi trường sau trong dashboard Render.com:

```
DATABASE_HOST = your-mysql-host
DATABASE_USER = your-username
DATABASE_PASSWORD = your-password
DATABASE = ie104_group2
JWT_SECRET = 38U0NF2GJW0JGROUP20230F9IE1049HDWH983@ERRGGGGSUPERSECRETGGGGGNABSNFENAHJA
JWT_EXPIRES = 7d
JWT_COOKIE_EXPIRES = 7
NODE_ENV = production
```

### 3. Deploy Steps

#### Bước 1: Push code lên GitHub
```bash
git add .
git commit -m "Prepare for Render.com deployment"
git push origin main
```

#### Bước 2: Tạo Web Service trên Render.com
1. Truy cập https://dashboard.render.com
2. Nhấn "New +" → "Web Service"
3. Kết nối GitHub repository
4. Cấu hình:
   - **Name**: ie104-group2
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node ./index.js`
   - **Plan**: Free (hoặc cao hơn)
   - **Region**: Singapore (hoặc gần bạn)

#### Bước 3: Thêm Environment Variables
1. Trong Web Service settings
2. Đi tới "Environment"
3. Thêm tất cả biến từ bước 2

#### Bước 4: Deploy
- Nhấn "Create Web Service"
- Render sẽ tự động build và deploy
- Theo dõi logs để kiểm tra lỗi

## Troubleshooting

### Lỗi kết nối Database
- Kiểm tra DATABASE_HOST, DATABASE_USER, DATABASE_PASSWORD
- Đảm bảo IP Render được thêm vào MySQL firewall rules

### Port Issues
- Render sẽ tự động assign PORT, code đã được sửa để nhận từ `process.env.PORT`

### Build Failed
- Kiểm tra lại file `package.json`
- Đảm bảo tất cả dependencies được cài đặt

## Local Development
```bash
npm install
npm run dev  # Sử dụng nodemon cho development
```

## Production
```bash
npm start  # Sử dụng node cho production
```
