# MIYA — Teknik Token Taslağı

**Durum:** Taslak / geliştirme öncesi belge  
**Ağ:** BNB Smart Chain  
**Standart:** BEP-20  
**Token adı:** MIYA  
**Sembol:** MIYA  
**Planlanan toplam arz:** 100.000.000.000 MIYA  
**Ondalık basamak:** 8 (kurucu tarafından onaylandı)  
**Arz modeli:** İlk oluşturma sonrasında yeni token üretme (mint) fonksiyonu bulunmaması hedeflenir.

 > Bu belge teknik taslaktır. Henüz dağıtılmış bir sözleşme, canlı token veya doğrulanmış sözleşme adresi değildir. 8 ondalık basamak ve 25B/75B ilk tahsis modeli mevcut Solidity taslağında uygulanmıştır ve derleme kontrolünden geçmiştir; blockchain üzerinde henüz uygulanmış değildir.

## 1. Planlanan cüzdan yapısı

İki ayrı cüzdan hedeflenmektedir:

- Kurucu cüzdanı: 25.000.000.000 MIYA (%25).
- Genel proje cüzdanı: 75.000.000.000 MIYA (%75).

Genel proje cüzdanı için planlanan kullanım:

| Kullanım | MIYA | Toplam arz içindeki pay |
|---|---:|---:|
| Ödül, tanıtım ve kampanyalar | 10.000.000.000 | %10 |
| Olası erken satış | 15.000.000.000 | %15 |
| Olası kamuya açık satış / piyasa tahsisi | 50.000.000.000 | %50 |
| **Toplam proje cüzdanı** | **75.000.000.000** | **%75** |

Önemli açıklama:
- Yukarıdaki üç kullanım, 75B MIYA genel proje cüzdanının alt tahsisleridir; kurucu cüzdanına ek üç ayrı cüzdan anlamına gelmez.
- Planlanan cüzdan sayısı ikidir: kurucu için 25B ve genel proje için 75B.
- 25B/75B ilk tahsisleri mevcut sözleşme taslağında kurucu ve proje cüzdanı constructor adreslerine mint edilecek şekilde kodlanmıştır. Gerçek cüzdan adresleri henüz belirlenmemiş/doğrulanmamış ve sözleşme dağıtılmamıştır.
- 10B / 15B / 50B alt tahsisleri yalnızca 75B proje cüzdanının kullanım planıdır; sözleşmede ayrı cüzdanlar veya otomatik kilitli alt bakiyeler olarak kodlanmamıştır.
- Erken satış fiyatı, tarihleri, ödeme yöntemi ve katılım şartları kesinleştirilmemiştir. Daha önce konuşulan rakamlar kesin satış teklifi değildir.
- Alıcı başına 1B MIYA sınırı değerlendirilmiş bir öneridir; kesin satış kuralı değildir.

## 2. Sözleşme davranışı için hedefler

- İlk dağıtımda toplam arz tam olarak 100.000.000.000 MIYA olmalıdır.
- Ondalık basamak sayısı 8 olarak kurucu tarafından kesinleştirilmiştir ve mevcut Solidity taslağında uygulanmıştır; henüz blockchain üzerinde dağıtılmamıştır.
- İlk arz oluşturulduktan sonra yeni token basmaya yarayan mint fonksiyonu bulunmamalıdır.
- Alım-satım vergisi, kara liste, gizli yönetici bakiyesi veya sınırsız harcama yetkisi gibi beklenmedik mekanizmalar eklenmemelidir.
- Token transferleri standart BEP-20 davranışını izlemelidir.
- Yönetici yetkileri, varsa sahiplikten vazgeçme veya yetki devri davranışı kaynak kodda açıkça belirtilmelidir.
- Sözleşme, dağıtımdan önce testlerden ve bağımsız güvenlik incelemesinden geçmelidir.

## 3. Dağıtım öncesi karara bağlanacak noktalar

- 8 ondalık basamağın mevcut kaynak kodundaki uygulamasının test ve bağımsız incelemeyle doğrulanması.
- Dağıtım sırasında constructor'a verilecek iki cüzdan adresinin güvenli biçimde doğrulanması.
- Kurucu ve proje cüzdanlarının adresleri ve sahipliğinin güvenli doğrulanması.
- İki cüzdan için anahtar güvenliği, yedekleme ve kurtarma planı.
- Sahiplik/yönetici yetkilerinin gerekip gerekmediği.
- Kaynak kod doğrulama ve bağımsız güvenlik incelemesi yöntemi.
- Erken satış sözleşmesinin token sözleşmesinden ayrı olup olmayacağı.
- Satış koşulları, varsa alıcı başına üst sınır ve iade/iptal kuralları.
- Kullanılacak ağın doğru BNB Smart Chain ağı olduğunun son kontrolü.

## 4. Güvenlik ve kullanıcı koruması

- Özel anahtarlar, kurtarma kelimeleri veya cüzdan şifreleri web sitesine, depoya ya da sohbet mesajlarına yazılmamalıdır.
- Hiç kimseye cüzdan kurtarma kelimeleri veya özel anahtar gönderilmemelidir.
- Dağıtım öncesi testler test ağında yapılmalıdır.
- Sözleşme kaynak kodu doğrulanmadan kullanıcıya canlı adres duyurulmamalıdır.
- Token adresi, ağ bilgisi ve cüzdan görüntüleme adımları resmî duyuruda birlikte verilmelidir.
- Token adı veya logosu tek başına bir sözleşmenin gerçekliğini kanıtlamaz; kullanıcılar resmî adresten doğrulama yapmalıdır.
- Hiçbir fiyat, kazanç veya değer artışı garanti edilmemelidir.

## 5. Yayın durumu

MIYA token henüz dağıtılmamıştır. Canlı sözleşme adresi yoktur. Token satışı, takas veya likidite işlemi başlamamıştır. Bu belge teknik hazırlık içindir; denetim raporu, satış teklifi veya dağıtım onayı değildir.
