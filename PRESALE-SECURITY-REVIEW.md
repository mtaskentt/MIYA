# MIYA Presale — Güvenlik İnceleme Notu

**Durum: TASLAK / DAĞITILMADI / SATIŞ KAPALI**

## İşlem modeli

Her başarılı satın alma tek bir BNB Smart Chain işlemi içinde iki transfer yapar:
1. Alıcı USDT (BEP-20, Binance-Peg) tutarını doğrudan sabit genel proje cüzdanına öder.
2. Sözleşme MIYA miktarını doğrudan alıcının cüzdanına gönderir.

Ödeme transferi veya MIYA transferi başarısız olursa EVM işlemin tamamını geri alır. Alıcı ayrıca token talep etmez. USDT için önce yalnızca satın alma tutarı kadar approve izni verilir; ardından satın alma işlemi onaylanır. Bu iki ayrı zincir işlemi gerektirir, ancak satın alma işleminin kendisinde ödeme ve MIYA teslimi birlikte gerçekleşir.

## Güvenlik kontrolleri
- BNB Smart Chain chain ID 56 zorunlu.
- Ödeme token adresi kod içinde sabitlenmiş Binance-Peg USDT (BEP-20) adresi.
- MIYA decimals 8, ödeme tokeni decimals 18 kontrolü.
- 1 MIYA = 0.00001 USD referansı; 1 USDT = 100,000 MIYA, USDT 1:1 USD referansına yakın kaldığı sürece.
- Erken satış tahsisi 15 milyar MIYA; genel proje cüzdanındaki mevcut 75 milyarın içinden.
- Tek bir satın alma işlemi için üst limit 1 milyar MIYA; aynı cüzdan ayrı işlemlerle tekrar alım yapabilir, kalan satış tahsisi içinde.
- Satış envanteri açılıştan önce sözleşmeye fonlanmalı.
- USDT doğrudan sabit genel proje cüzdanına aktarılır; satış sözleşmesinde ödeme bakiyesi tutulmaz.
- Hazineye ulaşan USDT miktarı tam olarak beklenen tutarla karşılaştırılır; fee-on-transfer reddedilir.
- MIYA aynı buy işlemi içinde alıcıya gönderilir; iki transfer atomiktir.
- nonReentrant, SafeERC20, satış zamanı, tahsis ve işlem başına alım limiti kontrolleri bulunur.
- Owner yeni alımları duraklatabilir; tamamlanmış alımları geri alamaz.
- İlk başarılı alımdan sonra iptal kalıcı olarak engellenir. İlk alımdan önce iptal edilirse tüm MIYA envanteri otomatik hazineye döner.
- Satış sonunda kalan satılmamış MIYA otomatik olarak hazineye döner.

## Dağıtım öncesi zorunluluklar
- Taslak bağımsız güvenlik denetiminden geçmemiştir.
- Gerçek BSC tokenlarıyla entegrasyon testi, test ağı akış testleri ve bağımsız kod incelemesi gerekir.
- USDT (BEP-20) Binance-Peg temsilidir; doğrudan Tether tarafından BNB Chain'de çıkarılmış USD₮ değildir. Peg ve ihraççı/bridge riskleri kullanıcıya anlatılmalıdır.
- Sınırsız allowance istenmemeli; satın alma tutarı kadar onay tercih edilmelidir.
- Satış başlangıç/bitiş zamanları kesinleştirilmelidir.
- Genel proje cüzdanının owner ve hazine olarak tek anahtar riski vardır; ileride multisig değerlendirilmelidir.
- Hukuki, vergi ve tüketici bilgilendirme incelemesi yapılmalıdır.

**Karar:** Bu PR yalnızca geliştirme taslağıdır. Birleştirme, dağıtım, envanter fonlama ve satış açma için ayrı onay kapıları korunur. CI başarısı bağımsız denetim değildir.
