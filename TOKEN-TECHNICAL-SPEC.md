# MIYA — Teknik Token Taslağı

**Durum:** Taslak / geliştirme öncesi belge  
**Ağ:** BNB Smart Chain  
**Standart:** BEP-20  
**Token adı:** MIYA  
**Sembol:** MIYA  
**Planlanan toplam arz:** 100.000.000.000 MIYA  
**Ondalık basamak:** 18 (standart BEP-20 varsayımı; dağıtım öncesi kesinleştirilecek)  
**Mint:** Dağıtımdan sonra yeni token üretme fonksiyonu bulunmaması hedeflenir.

> Bu belge bir teknik taslaktır. Henüz dağıtılmış bir sözleşme, canlı token veya doğrulanmış sözleşme adresi değildir.

## 1. Planlanan cüzdan yapısı

İki ayrı cüzdan hedeflenmektedir:

- Kurucu cüzdanı: 25.000.000.000 MIYA (%25).
- Genel proje cüzdanı: 75.000.000.000 MIYA (%75).

Genel proje cüzdanı için planlanan kullanım:

| Kullanım | MIYA | Genel arz yüzdesi |
|---|---:|---:|
| Ödül, tanıtım ve kampanyalar | 10.000.000.000 | %10 |
| Erken satış | 15.000.000.000 | %15 |
| Kamuya açık satış / piyasa tahsisi | 50.000.000.000 | %50 |
| **Toplam** | **75.000.000.000** | **%75** |

Bu alt dağılımlar şu anda plan niteliğindedir; blockchain üzerinde uygulanmış değildir.

## 2. Sözleşme davranışı için hedefler

- İlk dağıtımda toplam arz bir kez oluşturulmalıdır.
- Sonradan arz artırma (mint) fonksiyonu olmamalıdır.
- Alım-satım vergisi, kara liste, gizli yönetici bakiyesi veya sınırsız harcama yetkisi gibi beklenmedik mekanizmalar eklenmemelidir.
- Token transferleri standart BEP-20 davranışını izlemelidir.
- Yönetici yetkileri ve varsa sahiplikten vazgeçme davranışı kaynak kodda açıkça belirtilmelidir.
- Sözleşme, dağıtımdan önce bağımsız teknik incelemeden ve testlerden geçmelidir.

## 3. Dağıtım öncesi karara bağlanacak noktalar

- Kesin ondalık basamak sayısı.
- İlk arzın hangi cüzdanlara hangi işlemle aktarılacağı.
- Kurucu ve proje cüzdanlarının adresleri.
- Sahiplik/yönetici yetkilerinin gerekip gerekmediği.
- Kaynak kod doğrulama ve güvenlik incelemesi yöntemi.
- Erken satış sözleşmesinin token sözleşmesinden ayrı olup olmayacağı.
- Satış koşulları, alıcı başına üst sınır ve iade/iptal kuralları.
- Kullanılacak ağın doğru BNB Smart Chain ağı olduğunun son kontrolü.

## 4. Güvenlik ve kullanıcı koruması

- Özel anahtarlar, kurtarma kelimeleri veya cüzdan şifreleri web sitesine, depoya ya da sohbet mesajlarına yazılmamalıdır.
- Dağıtım öncesi testler test ağında yapılmalıdır.
- Sözleşme kaynak kodu doğrulanmadan kullanıcıya canlı adres duyurulmamalıdır.
- Token adresi, ağ bilgisi ve cüzdan görüntüleme adımları resmî duyuruda birlikte verilmelidir.
- Hiçbir fiyat, kazanç veya değer artışı garanti edilmemelidir.

## 5. Yayın durumu

MIYA token henüz dağıtılmamıştır. Bu belgede canlı sözleşme adresi yoktur. Token satışı, takas veya likidite işlemi başlamamıştır.
