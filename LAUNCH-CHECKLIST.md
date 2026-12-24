# MIYA — Lansman Hazırlık Kontrol Listesi

Bu kontrol listesi mevcut durumu ve satış öncesi kalan işleri izler. Kutular yalnızca tamamlandığı kanıtlanan işler için işaretlenir. Sözleşmenin dağıtılmış olması token transferine, satışa veya likidite işlemlerine otomatik izin vermez.

## A. Proje bilgileri ve token parametreleri
- [x] Token adı MIYA ve sembolü MIYA doğrulandı.
- [x] BNB Smart Chain ağı ve ana ağ bilgisi doğrulandı.
- [x] Ondalık basamak sayısı 8 olarak kurucu tarafından kesinleştirildi ve taslak sözleşmeye uygulandı; derleme kontrolü başarılı.
- [x] 100.000.000.000 MIYA sabit toplam arzı ve dağıtım sonrası mint fonksiyonu bulunmaması doğrulanmış sözleşmede yer alıyor.
- [x] İki cüzdanlı tahsis yapısı (25B kurucu + 75B genel proje) proje planında tanımlandı; güncel zincir bakiyeleri ayrıca doğrulanmalı.
- [x] 10B / 15B / 50B alt tahsislerinin tek 75B genel proje payının parçaları olduğu belgelendi.
- [ ] Cüzdan adresleri güvenli biçimde oluşturuldu ve sahiplikleri bağımsız şekilde doğrulandı.
- [ ] Özel anahtarların paylaşılmadığı ve güvenli saklama/kurtarma yöntemi belgelendi.

## B. Akıllı sözleşme — geliştirme ve test
- [ ] Güvenlik tehdit modeli ve test planındaki tüm maddeler geliştirici ve bağımsız incelemeci tarafından ele alındı.
- [x] Token sözleşmesi kaynak kodu dağıtıldı ve BscScan üzerinde doğrulandı; bağımsız güvenlik incelemesi hâlâ bekleniyor.
- [x] Toplam arz ve 25B/75B ilk tahsisleri için yerel otomatik test yazıldı ve CI'da başarılı oldu.
- [x] ABI kontrolü, sonradan token basma (mint) fonksiyonunun dışa açık bir fonksiyon olmadığını doğruladı; bağımsız kaynak incelemesi hâlâ gerekli.
- [ ] Gizli vergi, kara liste, beklenmeyen yönetici veya sınırsız harcama fonksiyonu bulunmadığı incelendi.
- [x] Standart transfer davranışı için yerel otomatik test CI'da başarılı oldu.
- [x] Bakiye, allowance ve transferFrom dahil genişletilmiş standart uyumluluk testleri CI'da başarılı.
- [ ] Test ağı denemeleri tamamlandı ve sonuçları kaydedildi.
- [ ] Bağımsız güvenlik incelemesi tamamlandı; bulgular giderildi veya açıkça belgelendi.
- [x] Sözleşme kaynak kodu BscScan üzerinde doğrulandı; bu işlem bağımsız güvenlik denetimi değildir.
- [x] Sabitlenmiş derleyici/kütüphane yapılandırmasıyla otomatik derleme başarıyla tamamlandı (GitHub Actions runs 50542614277 ve 50542813079).
- [x] Toplam 12 yerel otomatik test (kurucu/proje cüzdan adres kontrolleri ve sonsuz allowance dahil) GitHub Actions run 50544621340 üzerinde başarılı.

## C. Olası erken satış — yalnızca satış kararı alınırsa
- [ ] Erken satışın yapılıp yapılmayacağı ve tüm temel şartları kesinleştirildi.
- [ ] Satış sözleşmesi ve ödeme akışı teknik olarak incelendi.
- [ ] Alıcı başına üst sınır kesinleştirildiyse, bu sınır sözleşme ve testlerde doğru uygulandı. (1B MIYA şu an yalnızca öneridir.)
- [ ] Satış fiyatı, başlangıç/bitiş tarihi, hedef ve ödeme yöntemi yazılı olarak kesinleştirildi.
- [ ] İptal, iade ve başarısız satış koşulları yazılı olarak belirlendi.
- [ ] Kullanıcı risk açıklamaları ve katılım şartları hazırlandı.
- [ ] Satış fonlarının saklanması, kullanımı ve raporlanması için plan yayımlandı.
- [ ] Gerekli hukuki, vergi, tüketici ve veri koruma incelemeleri tamamlandı.

## D. Kullanıcı bilgilendirmesi ve güven
- [x] Resmî sözleşme adresi ve ağ bilgisi resmî web sitesinde birlikte yayımlandı.
- [ ] Sahte hesap, sahte sözleşme ve sahte ödeme talebi uyarısı yayımlandı.
- [ ] Trust Wallet ve diğer uyumlu cüzdanlarda token görüntüleme yönergesi hazırlandı.
- [ ] Web sitesindeki tüm bilgiler gerçek durumla eşleşiyor.
- [ ] Hiçbir fiyat, kazanç veya değer artışı garantisi verilmedi.

## E. Ayrı onay kapıları
- [ ] Teknik rapor ve güvenlik incelemesi kurucu tarafından incelendi.
- [ ] Tüm adresler, ağ bilgileri ve işlem tutarları bağımsız olarak tekrar kontrol edildi.
- [x] BNB Smart Chain ana ağ sözleşme dağıtımı tamamlandı ve kaynak kodu doğrulandı.
- [ ] Token dağıtımı/transferi için ayrıca açık yazılı onay verildi.
- [ ] Satışın açılması ve ödeme kabulü için ayrıca açık yazılı onay verildi.
- [ ] Likidite oluşturma veya swap işlemlerine geçmek için ayrıca açık yazılı onay verildi.

**Önemli:** MIYA sözleşmesi BNB Smart Chain ana ağında zaten dağıtılmış ve kaynak kodu BscScan üzerinde doğrulanmıştır. Bu, bağımsız güvenlik denetimi değildir. İlave token transferi, erken satış, ödeme kabulü, likidite ve takas işlemleri ayrı ayrı incelenmeli ve her biri için önceden açık yazılı kurucu onayı alınmalıdır.
