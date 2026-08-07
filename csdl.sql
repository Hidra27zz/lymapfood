-- Tạo cơ sở dữ liệu
CREATE DATABASE IF NOT EXISTS ly_map_food;
USE ly_map_food;

-- ==========================================
-- 1. TẠO BẢNG DANH MỤC (CATEGORIES)
-- ==========================================
CREATE TABLE categories (
                            category_id INT AUTO_INCREMENT PRIMARY KEY,
                            name VARCHAR(100) NOT NULL,
                            description VARCHAR(255)
);

-- ==========================================
-- 2. TẠO BẢNG SẢN PHẨM (PRODUCTS)
-- ==========================================
CREATE TABLE products (
                          product_id INT AUTO_INCREMENT PRIMARY KEY,
                          category_id INT NOT NULL,
                          name VARCHAR(255) NOT NULL,
                          original_price INT NOT NULL,
                          sale_price INT DEFAULT NULL,
                          description TEXT,
                          is_active BOOLEAN DEFAULT TRUE,
                          FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE CASCADE
);

-- ==========================================
-- 3. CHÈN DỮ LIỆU DANH MỤC
-- ==========================================
INSERT INTO categories (name, description) VALUES
                                               ('Sữa Đậu Nành & Sữa Bắp Mix', 'Các món sữa hạt đặc trưng và best seller'),
                                               ('Đồ Uống Khác', 'Trà, trà sữa và các loại thức uống giải khát'),
                                               ('Đồ Ăn Healthy', 'Các set cơm gạo lức, rau củ quả tốt cho sức khỏe'),
                                               ('Đồ Ăn Vặt & Đặc Sản', 'Cơm cháy, khoai tây, nem chua và đồ ăn vặt đóng gói'),
                                               ('Xiên Que & Combo Nước', 'Các loại viên chiên và combo tiện lợi');

-- ==========================================
-- 4. CHÈN DỮ LIỆU SẢN PHẨM
-- ==========================================

-- Danh mục 1: Sữa Đậu Nành & Sữa Bắp Mix (category_id = 1)
INSERT INTO products (category_id, name, original_price, sale_price, description) VALUES
                                                                                      (1, 'Sữa Đậu Nành Truyền Thống Nguyên Chất', 16000, 8000, 'Không pha bột, thơm ngon, béo mát tự nhiên từ đậu nành tươi.'),
                                                                                      (1, 'Sữa Bắp Nguyên Chất', 24000, 12000, 'Vị ngọt tự nhiên, thơm ngon.'),
                                                                                      (1, 'Sữa Đậu Nành Kem Muối (Size L)', 24000, NULL, '(Best seller) Truyền thống thêm kem muối mát lành, tự nhiên.'),
                                                                                      (1, 'Sữa Đậu Nành Sương Sáo', 24000, NULL, 'Sương sáo mát lạnh hòa quyện cùng sữa đậu nành thơm ngon.'),
                                                                                      (1, 'Sữa Bắp Thạch Sương Sáo', 29000, NULL, 'Sữa béo ngậy hòa quyện cùng thạch sương sáo mát lạnh, thơm ngon.'),
                                                                                      (1, 'Sữa Bắp Thạch Lá Dứa', 24000, NULL, 'Sữa bắp thơm béo ngậy vị lá dứa.'),
                                                                                      (1, 'Sữa Đậu Nành Matcha', 24000, NULL, 'Sữa đậu nành thơm mát hòa quyện vị matcha tự nhiên.'),
                                                                                      (1, 'Nành Matcha Kem Muối', 29000, NULL, 'Hương vị matcha đậm đà, kem muối mằn mặn, thêm phần thơm ngon độc đáo.'),
                                                                                      (1, 'Sữa Đậu Nành Kem Muối Sương Sáo', 29000, NULL, 'Sữa đậu nành thơm ngon, kết hợp sương sáo mát lạnh.'),
                                                                                      (1, 'Sữa Đậu Nành Bạc Hà Size L', 24000, NULL, 'Sữa đậu nành mát lạnh hòa quyện bạc hà thơm mát.'),
                                                                                      (1, 'Sữa Nành Bò Size L', 24000, NULL, 'Hòa quyện sữa đậu nành và sữa bò thơm ngon, mát lành.'),
                                                                                      (1, 'Sữa Đậu Nành Khoai Môn', 24000, NULL, 'Sữa đậu nành thơm ngon, kết hợp vị khoai môn ngọt mát.'),
                                                                                      (1, 'Sữa Đậu Nành Khoai Môn Sương Sáo', 29000, NULL, 'Sữa đậu nành thơm ngon, khoai môn, sương sáo mát lành.');

-- Danh mục 2: Đồ Uống Khác (category_id = 2)
INSERT INTO products (category_id, name, original_price, sale_price, description) VALUES
                                                                                      (2, 'Hồng Trà Size L + Trân Châu', 20000, NULL, 'Trà Hồng thơm ngon, trân châu giòn, giải nhiệt ngày hè.'),
                                                                                      (2, 'Hồng Trà Tắc Xí Muội Size L + Thạch + Trân Châu', 29000, NULL, 'Hồng trà thơm trà tắc, giải khát mát lạnh. Ly lớn 700ml bao gồm tắc chưng.'),
                                                                                      (2, 'Hồng Trà Dâu Size L + Thạch Nha Đam + Trân Châu', 39000, NULL, 'Hồng Trà Dâu Lớn, thạch nha đam mát lạnh, trân châu giòn.'),
                                                                                      (2, 'Hồng Trà Đào Size L + Thạch Nha Đam + Trân Châu', 35000, NULL, 'Ly size L 700ml. Bao gồm: trà, trân châu trắng, thạch nha đam, đào miếng.'),
                                                                                      (2, 'Hồng Trà Vải Ngũ Vị + Thạch + Trân Châu', 25000, NULL, 'Bao gồm thạch, trân châu trắng, trái vải.'),
                                                                                      (2, 'Trà Chanh Tươi', 19000, NULL, 'Trà chanh tươi mát, hòa quyện chanh tự nhiên, giải khát tuyệt vời.'),
                                                                                      (2, 'Trà Mận Full topping', 39000, NULL, 'Trà mận thơm mát, đầy đủ topping hấp dẫn, thưởng thức vị tươi ngon nhà làm.'),
                                                                                      (2, 'Sâm Dứa Sữa Size L + Trân châu', 29000, NULL, 'Sâm dứa thơm mát, sữa béo, đá lạnh sảng khoái.'),
                                                                                      (2, 'Cacao Latte Size L', 39000, NULL, 'Cacao latte mịn màng, vị đậm đà, thơm béo ngọt ngào, ly 700ml.'),
                                                                                      (2, 'Matcha Latte Ly 700ml', 39000, NULL, 'Sữa matcha thơm ngon, vị béo, mát lạnh, ly to 700ml.'),
                                                                                      (2, 'Khoai Môn Sữa / Latte - Size L', 39000, NULL, 'Ly lớn 700ml kèm trân châu.');

-- Danh mục 3: Đồ Ăn Healthy (category_id = 3)
INSERT INTO products (category_id, name, original_price, sale_price, description) VALUES
                                                                                      (3, 'Cơm Gạo Lức Ức Gà Áp Chảo', 48000, NULL, 'Rau củ quả shop sẽ mix mỗi ngày khác nhau nhé khách.'),
                                                                                      (3, 'Set Trứng Rau Củ Quả Healthy', 33000, NULL, 'Rau củ quả shop mix tùy ngày mỗi ngày mỗi khác nhé khách.'),
                                                                                      (3, 'Cơm Gạo Lức + Trứng + Củ Quả', 33000, NULL, 'Củ quả shop mix theo tùy ngày nhé!'),
                                                                                      (3, 'Cơm Gạo Lức Muối Mè', 16000, NULL, 'Gạo lức đen thơm ngon hòa quyện vị muối mè đậm đà.');

-- Danh mục 4: Đồ Ăn Vặt & Đặc Sản (category_id = 4)
INSERT INTO products (category_id, name, original_price, sale_price, description) VALUES
                                                                                      (4, 'Cơm Cháy Chà Bông Nhà Làm Hộp Lớn', 55000, NULL, 'Hộp lớn (4 miếng), chiên nóng tại chỗ, làm từ sấy cơm đến tự chiên, không chất bảo quản.'),
                                                                                      (4, 'Cơm Cháy siêu chà bông nhà làm hộp nhỏ', 35000, NULL, 'Hộp nhỏ (2 miếng). Cơm cháy giòn rụm, chà bông thơm phức.'),
                                                                                      (4, 'Bắp Xào Tép Hộp Size Vừa', 39000, NULL, 'Bắp xào hộp, giòn ngọt, đậm đà hương vị.'),
                                                                                      (4, 'Bắp Xào Tép Hộp Size Nhỏ', 24000, NULL, 'Bắp xào hộp nhỏ, thơm ngon, hấp dẫn từng miếng.'),
                                                                                      (4, 'Khoai tây lắc phô mai', 35000, NULL, 'Khoai tây giòn rụm, phủ phô mai thơm ngon, màu sắc bắt mắt.'),
                                                                                      (4, 'Khoai tây chiên', 29000, NULL, 'Khoai tây chiên giòn rụm, chấm tương ớt thơm ngon.'),
                                                                                      (4, '1 Hộp Bì Lai Vung', 30000, NULL, 'Bì vị mặn và dai.'),
                                                                                      (4, '1 Hộp Nem Chua Lai Vung', 30000, NULL, 'Nem vị chua chua ngọt ngọt, 1 hộp 10 viên.'),
                                                                                      (4, 'Combo 2 hộp nem bì Lai Vung', 59000, NULL, 'Nem đỏ: chua chua ngọt ngọt. Bì nâu: mặn mặn, dai dai.'),
                                                                                      (4, 'COMBO 5 BỊCH SỮA CHUA LONG THÀNH NGUYÊN CHẤT', 29000, NULL, 'Ăn là ghiền – mịn dẻo – bao ngon - KHÔNG DĂM ĐÁ.'),
                                                                                      (4, 'COMBO 10 BỊCH SỮA CHUA LONG THÀNH NGUYÊN CHẤT', 55000, NULL, 'Bịch sữa chua Long Thành nguyên chất, béo mịn, thơm ngon.');

-- Danh mục 5: Xiên Que & Combo Nước (category_id = 5)
INSERT INTO products (category_id, name, original_price, sale_price, description) VALUES
                                                                                      (5, 'Combo cá viên lộn xộn size L', 119000, NULL, '1 lạp xưởng, 12 cá lớn, 12 bò, 12 tôm, 4 hồ lô, 3 ốc nhồi, 3 phô mai, 3 cốm hồng.'),
                                                                                      (5, 'Combo cá viên lộn xộn size M', 99000, NULL, '12 cá, 12 bò, 12 tôm, 4 hồ lô, 3 ốc nhồi, 3 cốm hồng.'),
                                                                                      (5, 'Combo cá viên lộn xộn size S', 89000, NULL, '12 cá, 12 bò, 12 tôm, 3 ốc nhồi, 3 cốm hồng.'),
                                                                                      (5, 'Combo 4 ly nước + 1 phần cá viên chiên', 135000, NULL, '4 ly nước tự chọn và 1 phần cá viên chiên.'),
                                                                                      (5, 'Combo 2 ly nước tự chọn + cá viên', 89000, NULL, '2 ly nước tự chọn và 1 phần cá viên chiên.'),
                                                                                      (5, 'Tôm viên chiên (4 viên)', 5000, NULL, 'Tôm viên chiên thơm ngon, chấm với tương ớt.'),
                                                                                      (5, 'Bò viên chiên (4 viên)', 5000, NULL, 'Bò viên loại ngon, đậm đà, khi chiên không bị teo.'),
                                                                                      (5, 'Cá viên chiên (4 viên)', 5000, NULL, 'Cá viên chiên thơm ngon, chấm tương ớt.'),
                                                                                      (5, 'Hồ lô viên chiên (4 viên)', 12000, NULL, 'Hồ lô viên chiên giòn, thơm ngon, bên trong sần sật.'),
                                                                                      (5, '1 cây xúc xích Tokyo ngon', 12000, NULL, 'Xúc xích Tokyo thơm ngon, đậm đà hương vị.'),
                                                                                      (5, 'Ốc nhồi hải sản (3 viên)', 10000, NULL, 'Nguyên liệu hải sản tươi ngon, đậm đà hương vị.'),
                                                                                      (5, 'Phô mai viên ngon đặc biệt (3 viên)', 12000, NULL, 'Viên phô mai ngon, nhân phô mai tan chảy, thơm ngon đặc biệt.'),
                                                                                      (5, 'Lạp xưởng chiên (1 cây)', 19000, NULL, 'Lạp xưởng chiên, hương vị đậm đà, nạc nhiều, thơm ngon.'),
                                                                                      (5, 'Cốm hồng hải sản (3 viên)', 10000, NULL, 'Cốm hồng hải sản vỏ giòn, nhân bên trong là sốt mayone béo.');