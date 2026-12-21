# MIYA — BNB Smart Chain Mainnet Readiness

**Durum: Hazırlık dalı; Mainnet dağıtımı için NO-GO.** Mainnet veya Testnet dağıtımı yapılmadı; sözleşme adresi ve işlem hash'i yoktur.

Güncel belgeler:
- [Ortak iç teknik inceleme](JOINT-INTERNAL-REVIEW.md)
- [Final Mainnet hazırlık raporu](FINAL-MAINNET-READINESS-REPORT.md)
- [Final Mainnet kontrol listesi](FINAL-MAINNET-CHECKLIST.md)
- [Trust Wallet imzalama prosedürü](TRUST-WALLET-MAINNET-SIGNING-PROCEDURE.md)
- [Teknik ve lansman raporu](TECHNICAL-LAUNCH-REPORT.md)
- [Güvenlik tehdit modeli ve test planı](SECURITY-THREAT-MODEL.md)

## Güncel token taslağı
- Ağ: BNB Smart Chain Mainnet, chain ID 56
- Standart: BEP-20 uyumlu ERC-20
- Ad / sembol: MIYA / MIYA
- Ondalık: 8
- Sabit ilk arz: 100.000.000.000 MIYA
- Kurucu tahsisi: 25.000.000.000 MIYA
- Genel proje tahsisi: 75.000.000.000 MIYA
- Sonradan mint fonksiyonu: mevcut kaynak kodunda yok
- OpenZeppelin Contracts: 5.6.1
- Solidity: 0.8.24; optimizer açık, 200 runs
- Hardhat: 2.22.5

75B proje tahsisinin planlanan iç dağılımı 10B ödül/promosyon/kampanya, 15B olası erken satış ve 50B olası halka açık tahsis şeklindedir. Bunlar aynı proje cüzdanındaki alt tahsislerdir.

## CI ve iç inceleme
GitHub Actions run 50553121206; kilitli bağımlılık kurulumu, Mainnet betik/ağ kontrolleri, onaysız dağıtımın reddedilmesi, salt-okunur Mainnet RPC, Solidity derlemesi ve 16 yerel testi başarıyla tamamladı. [Ortak iç teknik inceleme](JOINT-INTERNAL-REVIEW.md) kaynak kodunu, yapılandırmayı, testleri ve dağıtım betiğini ele alır. Bu, bağımsız üçüncü taraf denetimi veya güvenlik sertifikası değildir.

Kurucu Testnet dağıtımını atlamayı seçmiştir. Bu nedenle gerçek zincirde uçtan uca prova yapılmamıştır ve operasyonel risk artmıştır.

## Trust Wallet bağlantı testi — 20 Aralık 2026
Trust Wallet, Remix'e WalletConnect üzerinden bağlandı ve Remix'te görünen kurucu hesap adresi, kurucu için verilen adresle eşleşti. Ancak Remix **Main (1)** ve **0.000 ETH** gösterdi; bu, o oturumda Ethereum Mainnet chain ID 1'in raporlandığını, BNB Smart Chain chain ID 56'nın doğrulanmadığını gösterir. Trust Wallet içinde BNB Chain seçilmiş olsa da mevcut WalletConnect oturumu BNB ağına geçtiğini göstermedi.

Remix'in ağ değişikliği için önerilen sıra: WalletConnect oturumunu kes, Trust Wallet'ta BNB Smart Chain Mainnet'i seç, ardından yeniden bağlan. Remix'te doğrulanması gereken değer **chain ID 56 / BNB**, ETH veya Main (1) değil. Bu testte hiçbir işlem imzalanmadı veya yayınlanmadı.

Mevcut Hardhat Mainnet dağıtım betiği yerel `BSC_MAINNET_PRIVATE_KEY` ortam değişkeni bekler; Trust Wallet mobil imzalama yöntemi değildir. Trust Wallet özel anahtarı veya kurtarma kelimeleri dışa aktarılmamalı ya da kimseyle paylaşılmamalıdır. Remix WalletConnect prosedürü belgelenmiştir, ancak BNB chain ID doğrulaması henüz başarılı değildir.

## Dağıtım ve satış sınırı
Şu ana kadar:
- Mainnet veya Testnet dağıtımı yapılmadı.
- Token transferi/dağıtımı yapılmadı.
- Presale, public sale veya ödeme toplama açılmadı.
- Likidite havuzu veya swap işlemi oluşturulmadı.

Dağıtım kararı öncesinde BNB chain ID 56 bağlantısı, Remix derleme çıktısının incelenen kaynakla eşleşmesi, son salt-okunur Mainnet kontrolü, güncel gas tahmini ve ayrı açık yazılı kurucu onayı gerekir. Satış, token transferi, likidite ve swap işlemleri ayrıca ve birbirinden bağımsız onay gerektirir.

**Mevcut karar: NO-GO — dağıtım yapılmayacak.**
