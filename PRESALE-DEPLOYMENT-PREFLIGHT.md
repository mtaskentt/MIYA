# MIYA Presale — Dağıtım Öncesi Teknik Kontrol

**Durum: TASLAK / DAĞITILMADI / SATIŞ KAPALI**

Bu belge dağıtım talimatı değildir. Bağımsız güvenlik incelemesi ve kurucunun ayrı yazılı dağıtım onayı olmadan ana ağa dağıtım yapılmaz.

## Ağ ve tokenler
- Ağ: BNB Smart Chain Mainnet, Chain ID 56.
- MIYA: 0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC, 8 decimals.
- Ödeme: USDT (BEP-20, Binance-Peg), 0x55d398326f99059fF775485246999027B3197955, 18 decimals.
- Owner ve USDT alıcısı: genel proje cüzdanı 0x0e3336559279168e6942bc44783cd137f64b5f9b.
- Kurucu cüzdanı 0x73bd0b58020fa9ae0cd01057e7b8125621fe691d şahsi 25 milyar MIYA tahsisi için ayrı tutulur.

## Onaylanan satış parametreleri
- 1 MIYA = 0.00001 USD referans fiyatı.
- USDT 1:1 USD referansıyla 1 USDT = 100,000 MIYA.
- Erken satış envanteri 15 milyar MIYA; genel proje cüzdanındaki 75 milyarın içinden.
- Tek bir satın alma işlemi için üst limit 1 milyar MIYA; aynı cüzdan daha sonra yeni işlemler yapabilir, kalan satış tahsisi içinde.
- Ödenen USDT doğrudan genel proje cüzdanına, MIYA aynı satın alma işlemi içinde alıcının cüzdanına aktarılır.
- İki transfer atomiktir; biri başarısızsa işlem bütünüyle geri alınır.
- Alıcı önce satın alma tutarı kadar USDT approve işlemi, sonra satın alma işlemi imzalar. İki ayrı cüzdan onayı vardır; satın alma işlemi içinde ödeme ve token teslimi birlikte gerçekleşir.
- İlk başarılı alımdan sonra iptal mümkün değildir. Owner yeni alımları duraklatabilir.
- Satış sonunda satılmayan MIYA otomatik olarak genel proje cüzdanına döner.

## Dağıtım öncesi zorunlu kontroller
- [ ] Chain ID 56, token adresleri ve decimals zincirden doğrulandı.
- [ ] MIYA toplam arzı 100 milyar ve mint yetkisi olmadığı doğrulandı.
- [ ] Owner ve treasury genel proje cüzdanı olarak doğrulandı.
- [ ] 15 milyar MIYA envanteri, fiyat ve işlem başına 1 milyar MIYA limiti doğrulandı.
- [ ] Satış başlangıcı belirlendi; bitiş zamanı başlangıçtan tam 365 gün sonrası olarak ayarlandı.
- [ ] Anında MIYA teslimi ve doğrudan USDT hazine transferi testleri geçti.
- [ ] İlk alımdan sonra iptal engeli doğrulandı.
- [ ] Bağımsız güvenlik incelemesi tamamlandı.
- [ ] Ayrı yazılı dağıtım onayı alındı.

## Dağıtım sonrası, satış açılmadan önce
- [ ] Satış sözleşmesi adresi, constructor parametreleri ve kaynak kodu doğrulandı.
- [ ] Owner, treasury, token adresleri, decimals, fiyat, tahsis, limit ve tarihler zincirden okundu.
- [ ] 15 milyar MIYA envanteri sözleşmeye aktarıldı ve bakiye doğrulandı.
- [ ] Cüzdan bağlantısı, allowance onayı, fiyat teklifi ve satın alma akışı test ağında doğrulandı.
- [ ] Satış açılması için kurucudan ikinci, ayrı ve açık yazılı onay alındı.

## Güvenlik notu
USDT (BEP-20) Binance-Peg temsilidir; doğrudan Tether tarafından BNB Chain'de çıkarılmış USD₮ değildir. Peg sapması olabilir. Sınırsız allowance istenmemeli; satın alma tutarı kadar onay tercih edilmelidir.

**Bu taslak dağıtılmamıştır, fonlanmamıştır ve satış açık değildir.** Testlerin geçmesi bağımsız denetim veya dağıtım/satış onayı değildir.
