# Hướng dẫn Thêm Environment Variables vào Render Dashboard

## 📋 Danh sách biến cần thêm và cách lấy

### 1. **NODE_ENV**
- **Giá trị**: `production`
- **Từ đâu**: Tự định nghĩa
- **Mục đích**: Báo cho ứng dụng chạy ở chế độ sản phẩm
- **Cách thêm**: Nhập đúng giá trị `production`

```
NODE_ENV = production
```

---

### 2. **DATABASE_HOST**
- **Từ đâu**: Từ MySQL server của bạn
- **Cách lấy**:
  - **Nếu dùng MySQL từ Render**:
    1. Vào https://dashboard.render.com
    2. Tạo "MySQL" database mới
    3. Sao chép "Internal Database URL" hoặc "Hostname"
    - Ví dụ: `mysql-abc123.c.db.onrender.com`
  
  - **Nếu dùng MySQL ngoài** (VD: AWS RDS, DigitalOcean):
    - Lấy hostname từ dashboard của dịch vụ đó
    - Ví dụ: `db.example.com`

```
DATABASE_HOST = mysql-abc123.c.db.onrender.com
```

---

### 3. **DATABASE_USER**
- **Từ đâu**: Tên user của MySQL
- **Cách lấy**:
  - **MySQL Render**: Tìm trong thông tin database (mặc định: `root` hoặc custom user)
  - **MySQL ngoài**: User mà bạn đã tạo trong MySQL
  
- **Cách tạo nếu chưa có**:
  ```sql
  CREATE USER 'your_username'@'%' IDENTIFIED BY 'your_password';
  GRANT ALL PRIVILEGES ON ie104_group2.* TO 'your_username'@'%';
  FLUSH PRIVILEGES;
  ```

```
DATABASE_USER = your_username
```

---

### 4. **DATABASE_PASSWORD**
- **Từ đâu**: Password của user MySQL
- **Cách lấy**:
  - **MySQL Render**: Được cung cấp khi tạo database
  - **MySQL ngoài**: Password bạn đã đặt khi tạo user
  
- **Lưu ý**: 
  - Không để trống
  - Không chia sẻ password này công khai
  - Nếu quên, reset password:
  ```sql
  ALTER USER 'your_username'@'%' IDENTIFIED BY 'new_password';
  ```

```
DATABASE_PASSWORD = your_secure_password_here
```

---

### 5. **DATABASE**
- **Giá trị**: `ie104_group2`
- **Từ đâu**: Tự định nghĩa (database name)
- **Lưu ý**: Phải khớp với tên database bạn đã tạo
- **Cách kiểm tra**:
  ```sql
  SHOW DATABASES;
  -- Tìm ie104_group2 trong list
  ```

```
DATABASE = ie104_group2
```

---

### 6. **JWT_SECRET**
- **Giá trị hiện tại**: 
  ```
  38U0NF2GJW0JGROUP20230F9IE1049HDWH983@ERRGGGGSUPERSECRETGGGGGNABSNFENAHJA
  ```
- **Từ đâu**: Là secret key để mã hóa JWT token
- **Có thể thay đổi**: CÓ (khuyến khích tạo cái mới)
- **Cách tạo secret key mới** (tùy chọn):
  ```bash
  # Chạy trong terminal
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
- **Lưu ý**: 
  - Lưu giữ an toàn, không công khai
  - Thay đổi sẽ làm tất cả JWT token cũ vô hiệu

```
JWT_SECRET = 38U0NF2GJW0JGROUP20230F9IE1049HDWH983@ERRGGGGSUPERSECRETGGGGGNABSNFENAHJA
```

---

### 7. **JWT_EXPIRES**
- **Giá trị**: `7d`
- **Từ đâu**: Tự định nghĩa thời gian hết hạn JWT
- **Ý nghĩa**: 
  - `7d` = 7 ngày
  - `24h` = 24 giờ
  - `30d` = 30 ngày
- **Cách thay đổi**: Sửa theo nhu cầu

```
JWT_EXPIRES = 7d
```

---

### 8. **JWT_COOKIE_EXPIRES**
- **Giá trị**: `7`
- **Từ đâu**: Tự định nghĩa thời gian hết hạn cookie (tính bằng ngày)
- **Ý nghĩa**: `7` = 7 ngày
- **Lưu ý**: Nên bằng hoặc hơn JWT_EXPIRES

```
JWT_COOKIE_EXPIRES = 7
```

---

## 🔧 Cách Thêm vào Render Dashboard

### Bước 1: Vào Web Service
1. Truy cập https://dashboard.render.com
2. Chọn Web Service của bạn (ie104-group2)

### Bước 2: Vào Environment
1. Nhấn vào tab **"Environment"** hoặc **"Variables"**
2. Hoặc tìm mục **"Environment Variables"**

### Bước 3: Thêm từng biến
Cách 1: Thêm từng cái một
- Nhấn **"Add Environment Variable"**
- Điền **Key**: `DATABASE_HOST`
- Điền **Value**: `your_mysql_host`
- Nhấn **Save** hoặc **Add**

Cách 2: Thêm toàn bộ (nếu Render hỗ trợ)
```
NODE_ENV=production
DATABASE_HOST=mysql-abc123.c.db.onrender.com
DATABASE_USER=your_username
DATABASE_PASSWORD=your_secure_password
DATABASE=ie104_group2
JWT_SECRET=38U0NF2GJW0JGROUP20230F9IE1049HDWH983@ERRGGGGSUPERSECRETGGGGGNABSNFENAHJA
JWT_EXPIRES=7d
JWT_COOKIE_EXPIRES=7
```

### Bước 4: Deploy
- Sau khi thêm xong, Render sẽ tự động redeploy
- Hoặc nhấn **"Redeploy"** để force deploy

---

## ⚠️ Lưu ý Quan trọng

### Database Connection
- **Whitelist IP**: Đảm bảo MySQL server cho phép connection từ Render
  - Render IP: Thường là `0.0.0.0/0` hoặc động
  - Kiểm tra trong MySQL firewall/security settings

- **Port**: Mặc định MySQL là 3306, kiểm tra không bị chặn

### Security
- ❌ Không để password trống
- ❌ Không commit `.env` file lên GitHub
- ✅ Lưu password an toàn ở đâu đó
- ✅ Sử dụng strong password

### Testing
Sau khi deploy, test connection:
```bash
# Trong terminal local
mysql -h <DATABASE_HOST> -u <DATABASE_USER> -p<DATABASE_PASSWORD> -D <DATABASE>
```

---

## 📝 Template Hoàn Chỉnh để Copy

```
NODE_ENV=production
DATABASE_HOST=YOUR_MYSQL_HOST_HERE
DATABASE_USER=YOUR_MYSQL_USER_HERE
DATABASE_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DATABASE=ie104_group2
JWT_SECRET=38U0NF2GJW0JGROUP20230F9IE1049HDWH983@ERRGGGGSUPERSECRETGGGGGNABSNFENAHJA
JWT_EXPIRES=7d
JWT_COOKIE_EXPIRES=7
```

**Thay thế**:
- `YOUR_MYSQL_HOST_HERE` → Host thực của MySQL
- `YOUR_MYSQL_USER_HERE` → User name
- `YOUR_MYSQL_PASSWORD_HERE` → Password
