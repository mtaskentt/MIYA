# MIYA — Dağıtım Öncesi Kontrol Listesi

Bu kontrol listesi hazırlık içindir. Kutular, ilgili iş gerçekten tamamlanıp kanıtı kontrol edilene kadar işaretlenmemelidir. Hiçbir madde token dağıtımına veya satışın açılmasına otomatik izin vermez.

## A. Proje bilgileri ve token parametreleri
- [ ] Token adı MIYA ve sembolü MIYA son kez doğrulandı.
- [ ] BNB Smart Chain ağı ve kullanılacak ağ/chain ID bilgisi doğrulandı.
- [x] Ondalık basamak sayısı 8 olarak kurucu tarafından kesinleştirildi ve taslak sözleşmeye uygulandı; derleme kontrolü başarılı.
- [ ] 100.000.000.000 MIYA toplam arzı ve mint bulunmaması şartı teknik tasarıma işlendi.
- [ ] İki cüzdanlı plan (25B kurucu + 75B genel proje) yazılı olarak doğrulandı.
- [ ] Genel proje cüzdanındaki 10B / 15B / 50B alt tahsislerin tek bir 75B proje tahsisinin parçaları olduğu teyit edildi.
- [ ] Cüzdan adresleri güvenli biçimde oluşturuldu ve sahiplikleri bağımsız şekilde doğrulandı.
- [ ] Özel anahtarların paylaşılmadığı ve güvenli saklama/kurtarma yöntemi belgelendi.

## B. Akıllı sözleşme — geliştirme ve test
- [ ] Güvenlik tehdit modeli ve test planındaki tüm maddeler kurucu ile birlikte yürütülen belgeli iç teknik incelemede ele alındı; bu çalışma bağımsız üçüncü taraf denetimi değildir.
- [ ] İlk sözleşme kaynak kodu taslağı depoya eklendi ve derlendi; nihai kaynak kod incelemesi bekleniyor.
- [x] Toplam arz ve 25B/75B ilk tahsisleri için yerel otomatik test yazıldı ve CI'da başarılı oldu.
- [x] ABI kontrolü, sonradan token basma (mint) fonksiyonunun dışa açık bir fonksiyon olmadığını doğruladı; bağımsız kaynak incelemesi hâlâ gerekli.
- [ ] Gizli vergi, kara liste, beklenmeyen yönetici veya sınırsız harcama fonksiyonu bulunmadığı incelendi.
- [x] Standart transfer davranışı için yerel otomatik test CI'da başarılı oldu.
- [x] Bakiye, allowance ve transferFrom dahil genişletilmiş standart uyumluluk testleri CI'da başarılı.
- [x] Kurucu kararı: Testnet dağıtımı ve Testnet doğrulaması kapsam dışı bırakıldı; doğrudan Mainnet hazırlığı izlenecek. Bu tercih ek doğrulama katmanını kaldırır ve kalan riski artırır.
- [ ] Kurucu ve ChatGPT tarafından yürütülen belgeli iç teknik inceleme tamamlandı; bulgular giderildi veya açıkça belgelendi. Bu çalışma bağımsız üçüncü taraf denetimi değildir; bağımsız denetim mevcut hazırlık planında zorunlu bir ön koşul olarak belirlenmemiştir.
- [ ] Kaynak kod doğrulama adımları hazırlandı.
- [x] Sabitlenmiş derleyici/kütüphane yapılandırmasıyla otomatik derleme başarıyla tamamlandı (GitHub Actions runs 50542614277 ve 50542813079).
- [x] Toplam 16 yerel otomatik test, GitHub Actions run 50549870247 üzerinde başarılı (kilitli bağımlılık kurulumu, derleme ve testler).
- [x] BNB Smart Chain Mainnet için salt-okunur RPC ön kontrol betiği eklendi (chain ID 56); GitHub Actions run 50551652643 üzerinde canlı Mainnet RPC (chain ID, blok numarası, gas fiyatı) yanıtları doğrulandı.
- [x] Mainnet dağıtım betiği eklendi: ayrı yerel kurucu onayı, `bscMainnet` ağı, canlı chain ID 56, iki farklı sıfır-olmayan cüzdan ve yerel imzalayıcı gerektirir; imzalayıcı iki tahsis cüzdanından biri olmalıdır; dağıtım sonrası arz/tahsis kontrolü yapar.
- [x] Önceki GitHub Actions run 50550751295 üzerinde Mainnet betik/ağ kimliği kontrolleri, onaysız mainnet dağıtımının reddedilmesi, derleme ve 16 yerel test başarılı. Son iki-cüzdan imzalayıcı kontrolü GitHub Actions run 50553121206 üzerinde başarılı oldu.
- [x] GitHub Actions run 50551652643 üzerinde BNB Smart Chain Mainnet (56) salt-okunur canlı RPC kontrolü başarılı: uç nokta erişimi, chain ID, blok numarası ve gas fiyatı yanıtları doğrulandı.
- [ ] Son kaynak kodu ve Mainnet dağıtım parametreleri kurucu ile birlikte satır satır incelendi.
- [ ] Kurucu cüzdan adresleri güvenli kanaldan teyit edildi; özel anahtar veya kurtarma kelimeleri paylaşılmadı.
- [ ] Son yerel Mainnet salt-okunur ön kontrolü tamamlandı; henüz dağıtım yapılmadı.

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
- [ ] Resmî sözleşme adresi ve ağ bilgisi birlikte yayımlandı (yalnızca dağıtımdan sonra).
- [ ] Sahte hesap, sahte sözleşme ve sahte ödeme talebi uyarısı yayımlandı.
- [ ] Trust Wallet ve diğer uyumlu cüzdanlarda token görüntüleme yönergesi hazırlandı.
- [ ] Web sitesindeki tüm bilgiler gerçek durumla eşleşiyor.
- [ ] Hiçbir fiyat, kazanç veya değer artışı garantisi verilmedi.

## E. Ayrı onay kapıları
- [ ] Teknik rapor ve güvenlik incelemesi kurucu tarafından incelendi.
- [ ] Tüm adresler, ağ bilgileri ve işlem tutarları bağımsız olarak tekrar kontrol edildi.
- [ ] Ana ağ sözleşme dağıtımı için ayrıca açık yazılı onay verildi.
- [ ] Token dağıtımı/transferi için ayrıca açık yazılı onay verildi.
- [ ] Satışın açılması ve ödeme kabulü için ayrıca açık yazılı onay verildi.
- [ ] Likidite oluşturma veya swap işlemlerine geçmek için ayrıca açık yazılı onay verildi.

**CI güncellemesi (20 Aralık 2026):** GitHub Actions run 50553121206, son iki-cüzdan imzalayıcı kuralı dahil Mainnet script/ağ kontrolleri, onaysız dağıtımın reddedilmesi, salt-okunur Mainnet RPC, derleme ve yerel test adımlarını başarıyla tamamladı. Bu CI sonucu gerçek cüzdan imzası veya zincir üstü dağıtım testi değildir.\n\n**Önemli:** Bu liste bir hazırlık aracıdır. Teknik raporun incelenmesi, güvenlik incelemesinin tamamlanması ve ilgili işlem için ayrı açık yazılı onay alınması olmadan ana ağ dağıtımı yapılmamalıdır. Satış, token transferi, ödeme kabulü, likidite ve takas işlemleri birbirinden ayrı onay gerektirir.
