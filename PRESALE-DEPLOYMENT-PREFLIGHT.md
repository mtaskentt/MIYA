# MIYA Presale — Dağıtım Öncesi Teknik Kontrol

**Durum: TASLAK / DAĞITILMADI / SATIŞ KAPALI**

Bu belge bir dağıtım talimatı değildir. Kontroller tamamlanmadan, bağımsız inceleme yapılmadan ve kurucudan ayrı yazılı onay alınmadan ana ağa dağıtım yapılmayacaktır.

## 1. Sabit ağ ve token adresleri

| Alan | Beklenen değer |
|---|---|
| Ağ | BNB Smart Chain Mainnet |
| Chain ID | 56 |
| MIYA sözleşmesi | `0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC` |
| MIYA decimals | 8 |
| Ödeme varlığı | USDT (BEP-20, Binance-Peg BSC-USD olarak BscScan'de etiketlenir; doğrudan Tether ihracı değildir) |
| USDT (BEP-20) sözleşmesi | `0x55d398326f99059fF775485246999027B3197955` |
| USDT (BEP-20) decimals | 18 |
| Kurucu cüzdanı (mevcut) | `0x73bd0b58020fa9ae0cd01057e7b8125621fe691d` |
| Proje cüzdanı (mevcut) | `0x0e3336559279168e6942bc44783cd137f64b5f9b` |

Adresler dağıtım anında BscScan ve zincir üstü `eth_chainId`, `eth_getCode`, `decimals()` kontrolleriyle yeniden doğrulanmalıdır. Sadece bu belgedeki metne güvenilmemelidir.

## 2. Dağıtım öncesi zorunlu durdurma kontrolleri

- [ ] RPC'nin chain ID değeri tam olarak 56 (sözleşme constructor'ı da chain ID 56'yı zorunlu tutar).
- [ ] MIYA adresinde sözleşme kodu mevcut ve decimals() tam olarak 8.
- [ ] Ödeme token adresinde sözleşme kodu mevcut ve decimals() tam olarak 18.
- [ ] Ödeme token adresi yukarıdaki USDT (BEP-20) adresiyle karakter karakter aynı (sözleşme constructor'ı bu adresi kod içinde de zorunlu tutar).
- [ ] MIYA sözleşmesinin dağıtım sonrası mint yeteneği olmadığı tekrar doğrulandı.
- [ ] Satış sözleşmesi kaynak kodu ve derleyici ayarları bağımsız incelemeci tarafından onaylandı.
- [x] Satış sözleşmesi sahibi: kurucunun onayıyla genel proje cüzdanı `0x0e3336559279168e6942bc44783cd137f64b5f9b`.
- [x] Hazine/USDT ödeme alıcısı: aynı genel proje cüzdanı `0x0e3336559279168e6942bc44783cd137f64b5f9b`.
- [x] Kurucu cüzdanı `0x73bd0b58020fa9ae0cd01057e7b8125621fe691d` satış yönetimi ve hazine alıcısı değildir; şahsi 25 milyar MIYA tahsisi/yatırımı için ayrı tutulur.
- [x] Erken satış tahsisi kurucu tarafından onaylandı: **15.000.000.000 MIYA**; bu miktar genel proje cüzdanındaki 75 milyar MIYA'dan ayrılır, toplam arza ek değildir.
- [ ] Satış fiyatı ve tahsis için zincir üstü parametreler bağımsız olarak yeniden hesaplandı/doğrulandı.
- [x] Alıcı başına kümülatif üst sınır kurucu tarafından onaylandı: **1.000.000.000 MIYA**.
- [ ] Satış başlangıç/bitiş zamanları yazılı olarak kesinleştirildi.
- [ ] Satış sözleşmesinin tam tahsis kadar MIYA alacağı cüzdan bakiyesi ve allowance doğrulandı.
- [x] Satış tamamlandığında satılmayan MIYA'nın otomatik olarak sabit hazine/genel proje cüzdanına dönmesi; iptalde tüm MIYA envanterinin otomatik dönmesi kod kuralı olarak eklendi (bağımsız inceleme ve test doğrulaması hâlâ gerekli).
- [ ] Dağıtım cüzdanında yalnızca gerekli gas tutarı var; özel anahtar veya seed phrase hiçbir dosyaya, sohbete ya da CI değişkenine açık metin olarak eklenmedi.
- [ ] Bağımsız güvenlik incelemesi ve gerekli hukuki/vergi/operasyonel değerlendirme tamamlandı.
- [ ] Kurucu, sözleşmenin ana ağa dağıtımı için ayrı ve açık yazılı onay verdi.

## 3. Dağıtım sonrası, satış açılmadan önce

- [ ] Dağıtılan satış sözleşmesi adresi ve constructor parametreleri ikinci kişi tarafından doğrulandı.
- [ ] BscScan kaynak kodu aynı compiler, optimizer ve constructor argümanlarıyla doğrulandı.
- [ ] Owner, treasury, token adresleri, decimals, fiyat, tahsis, buyer cap ve zamanlar zincirden tekrar okundu.
- [ ] MIYA tahsisi satış sözleşmesine aktarıldı; gerçek sözleşme bakiyesi kontrol edildi.
- [ ] MetaMask bağlantısı, yanlış ağ uyarısı, fiyat teklifi ve salt-okunur ekranlar test edildi.
- [ ] Küçük tutarlı testler yalnızca ayrı test ağında ve test tokenlarıyla tamamlandı.
- [ ] Satışın açılması için kurucudan ikinci, ayrı ve açık yazılı onay alındı.

## 4. Kesinlikle yapılmayacaklar

- Ana ağda bu taslak dosyadan otomatik dağıtım yapılmaz.
- Bu belge özel anahtar, seed phrase veya RPC gizli anahtarı içermez.
- Kullanıcıdan onay gelmeden token transferi, allowance, ödeme kabulü veya satış açma işlemi yapılmaz.
- Testlerin başarılı olması bağımsız güvenlik denetimi veya hukuki uygunluk anlamına gelmez.
- USDT (BEP-20) doğrudan Tether tarafından BNB Chain'de çıkarılmış USD₮ gibi pazarlanmaz; Binance-Peg temsili olduğu açıkça belirtilir.

## 5. Kurucu kararları ve kalan bilgiler

**Kesinleşen fiyat kararı**
- 1 MIYA = 0,00001 USD.
- USDT (BEP-20) 1:1 USD referansıyla hesaplandığında 1 USDT = 100.000 MIYA.
- 8 MIYA ondalığı ve 18 USDT (BEP-20) ondalığıyla sözleşme fiyat parametresi: `10^13` ödeme-tokeni en küçük birimi / 1 tam MIYA.
- Binance-Peg USDT'nin USD/USDT değerinden sapabileceği ve bu fiyatın itfa/market değeri garantisi olmadığı kullanıcı arayüzünde ve satış şartlarında açıkça belirtilmeli. BSC'deki bu temsil doğrudan Tether tarafından çıkarılmamıştır.

**Kesinleşen alıcı limiti**
- Her alıcı için toplam (tek işlem değil, tüm alımların kümülatif toplamı): **1.000.000.000 MIYA**.
- Sözleşme `buyerCap` parametresiyle bu kümülatif limiti uygular; dağıtım ön kontrolü de yalnızca 1 milyar MIYA değerini kabul eder.

**Kesinleşen erken satış tahsisi**
- Erken satışa ayrılan miktar: **15.000.000.000 MIYA (15 milyar)**.
- Bu miktar genel proje cüzdanındaki 75 milyar MIYA'nın içindedir; yeni token basımı veya toplam arza ek değildir.
- Genel proje cüzdanındaki planlanan kalan dağılım: 10 milyar MIYA ödül/reklam/kampanyalar, 50 milyar MIYA halka satış/piyasa tahsisi.
- Kurucunun ayrı 25 milyar MIYA tahsisi erken satış envanterine dahil değildir.

**Henüz karara bağlanmayanlar**
- Satış başlangıç zamanı: **BEKLEMEDE**
- Satış bitiş zamanı: **BEKLEMEDE**
- Satış sözleşmesi sahibi: **ONAYLANDI — GENEL PROJE CÜZDANI** (`0x0e3336559279168e6942bc44783cd137f64b5f9b`)
- Hazine/ödeme alıcısı: **ONAYLANDI — AYNI GENEL PROJE CÜZDANI** (`0x0e3336559279168e6942bc44783cd137f64b5f9b`)
- Kurucu cüzdanı: **ŞAHSİ 25 MİLYAR MIYA TAHSİSİ/YATIRIMI İÇİN AYRI** (`0x73bd0b58020fa9ae0cd01057e7b8125621fe691d`)

**Ayrı onay kapıları**
1. Dağıtım için kurucudan ayrı ve açık yazılı onay gerekir.
2. Dağıtım sonrası kontroller tamamlanınca satışın açılması için ikinci, ayrı ve açık yazılı onay gerekir.

**Sonuç:** Fiyat, alıcı limiti ve 15 milyar MIYA erken satış tahsisi kesinleşti; tarihler, bağımsız inceleme ve diğer eksikler tamamlanmadan dağıtım veya satış yapılmaz. Bu belge tek başına dağıtım ya da satış yetkisi vermez.

## 6. Salt-okunur otomatik ön kontrol

`scripts/presale-preflight.js` yalnızca RPC üzerinden okuma yapar; dağıtım, imza, onay, transfer veya satış açma işlemi göndermez. Çalıştırma komutu:

`npm run presale:preflight`

Gerekli ortam değişkenleri:
- `BSC_RPC_URL`
- `PRESALE_OWNER`
- `PRESALE_TREASURY`
- `PRESALE_BUYER_CAP_MIYA` — tam olarak `1000000000`
- `PRESALE_START_UNIX`
- `PRESALE_END_UNIX`

Komut chain ID 56'yı, MIYA ve ödeme tokeni sözleşme kodunu, decimals değerlerini, MIYA toplam arzını ve girilen adres/tarih/limit biçimlerini denetler. Erken satış tahsisi kurucu tarafından onaylanmıştır ve 15 milyar MIYA olarak sabitlenmiştir. Bu komutun başarılı olması dağıtım yetkisi vermez ve bağımsız güvenlik incelemesinin yerini tutmaz.
