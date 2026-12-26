const { Telegraf } = require('telegraf');
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

const bot = new Telegraf(process.env.BOT_TOKEN);
const JSON_FILE = path.join(__dirname, 'hashtags.json');

function loadHashtags() {
  if (!fs.existsSync(JSON_FILE)) return [];
  const data = fs.readFileSync(JSON_FILE, 'utf8');
  return JSON.parse(data);
}

function saveHashtags(hashtags) {
  fs.writeFileSync(JSON_FILE, JSON.stringify(hashtags, null, 2), 'utf8');
}

// Database Hashtag
const responses = {
  '#saldohilang': 'untuk saldo yang hilang mohon ditunggu dan dicek secara berkala ya kak, saldo tidak akan hilang dan pasti akan kembali ke dompet utama di ID Anda, kak🙂',

  '#saldohilang2': 'untuk kendala saldo hilang/tersangkut setelah mengakses game yang sedang error, mohon ditunggu dan cek secara berkala hingga game dapat diakses kembali. Jika gamenya sudah normal, silakan lakukan kalibrasi untuk memindahkan saldo ke dompet utama, kak. Untuk saldonya dapat kami pastikan tetap aman ya, kak 🙂',

  '#cancelwddone': 'proses pembatalan withdraw telah selesai kak, dan saldo sudah kami kembalikan ke dompet utama ya kakak. Silakan dicek kembali kak',
  
  '#ajukanulangwd': 'withdraw kakak sudah kami cancel ya, silakan ajukan ulang withdrawnya kak🙂',
  
  '#reklimit': 'kami tidak dapat memproses withdraw ke data rekening yang terdaftar dikarenakan rekening Anda terindikasi mengalami limit bulanan ya kak🙂',

  '#rekinvalid': `withdraw kakak tidak dapat kami proses karena data rekening terdaftarnya itu INVALID/SALAH/SUDAH TIDAK AKTIF ya kak. Silakan dicek data rekeningya di bagian Detail Bank kak.
  
  Letak "Detail Bank" ada di sini ya kak: https://prnt.sc/yCEvPr5tNW2p`,

  '#depobedabank': 'bisa ya kak, silahkan transfer sesuai nominal yang muncul pada form deposit🙂 ',

  '#depobedanama': 'untuk deposit beda nama dan menggunakan kode berita tidak dapat kami proses, dan saldo kami anggap hangus. Ke depannya silakan deposit AUTO BANK/QRIS saja yang bisa beda nama dan lebih cepat terprosesnya. Terima kasih kak',

  '#depomasihproses': 'untuk bukti transfer yang masih dalam keterangan "Pembayaran Diproses / Transaksi sedang diproses / Pembayaran Tertunda" mohon ditunggu dan dicek secara berkala pada M-Banking/Ewallet yang kakak gunakan hingga transaksi tersebut berhasil ya kak',

  '#depotanpabukti': 'baik kakak, silakan ditunggu saja saldonya hingga masuk ke akun, jika kakak tidak dapat mengirimkan bukti transfernya ya^^',

  '#depowd': 'setelah kami cek kakak belum melakukan permainan dan langsung mengajukan withdraw. Saldo akan kami kembalikan ke dompet utama, dan silakan dimainkan dulu kak. Untuk ketetapan di situs kami wajib bermain 1x TO deposit = sesuai nominal deposit Anda terlebih dahulu kak 🙂 ',

  '#bukti': 'tolong kirimkan bukti transfernya kak🙂  ',

  '#buktiqris': 'kirimkan screenshoot bukti transfernya dan perlihatkan detail transaksi-nya secara full yang menunjukkan waktu, tanggal, status transaksi, dan RRN/REF ya kak',

  '#buktiQRbni': `Bukti detail BNI
-Riwayat
-Bukti transaksi
-Pilih jenis (semua atau trasnfer)
-Pilih tanggal awal hingga terakhir
-Klik selanjutnya 
lalu cari mutasi yang di tujukan ke kami ya kakak `,

  '#buktiQRbca': `cara lihat bukti transfer via QRIS pada M-Banking BCA:

-klik icon QRIS pada M-Banking BCA
-pergi ke INBOX
-lalu cari riwayat transaksi QRIS yang kakak lakukan di website kami

silahkan dicoba dan kami tunggu bukti transfer detailnya kak ^^ `,

  '#buktiQRbri': `Melalui Aplikasi BRImo 

-Buka aplikasi BRImo: dan lakukan login menggunakan username/password atau fingerprint. 

-Pilih menu "Aktivitas" atau "Mutasi" (tergantung versi aplikasi BRImo) untuk melihat  daftar transaksi.
 
-Pilih bukti transfer: yang ingin Anda lihat dan lakukan tangkapan layar (screenshot) untuk menyimpannya. `,

  '#buktiQRmandiri': `Berikut langkah-langkah lengkapnya:

-Buka aplikasi Livin' by Mandiri: Login dengan username dan PIN Anda. 
-Pilih "QR Terima Transfer": Anda akan menemukan fitur ini di halaman beranda aplikasi. 
-Pilih "Riwayat": Klik tombol "Riwayat" yang terletak di pojok kanan atas. 
-Pilih tab "Diterima": Ini akan menampilkan daftar semua transaksi QRIS yang Anda terima. 
-Lihat detail transaksi: Klik transaksi yang ingin Anda lihat detailnya, termasuk nominal, waktu, dan status. 
-Unduh laporan (opsional): Anda juga bisa mengunduh laporan riwayat transaksi QRIS dalam bentuk PDF untuk periode hingga 31 hari terakhir. 

ATAU DENGAN CARA BERIKUT

CARA LIHAT BUKTI TRANSFER QRIS MANDIRI:

-klik icon PESAN di bagian pojok kanan atas
-lalu klik RESI
-dan cari bukti transfer QRIS yang dilakukan di website/situs kami kak `, 

  '#cek': 'mohon ditunggu ya kaka agar dapat kami cek terlebih dahulu ya kak 🙂 ',

  '#cek2': 'baik kak, ditunggu proses pengecekannya ya kak ^^ ', 

  '#cek3': 'silakan ditunggu proses pengecekan yang sedang kami lakukan ya kak 🙂 ',

  '#cek4': 'baik kakak permintaan kakak akan kami bantu cek terlebih dahulu ya ^^ ',

  '#cekTO': 'tidak dapat cek TO/TurnOver karena sudah terhitung otomatis oleh sistem ya, kak ',

  '#unlockpromo': 'semua promo Free Round/New Member akan terbuka secara otomatis jika sudah mencapai target TO/TurnOver dari promonya ya, kak ',
  
  '#unlockpromo2': 'kendala terkunci TO karena promo, sudah kami bantu follow up agar dilakukan pengecekan lebih lanjut. Silakan ditunggu dan cek secara berkala pada akun Anda ya kak',

  '#unlocktidakbisa': 'mohon maaf kakak, kami memang tidak memiliki akses untuk unlock promo yang kakak claim ya kakak. Karena TO/TurnOvernya sudah terhitung otomatis ya kakak, dan akan ter-unlock secara otomatis juga ya kak ',

  '#sskendala': 'tolong kirimkan screenshot/rekam layar kendala yang Anda alami kak🙂', 

  '#ssriwayat': 'tolong kirimkan screenshoot riwayat permainan/bettingannya yang ada di dalam game ya kak ',

  '#riwayatcosmo': `Cara melihat riwayat/history permainan terakhir :

Untuk Cosmo Play :

- Masuk ke dalam game yang terakhir dimainkan 

- Klik ikon garis 3 di pojok kanan atas

- Pilih "Riwayat" `,

  '#riwayatnlc': `Cara melihat riwayat/history permainan terakhir :

Untuk No Limit City :

- Masuk ke dalam game yang terakhir dimainkan 

- Klik ikon garis 3 di pojok kanan Bawah

- Pilih riwayat permainan `,

  '#riwayatpg': `Cara melihat riwayat/history permainan terakhir :

Untuk PG Soft :

- Masuk ke dalam game yang terakhir dimainkan 

- Klik ikon garis 3 di kiri sebelah saldo

- Pilih "Riwayat"`,

  '#riwayatpp': `Cara melihat riwayat/history permainan terakhir :

Untuk Pragmatic Play / PragmaticPlayPOP :

- Masuk ke dalam game yang terakhir dimainkan 

- Klik ikon garis 3 di pojok kanan Bawah

- Klik ikon pengaturan 

- Pilih "RIWAYAT PERMAINAN" `,

  '#riwayattogel':`Berikut langkah-langkah cek riwayat taruhan TOGEL :

- KLIK menu Togel
- Pilih salah satu NEGARA, Misalkan Sidney
- Klik ikon garis tiga di bagian kiri atas
- Lalu pilih menu Riwayat Taruhan
- Setalah itu pilih waktu riwayat yang ingin di lihat, hari ini/seminggu terakhir/sebulan terakhir

Setelah mengikuti langkah-langkah di atas otomatis akan menampilkan riwayat taruhan
yang sebelumnya sudah di pasang `,

  '#resetbedanama': 'tidak bisa reset data rekening jika nama terupdate/terbarunya itu berbeda dengan nama yang terdaftar ya, kak ',

  '#resetbedatujuan': 'tidak bisa reset data rekening jika tujuan BANK terupdate/terbarunya itu berbeda dengan tujuan BANK yang terdaftar ya, kak ',

  '#resetditolak': `reset ditolak, nomor __ sudah terdaftar pada ID __
Saldo pada ID __ tidak dapat kami proses withdrawnya, akun sudah tidak dapat kami reset data rekeningnya, dan saldo hanya bisa dimainkan saja kak `,

  '#resetditolak2': 'reset ditolak, karena nomor rekening terdaftarnya masih aktif ya kak. Withdraw akan tetap kami proses ke data rekening terdaftar kak 🙂 ',

  '#resetditolak3': 'tidak ada saldo pada ID tersebut ya kak, tidak bisa kami reset data rekeningnya. Silakan membuat akun baru saja kak, menggunakan data rekening yang benar  🙂 ',

  '#resetlimit': 'kendala rekening ewallet limit, tidak bisa direset rekening ya, kak. Jadi, silahkan ditunggu hingga pergantian bulan agar limitnya tereset otomatis oleh pihak ewallet yang kakak gunakan ya kak 🙂 ',

  '#cancelwdgabisa': 'mohon maaf ya kak, tidak bisa untuk membatalkan withdrawnya 🙂 Silakan ditunggu saja proses withdrawnya selesai, dan saldonya masuk ke rekening yang sudah kakak daftarkan di situs kami ^^ ',

  '#cancelwdproses': 'baik kakak, mohon untuk ditunggu proses pembatalan/cancel withdrawnya ya 🙂 ',

  '#kendala': `hallo kakak, selamat datang di website kami🙂
bisa dibantu jelaskan kendalanya? Agar dapat kami bantu`,
  
  '#detail': 'jelaskan dengan detail kendala yang terjadi kak, agar kami bisa cek dan bantu kendalanya ya kak',

  '#isiformat': 'silakan disalin dan diisi formatnya dengan benar dan sesuai dengan yang kami kirimkan ya kak',

  '#lupapw': `kami tidak dapat membantu kendala lupa password ya kak. Silakan diingat kembali password Anda ya kak / gunakan fitur "Lupa Password" yang ada pada menu login ya kak

letaknya "Lupa Password" ada di sini kak: https://prnt.sc/6oq8hMS5Chri`,

  '#humasMAHAGROUP': `silahkan hubungi humas kami bila ada kendala perihal deposit, whithdraw, reset rekening, atau seputar website kami ya kak ^^ kami siap melayani anda 1x24 jam.

Whatsapp: https://wa.me/+94762388938
Telegram: https://t.me/MAHAGRUP`,

  '#formatreset': `WEB : 
User ID : 
Nama Yang Terdaftar : 
Nama Yang Terupdate : 
Nomor Rekening Terdaftar : 
Nomor Rekening Terupdate : 
BANK Terdaftar : 
BANK Terupdate : 
SALDO : 
ALASAN : `,

  '#isiformatreset': `WEB : diisi nama web/situs kami
User ID : diisi ID/username untuk login
Nama Yang Terdaftar : diisi nama rekening terdaftar di web/situs kami
Nama Yang Terupdate : diisi nama rekening yang benar sesuai KTP Anda
Nomor Rekening Terdaftar : diisi nomor rekening terdaftar di web/situs kami
Nomor Rekening Terupdate : diisi nomor rekening terbaru / yang benar
BANK Terdaftar : diisi tujuan BANK WD terdaftar di web/situs kami
BANK Terupdate : diisi tujuan BANK WD yang benar
SALDO : diisi dengan saldo di akun game
ALASAN : biarkan kami yang isi kak`,

  '#formatqris': `FORMAT QRIS PENDING

WEB : 
USER NAME : 
NAMA LENGKAP : 
NOMOR REK YG DIGUNAKAN : 
NOMOR REFF / RRN : 
RRN QRIS : 
TUJUAN TRANSAKSI : 
STATUS : Dalam pengecekan`,
  
  '#donedepo': `Permintaan deposit kakak sudah kami bantu proseskan ya. Silahkan di cek kembali saldo di dompet utamanya.

Mohon selalu check terlebih dahulu untuk nomor tujuan rekening deposit kami yang aktif sebelum melakukan transfer saldo ya kak, dikarnakan nomor tujuan rekening deposit bisa berubah sewaktu waktu^^ 

Selamat bermain dan kami doakan jackpot 🙏🏻❤️ `,
  
  '#doneqris': `untuk deposit QRIS kakak sudah berhasil diproses ya kak, silahkan dicek dan di-refresh kembali dompet utama ya kak 🙂

selamat bermain & semoga jackpot^^ `,
  
  '#donereset': `Hallo kaka, pengajuan RESET AKUN sudah kita bantu reset ya

Silahkan kaka bisa isi data kembali dengan benar di menu Withdraw / Penarikan, jika sudah mengisi data dengan benar kaka bisa mengajukan WD nya kembali

Langkah - langkah mengisi data rekening
- Login akun WEB 
- Klik tombol menu GARIS TIGA di pojok kiri atas layar
- Pilih menu penarikan/withdraw
https://prnt.sc/K-ydht-rxrMp (Tampilan Versi Handphone)
https://prnt.sc/HeeIdXsTdm4L (Tampilan Versi Dekstop / WEB)
- Silakan diisi data rekening yang benar dan sesuai format reset yang sudah diisi sebelumnya, dan pastikan tidak ada kesalahan dalam pengisian data rekening kak
- Jika sudah mengisi data rekening bisa ajukan kembali WD nya yah kaka ^^ `,
  
  '#doneresetpw': `jika sudah melakukan reset password:

-segera login menggunakan password baru yang diberikan tim kami

-segera ubah dengan password baru yang mudah Anda ingat

-logout dari ID Anda, kemudian login kembali`,
  
  '#selamatwd': `selamat atas kemenangannya ya kak🤩 kami do'akan semoga mendapat JACKPOT MAXWIN di kesempatan berikutnya kak🥳🥳🥳
jangan lupa ajak teman-temannya bermain di situs kami ya kak🥰😍 Withdraw berapapun pasti dibayar💸💸💸 `,
  
  '#selesaikanpromo': 'silakan diselesaikan TO/TurnOver dari promonya, agar dapat berpindah permainan ke provider lain/melakukan withdraw ya, kak',
  
  '#rollingan': `hasil total taruhan/TurnOver permainan Slot dari hari Senin - Minggu, akan dibagikan setiap hari Selasa - Rabu maksimal pukul 23:00 WIB.
Syarat minimal TurnOver sebesar 100.000,-
Semakin besar total taruhan/TurnOver yang dimainkan, semakin besar pula total rollingan yang didapatkan.

untuk rollingan silakan ditunggu saja sesuai informasi yang telah kami berikan ya kak, jika sudah memenuhi persyaratan mencapai TO/TurnOver minimal 100.000 pasti rollingan akan masuk secara otomatis ke akunnya kak🙂`,
  
  '#rollingan2': 'untuk bonus rollingan silahkan ditunggu saja ya, karena sudah terhitung secara otomatis kak. Jika kakak sudah memenuhi syarat TO/TurnOver mingguan sebesar 100.000 yang sudah ditentukan, pasti untuk bonus rollingan akan masuk secara otomati ke dompet utama ya kak 🙂 ', 
  
  '#rollingansesuai': 'rollingan yang Anda dapatkan sudah sesuai dengan perhitungan 1% dari TO/TurnOver minggu kemarin ya kak. Syarat minimal TO/TurnOver rollingan minimal 100.000 kak, bukan dihitung dari total deposit Anda',
  
  '#rollingandelay':  'Mohon maaf kakak atas kendala yang terjadi saat ini, pembagian bonus rollingan mengalami keterlambatan karena gangguan langsung dari sistem. Kakak tenang saja, bonus rollingan akan tetap dibagikan kepada member yang sudah mencapai TO/TurnOver sesuai dengan yang sudah ditentukan oleh sistem, dan akan dibagikan otomatis setelah sistem kami normal kembali ya kakak 🙏🏻 Untuk TO/TurnOver-nya minimal 100.000 ya kak. Jika kakak sudah melebihi TO/TurnOver yang sudah ditentukan, maka otomatis akan mendapatkan bonus rollingannya ya kakak, dan TO/TurnOver tersebut direset setiap minggunya ya kakak, bukan dihitung dari awal bermain ^^ ',
  
  '#rollingandelay2': 'kami informasikan untuk pembagian bonus Rollingan akan diundur ke hari Rabu paling lambat pukul 23:00 ya, kak 🙂 mohon maaf atas keterlambatan pembagian Rollingan yang seharusnya hari ini namun belum dibagikan sampai saat ini ya, kak🙏 ',
  
  '#rollingangadapet': 'jika kakak tidak mendapatkan bonus rollingan hingga hari ini, berarti kakak belum memenuhi persyaratan minimal TO/TurnOver mingguan sebesar 100.000 ya kakak ',
  
  '#rollingangadapet2': 'rollingan sudah dibagikan, jika Anda tidak mendapatkan bonus rollingan, berarti Anda tidak mencapai syarat minimal TO/TurnOver sebesar 100.000 pada minggu kemarin ya kak',
  
  '#rollinganrules': 'baik kakak, untuk rollingan TO nya minimal 100.000 ya kak. Jika kakak sudah melebihi TO/TurnOver yang di tentukan maka otomatis akan mendapatkan bonus rollingannya ya, kak. Dan TO/TurnOver tersebut di-reset setiap minggunya ya kakak, bukan dihitung dari awal bermain ^^ ', 
  
  '#rollinganrules2': 'untuk rollingan minggu ini adalah hasil perhitungan TO/TurnOver dari minggu lalu ya kak. Untuk TO/TurnOver minggu ini, akan dihitung untuk rollingan minggu depan kak 🙂 ',
  
  '#rollingandone': `untuk rollingan sudah dibagikan ya kak. Silakan dicek dompet utamanya ^^ 
Untuk rollingan dihitung sesuai dengan Turn Over permainan (bukan jumlah deposit), jika kakak tidak mendapatkan rollingan, maka Turn Over yang kakak mainkan belum mencapai syarat minimal Turn Over sebesar 100.000 ya kak 🙂 `,
  
  '#cashback': `Cashback/Rollingan Slot 1% dari total TO/TurnOver. Akan otomatis masuk setiap hari SELASA - RABU maksimal pukul 23.00 WIB. Minimal TO/TurnOver 100.000

Cashback/Rollingan SportBook 1% dari total TO/TurnOver. Akan otomatis masuk setiap hari SELASA - RABU maksimal pukul 23.00 WIB. `,
  
  '#qris1x24': 'Mohon maaf atas kendala deposit AUTOBANK / QRIS yang Anda alami ya kakak. Untuk depositnya sudah kami bantu laporkan kembali ke tim terkait untuk proses pengecekan, mohon kesediannya untuk menunggu maksimal 1x24 jam. ',
  
  '#qrisbcagagal': 'terkait kendala deposit QRIS transaksi gagal, namun saldo sudah terpotong. Silakan ditunggu dan cek secara berkala hingga saldonya kembali ke BCA yang Anda gunakan ya kak / menghubungi pihak Customer Service dari pihak BANK BCA yang Anda gunakan untuk menanyakan perkembangan transaksi yang telah kakak lakukan ya kak, terima kasih ^^ ', 
  
  '#qriserror': 'untuk kendala tidak bisa deposit QRIS karena error, silakan deposit Transfer BANK terlebih dahulu ya kak🙂 ',
  
  '#qrispastimasuk': 'untuk depositnya pasti saldo akan masuk ke akun kakak ya. Jika dalam 1 x 24 jam ke depan saldo belum masuk ke akun kakak, maka silakan untuk menghubungi kami, agar kami bantu follow up kendala depositnya kak 🙂 ',
  
  '#qrispending1': `untuk deposit melalui QRIS itu akan masuk secara otomatis ya kak, jadi silahkan bersabar untuk menunggu dengan estimasi waktu 1-15 menit ke depan. Jika saldo belum juga masuk, maka silahkan kembali lagi untuk chat kami ya kak. 

Terima kasih🙂 `,

  '#qrisgagal': 'transaksi gagal/tidak ditemukan pada merchant QRIS kami kak. Silakan ajukan refund ke pihak BANK/EWALLET yang Anda gunakan untuk transaksi QRIS tersebut kak',
  
  '#qrispending2': `qris sedang mengalami sedikit gangguan dan delay mohon ditunggu beberapa saat dan di cek secara berkala ya kak
saldo yang sudah ditransferkan kami pastikan akan terproses jika sudah normal kembali🙂

Terima kasih atas pengertiannya kak`,
  
  '#qriseabankgagal': `transaksi gagal/tidak ditemukan pada merchant QRIS kami kak. Silakan ajukan refund ke pihak SEBANK dengan cara:

Kakak bisa langsung mengetuk tombol "Butuh Bantuan?" yang ada di bagian bawah screenshot transaksi tersebut di aplikasi SeaBank kakak, atau hubungi lewat jalur resmi:

Call Center: 1500 130

Live Chat: Buka aplikasi SeaBank > Menu Saya > Chat dengan Customer Service `,
  
  '#wdgamasuk': `jika memang withdraw Anda tidak masuk, kirimkan video rekam layarnya ya kak

1. Masuk aplikasi Ewallet/Bank  
2. Masuk profile aplikasi Ewallet/Bank, wajib terlihat nama rekening dan nomornya 
3. Masuk Riwayat Transaksi/Mutasi dan discroll secara perlahan ke bawah sampai melewati batas tanggal withdraw Anda kak

video wajib detail, dan jernih ya kak 🙂`,
  
  '#kalibrasi': `Cara untuk mengembalikan saldo ke dompet utama/kalibrasi:

- Masuk kembali ke dalam game dimana saldo terakhir berada
- Keluar / kembali ke halaman utama
- Refresh🔄
- Lalu tekan tombol kalibrasi 🔃 Letaknya ada di sini ya: https://prnt.sc/Iv0y9GAdNmDQ
- Terakhir, tunggu beberapa saat hingga saldo Anda terupdate ke dompet utama

Silahkan ikuti langkah-langkah nya sesuai yang kami arahkan ya kak 🙏 `,
  
  '#kalibrasi2': 'lakukan langkah kalibrasi dengan benar, sesuai arahan yang kami berikan kak. Tidak mungkin saldo tidak kembali jika sudah benar melakukan kalibrasinya kak. Jika saldo tidak kembali ke dompet utama, berarti kakak tidak melakukan kalibrasi dengan benar/tidak sesuai arahan kami 🙂 ',
  
  '#carawd': `BERIKUT LANGKAH-LANGKAH PENARIKAN / WITHDRAW :

- Klik ikon refresh di samping tampilan saldo akun
- Klik kalibrasi
- Klik garis 3 sebelah kiri di menu Home
- Klik menu Penarikan / Withdraw
- Masukkan nominal yang ingin di ajukan / withdraw
- Konfirmasi Password keamanan Withdraw
- Klik “OK / YA”

Silahkan menunggu karena withdraw akan di proses sesuai antrian, dan selamat atas kemenangannya 🙏🏻 `,

  '#carawd2': `pindahkan dulu saldonya ke dompet utama, dengan cara kalibrasi. Kemudian silakan ajukan withdrawnya ya, kak`,
  
  '#caradepoqr': `CARA DEPOSIT AUTO BANK / QRIS ( DIPROSES SECARA OTOMATIS )

1. Silakan pilih metode deposit Auto Bank 
2. Masukan nominal yang ingin dideposit
3. Klik tulisan "Deposit"
4. Pada halaman berikutnya scan / Download Barcode QRIS yang muncul
5. Silakan ditunggu 1-15 menit hingga deposit sukses dan saldo berada di dompet utama `,
  
  '#caradepo': `CARA DEPOSIT TRANSFER BANK 

1. Silakan pilih metode deposit Transfer Bank
2. Lalu pilih tujuan BANK yang ingin ditransfer
3. Isi nominal depositnya, kemudian klik "Deposit"
4. Setelah mengisi nominal lalu klik "Deposit" akan muncul nomor rekening tujuan kami, nominal deposit beserta 2 angka kode unik
5. Terakhir silahkan transfer deposit sesuai dengan kode unik yang tertera pada form deposit
6. Setelah melakukan transfer deposit silahkan klik deposit untuk mengajukan form deposit Anda. `,
  
  '#freeround': `FREEROUND Free Spin 5x bett 800
Khusus provider: Pragmatic Play, Pragmatic Play Pop, No Limit City, Cosmo Play, dan PG Soft

- Minimal deposit 20.000, Turnover minimal mencapai 8.000 (1x claim/hari)
- Minimal deposit 100.000, Turnover minimal mencapai 20.000 (dapat di claim setiap melakukan deposit Minimal 100.000)


* Setiap bonus yang telah di claim harus menyelesaikan turnover di provider game sesuai yang sudah di pilih di awal setelah bett gratis selesai dan bisa di selesaikan di bett berapapun, setelah turnover selesai baru bisa berpindah ke provider game lainnya.

Cara claim Bonus :
- Klik menu DEPOSIT
- Klik banner bonus FREE ROUND 5X yang diinginkan
- Masukkan nominal deposit sesuai yang diinginkan (Minimal 20.000 & 100.000) lalu SUBMIT
- Wajib transfer nominal sesuai dengan kode unik yang tertera di formulir deposit. `,

  '#freeround2': 'bonus 5x Free Spin sudah terhitung otomatis dari spin 1-5 sejak Anda masuk dan memainkan game dari promosi yang Anda claim, kak',
  
  '#artifreeround': `Bonus Free Round 5x adalah bonus yang di berikan dalam bentuk GRATIS 5x bett / spin di
Bett 800 ( BUKAN FREE SPIN / SCATTER) dan hanya berlaku di provider tertentu yang
dapat diclaim dengan syarat menyelesaikan TO yang sudah ditentukan. `,
  
  '#tutorparlay': `Memasang taruhan parlay (Mix Parlay) adalah menggabungkan beberapa pilihan pertandingan (minimal 3 tim) ke dalam satu tiket taruhan

1. Pilih Pertandingan: Masuk ke menu "Sportsbook" (Olahraga) dan pilih cabang olahraga yang Anda inginkan (misalnya sepak bola.
2. Kumpulkan Pilihan: Pilih minimal 3 tim atau lebih. Anda bisa memilih berbagai jenis taruhan seperti Handicap, Over/Under, atau 1x2.
3. Masuk ke Slip Taruhan: Semua tim yang Anda pilih otomatis akan masuk ke menu Betslip (Slip Taruhan).
4. Pilih Opsi Parlay: Pada slip tersebut, ubah jenis taruhan menjadi Mix Parlay atau Parlay.
5. Masukkan Nominal: Tentukan jumlah taruhan (stake) Anda. Sistem secara otomatis akan mengalikan odds (perkalian kemenangan) dari semua pertandingan yang Anda pilih.
6. Konfirmasi: Periksa kembali pilihan Anda, lalu klik "Pasang Taruhan" atau "Place Bet". `,
  
  '#tutortogellotwin': `cara memasang togel di provider Lotwin

Lotwin:
-Pilih togel dan provider Lotwin
-Contoh provider Aquarius
-Pilih tipe 4D/3D/2D, Taruhan Cepat, Bolak-Balik, Bolak Balik Full Set, 2D Cepat, Set 4D, Colok Bebas, Colok Bebas 2D, Colok Naga, Colok Jitu, Tengah, Dasar, 50-50, 50-50 2D, Shio, Silang, Kembang, Kombinasi
-Masukan kombinasi angka pada kolom yang tersedia
-Masukan nominalnya, contoh 1 untuk bettingan 1.000, dan seterusnya kak
-Klik Submit`,
  
  '#tutortogelnext4d': `cara memasang togel di provider Next4D

Next4D:
-Pilih togel dan provider Next4D
-Contoh provider HKLive Draw Day
-Pilih tipe Discount, Bet Full, Bet BB
-Masukan kombinasi angka Anda pada kolom yang tersedia kak
-Masukan nominalnya, contoh 1 untuk bettingan 1.000, dan seterusnya kak
-Klik Kirim `,
  
  '#adalagi': 'ada lagi kendala yang bisa kami bantu kak? 🙂 ',
  
  '#artiparlay': `-Mix Parlay adalah salah satu fitur dari permainan judi bola (sports) dengan menebak
minimal 3 tim secara langsung.
-Kemenangan terhitung SAH jika semua tim yang dipasang menang dalam 1 bill / struk
parlay yang kakak pasang. 
-Untuk mengecek taruhan yang sedang berjalan, bisa dicek di
dalam menu OUTSTANDING atau lihat di bagian kiri bawah dari tampilan layar taruhan.
-Jika terdapat salah satu pasangan kakak kalah dalam bill tersebut maka taruhan
dianggap kalah.
-Adapun taruhan yang bisa dimainkan di dalam permainan MIX PARLAY berupa: (HDP,
Over/Under, 1x2, Tebak skor, Ganjil Genap, Total Skor, Gol pertama / terakhir). 
-Berlaku untuk permainan yang sudah berjalan ataupun babak pertama saja. `,
  
  '#baca': 'jika kaka tidak membaca pesan kami terlebih dahulu, maka kakak tidak akan mengerti. Mohon dibaca dan dipahami pesan di atas ya kak😊 ',
  
  '#baca2': 'silahkan dibaca dan dipahami yang sudah kami jelaskan ya kak🙂',
  
  '#baca3': 'sialakan dibaca kembali penjelasan yang telah kami berikan sebelumnya ya, kak',
  
  '#baca4': 'silahkan dibaca terlebih dahulu dan dipahami informasi yang  kami berikan di atas ya kak',

  '#baca5': 'biasakan diri Anda untuk membaca dan memahami terlebih dahulu penjelasan yang kami sampaikan kak. Tolong jangan malas membaca ya, kak',
  
  '#bacasyaratreset': 'biasakan untuk membaca informasi yang kami berikan hingga selesai terlebih dahulu, lalu dipahami, kemudian difikirkan apakah sudah memenuhi persyaratan / belum kak. Jangan malas untuk membaca ya kak 🙂 ',
  
  '#beritadepo': 'Kami tidak pernah menyarankan kakak untuk transfer menggunakan keterangan (berita transfer) ya kak, untuk kali ini akan kami bantu proseskan depositnya. Tapi, jika ke depannya kakak masih transfer menggunakan keterangan maka deposit akan kami hanguskan  dan user ID anda akan di-banned, mohon untuk tidak melanggar dan terima kasih atas pengertiannya',
  
  '#beritadepo2': 'setelah kami cek Anda menggunakan kode berita pada transfer tersebut ya kak. Kami sangat melarang transfer deposit menggunakan kode berita kak. Deposit belum dapat langsung kami proses sekarang dan masih dalam pengecekan ya kak, untuk ke depannya silakan lakukan deposit melalui AUTO BANK/QRIS yang ada di menu deposit kami ya kak🙂',

  '#beritadepo3': 'mohon maaf depositnya memang tidak bisa kami proses karena berbeda nama rekening serta mengisi kode berita ya kak. Ke depannya deposit AUTO BANK / QRIS saja yang lebih cepat dan bisa dari beda nama rekening ya kak🙂',

  '#beritadepo4': 'tetap tidak bisa kami proses depositnya karena Anda transfer dari beda nama rekening dan mengisi kode berita ya kak ^^ ke depannya deposit AUTO BANK / QRIS saja yang lebih cepat dan bisa dari beda nama rekening ya kak🙂',
  
  '#kodeunik': `jika ingin diproses dan dicek dengan cepat depositnya, biasakan transfer sesuai nominal yang muncul pada formular deposit ya, kak 🙂
Contoh: jika yang muncul 50.058 maka transfer juga sesuai nominal tersebut kak `,
  
  '#norekdepo': `Cara mengetahui nomor rekening deposit di website kami:

-Pilih menu Deposit di halaman utama
-Pilih metode deposit Transfer Bank
-Pilih BNI/BCA/BRI/MANDIRI
-Masukan nominal depositnya
-Klik Deposit
-Nanti akan muncul nomor rekening deposit di website kami ya kak

Jangan lupa menyertakan kode unik saat melakukan transfer depositnya ya kak
Contoh kode unik :
Jika tertera di form deposit 50.012
kakak harus transfer 50.012 juga kakak, bukan hanya 50.000 saja 🙂.

Terima kasih 🙏🏻 `,
  
  '#norekgakedaftar': 'nomor rekening yang kakak berikan tidak terdaftar di situs kami kak. Tolong berikan nomor rekening yang benarnya ya, kak 🙂 ',
  
  '#norekbaru': 'tolong kirimkan nomor rekening BANK/EWALLET terbarunya, agar dapat kami cek terlebih dahulu kak 🙂 ',
  
  '#clearcache': `wajib menggunakan browser Google Chrome dan hapus Cache browesrnya dengan cara di bawah ini kak:

- Klik titik 3 di pojok kanan atas browser Google Chrome
- Pilih "Hapus data penjelajahan"
- Pilih "Opsi lainnya"
- Pada bagian "Rentang Waktu" pilih "Semua"
- Ceklis saja bagian "Gambar dan file cache" yang lain tidak perlu ya kak
- Terakhir pilih "Hapus data"

silakan dicoba, dan pastikan juga jaringan yang Anda gunakan itu stabil serta lancar ya kak 🙂 `,
  
  '#clearcache2': `silahkan di coba ikuti Langkah-langkah berikut ini kak :  

1. Pastikan semua tab/game yang sedang terbuka sudah benar-benar ditutup (close all tabs).

2. Lakukan clear cache dan cookies pada browser/perangkat yang digunakan.

3. Logout dari akun, kemudian login kembali.

4. Pastikan menggunakan jaringan internet yang stabil.

5. Setelah itu, silakan coba akses kembali game yang mengalami kendala.`,
  '#dompetutama': 'saldo kakak sudah berada di dompet utama ya, silakan direfresh dan dicek kembali kak ^^ ',
  
  '#bonusapk': `cara claim bonus EXP VIP:

- Download "Web APP" kami dari halaman browser. Letaknya di sini: https://prnt.sc/dZIIlawYab6u
- Setelah didownload, aplikasi akan otomatis terinstall di handphone Anda kak
- Buka aplikasinya yang sudah terinstall otomatis, lalu login
- Cek bagian "Bonus Saya"
- Lalu ke "Riwayat VIP Yang Ditukarkan"
- Nanti akan muncul bonus EXP VIP yang sudah otomatis masuk dan terhitung ke dalam EXP VIP Anda kak. Contohnya seperti ini kak: https://prnt.sc/Jf-_7nadaP9K `,
  
  '#NLC': 'setelah kami cek, Anda  mengambil Promosi Spin Gratis No Limit City ya kak. Silakan bermain di provider No Limit CIty pada bett 800 dan selesaikan TO/TurnOver dari promosi yang Anda ambil kak ',
  
  '#PP': 'setelah kami cek, Anda  mengambil Promosi Spin Gratis Pragmatic Play ya kak. Silakan bermain di provider Pragmatic Play pada bett 800 dan selesaikan TO/TurnOver dari promosi yang Anda ambil kak  ',
  
  '#FATPANDA': 'setelah kami cek, Anda  mengambil Promosi Spin Gratis Pragmatic Play POP ya kak. Silakan bermain di provider Pragmatic Play POP pada bett 800 dan selesaikan TO/TurnOver dari promosi yang Anda ambil kak ',
  
  '#PG': 'setelah kami cek, Anda  mengambil Promosi Spin Gratis PG Soft ya kak. Silakan bermain di provider PG Soft pada bett 800 dan selesaikan TO/TurnOver dari promosi yang Anda ambil kak   ',
  
  '#COSMO': 'setelah kami cek, Anda  mengambil Promosi Spin Gratis Cosmo Play ya kak. Silakan bermain di provider Cosmo Play pada bett 800 dan selesaikan TO/TurnOver dari promosi yang Anda ambil kak ',
  
  '#donepromo': 'promo yang kakak claim sudah ter-unlock ya kak, silakan re-login/log out lalu login kembali ya kak🙂 ',
  
  '#edc': 'Jika kaka deposit melalui mesin EDC/WBNK maka kami akan proses setelah 1x24 jam ya ka. Silakan kembali lagi setelah 1x24 jam, dengan mengirimkan kembali screenshot bukti transfernya ya kak 🙂 ',
  
  '#estimasi1': 'kami belum bisa memastikan untuk estimasinya kak, silakan ditunggu dan cek secara berkala untuk dapat mengetahui jika sudah normal kembali ya kak',
  
  '#estimasi2': 'untuk estimasi waktunya belum dapat kami pastikan ya kak, silahkan ditunggu saja dan dicek secara berkala🙂 ',
  
  '#estimasireset': 'mohon ditunggu ya kak, selama proses reset akun jangan dimainkan saldonya kak. Estimasi peresetan akun sekitar 10 menit / lebih daripada itu ya kak, mohon ditunggu kabar terbaru dari kami / kakak bisa menghubungi HUMAS kami di Whatsapp / Telegram untuk mengetahui proses reset akun yang sedang berlangsung 🙂 ',
  
  '#akunterbatas': `jika akun kakak dibatasi itu karena kakak memasukkan ID/PASSWORD/CAPTCHA yang tidak sesuai secara terus-menerus ya kak 🙂
silahkan diingat kembali ID/PASSWORD yang kakak gunakan, dan masukan CAPTCHA yang muncul dengan benar setelah 24 jam ke depan  kak `,
  
  '#daftarbaru': `untuk membuat/mendaftarkan akun baru, kakak bisa pergi ke menu "Daftar" ya kak 🙂
Letaknya ada di sini kak: https://prnt.sc/A1EE_g3C10x6 `,
  
  '#followup1': 'untuk kendala tersebut sudah kami bantu follow up ya kak, mohon bersbar menunggu dalam 1x24 jam ke depan dan dicek secara berkala kak ',
  
  '#followup2': 'mohon bersabar menunggu ya kak, karena memang masih dalam proses pengecekan lebih lanjut',
  
  '#followup3': 'untuk kendalanya sudah kami follow up kembali, untuk dilakukan pengecekan kembali ya kak. Akan kami pastikan kendalanya terselesaikan kak ',
  
  '#followup4': 'baik kakak, untuk kendala tersebut masih dalam proses pengecekan kembali ya kak. Mohon maaf atas keterlambatannya kak, akan kami follow up kembali hingga kendalanya terselesaikan ya kak 🙂 ',
  
  '#maafkendala': 'mohon maaf atas ketidaknyamanannya dan kendala yang terjadi kak 🙏😊 ',
  
  '#kendalamembaca': 'jika memiliki kendala dalam hal membaca, mintalah bantuan orang lain untuk membacakan dan menjelaskannya informasi yang kami sampaikan kepada Anda ya kak ',
  
  '#followuptanpabukti': 'silahkan ditunggu saja hingga saldo masuk, karena kami tidak dapat membantu follow up jika tidak ada bukti transaksi secara detail ya kak, terima kasih 🙂 ',
  
  '#capca': `-masukan captcha yang muncul dengan benar

-perhatikan besar kecilnya huruf yang muncul

-perhatikan juga nomor yang muncul

-jika masih salah, tekan refresh di sebelah captcha untuk mengganti captcha yang baru dan masukkan kembali dengan benar

Selamat mencoba, semoga berhasil kak🙏🏻😊 `,
  
  '#tambahrek': 'tidak bisa untuk menambahkan rekening ya kak, 1 akun hanya 1 data rekening BANK/Ewallet saja kak😊 ',
  
  '#ewalletprem': 'silakan dipremiumkan terlebih dahulu ewallet yang Anda gunakan ya kak, agar mendapatkan limit bulanan yang lebih besar daripada ewallet yang belum premium 😊',

  '#ewalletprem2': 'withdraw terkendala karena ewallet yang Anda gunakan belum premium kak, segera premiumkan agar dapat kami lanjutkan proses withdrawnya ya, kak😊',
  
  '#bahas': 'mohon maaf kakak kami tidak mengerti apa yang kakak maksud 😊 ',
  
  '#bahas2': `maaf, kami hanya melayani chat seputar kendala deposit, withdraw, atau kendala di website kami ya, kak `,
  
  '#bahas3': 'mohon gunakan kosakata dan tatanan huruf yang benar agar dapat dimengerti kak ^^ ',
  
  '#wdantri1': 'Untuk proses withdraw sedang dalam antrian ya kakak, silahkan untuk ditunggu dan dicek secara berkala pada rekening E-WALLET / BANK yang kakak gunakan ya 😊',
  
  '#wdantri2': 'semua akan kami proses sesuai antrian ya kakak, silahkan untuk ditunggu saja. Terima kasih kak :)',
  
  '#wdantri3': 'Baik kakak, mohon kesabarannya untuk menugggu ya kak. Segera kami proses sesuai dengan antrian ya kak, silakan ditunggu hingga status withdraw sukses dan saldo masuk ke rekeningnya. Terimakasih 😊🙏',
  
  '#wdantri4': 'kami informasikan untuk saat ini proses withdraw kami sedang sangat-sangat ramai&padat ya kak🙏 namun semua withdraw juga sedang dalam proses sesuai antrian ya kak🥰 kami mohon kerjasama dan kesabarannya menunggu proses withdrawnya hingga sukses ya kak🥰 withdraw berapapun pasti kami bayar💸💸💸',
  
  '#wdantri5': 'mohon untuk ditunggu dan dicek secara berkala proses withdrawnya hingga sukses ya kak :) withdraw berapapun pasti kami bayar💸💸💸',

  '#wdantri6': 'withdraw Anda akan segera kami proses, mohon untuk menunggu dan cek secara berkala pada EWALLET/BANK yang digunakan kak😉',
  
  '#wddone': `withdraw Anda sudah sukses dan berhasil kami proses ya kak🥰 silakan dicek & refresh pada EWALLET/M-Banking yang Anda gunakan kak😉

jangan lupa ajak teman-temannya bermain di situs kami ya kak🥰😍 Withdraw berapapun pasti dibayar💸💸💸`,
  
  '#wdcutoff': `Mohon maaf kakak, saat ini Withdraw BANK tujuan BRI & MANDIRI sedang memasuki waktu Cut Off/jam offline transaksi antar BANK dari pihak BANK terkait. Estimasi waktu pukul 04.00 WIB akan normal kembali ya, kak :) Jika sudah melewati jam cut off/offline maka transaksi kakak akan segera kami proses.
Terima kasih atas pengertiannya, kak. 🙏🏻`,
  
  '#wdgagalotomatis': `untuk kendala withdraw ditolak otomatis oleh sistem, sedang dalam pengecekan tim kami ya kak 🙂 kami sarankan untuk mengajukan ulang nanti pagi pukul 04:00 setelah normal ya kak. Mohon maaf atas kendala yang terjadi, dan terima kasih sudah mau mengerti penjelasan kami kak🙏`,
  
  '#wdbcamt': `untuk saat ini Withdraw akan diproseskan sesuai antrian ya kak, namun ada keterlambatan dikarenakan saat ini BANK yang digunakan untuk melakukan proses transfer Withdraw yaitu BANK BCA sedang dalam pemeliharaan sistem dari pihak BANK BCA-nya langsung.
Kami mohon kesabarannya dan menunggu untuk proses Withdraw nya ya, kak ^^`,
  
  '#mindepowd': `Untuk Deposit & Minimal Deposit ada 2 Metode pilihan :
- Auto Bank/QRIS
- Transfer Bank

Syarat & Ketentuan
- Untuk tujuan Deposit AUTO BANK / QRIS minimal Deposit 10.000
- Untuk tujuan Deposit TRANSFER BANK minimal Deposit 20.000

Untuk penarikan/withdraw
- Minimal saldo yang bisa diwithdraw sebesar 10.000`,
  
  '#kasar': 'sebaiknya gunakan kata yang pantas dan baik yah kaka. karena setiap kata yang terucap itu adalah doa. coba kaka berkata yang baik. semoga saja kaka kedepannya akan mendapat kemenangan yang luar biasa yah kak. ',

  '#kasar2': 'Kami mohon kerja samanya ya kakak untuk tidak menggunakan kata-kata kasar atau tidak pantas sehingga kami dapat memberikan pelayanan terbaik untuk Anda kak ',

  '#kasar3': 'Kami menyarankan dan mohon kerja sama kakak untuk tidak menggunakan kata-kata kasar atau tidak pantas, sehingga kami dapat memberikan pelayanan terbaik untuk Anda ya, kak 😊 ',

  '#marah': `Mohon maaf kak, kami hanya operator yang menghubungkan kaka main di Provider GAME.
Untuk menang atau kalah itu semua di luar kuasa kami, kami doakan semoga kaka beruntung / hoki di permainan berikutnya ya kak 😊🙏🏻 `,

  '#kasar4': 'tenang saja ya kak, Anda tidak perlu menggunakan kata-kata kasar ^^ karena sejatinya perkataan kasar Anda tidak akan bisa memberikan kemenangan kepada Anda ya kak :)',

  '#kasar5': 'jika Anda mengalammi kekalahan, kami menyarankan untuk tidak emosi dan menggunakan kata-kata kasar ya kak ^^ karena menang/kalah itu tergantung dari hoki Anda sendiri kak, tetap semangat dan semoga mendapatkan kemenangan di permainan berikutnya kak :)',

  '#vip': `untuk mengclaim lencana VIP kakak harus menyelesaiakan XP yang sudah di tentukan ya kak.
masing masing lencana memiliki bonus yang berbeda bergantung tingkat lencana saat ini yang kakak capai ya kak^^

Aturan
XP Multiplier :
XP Slot : Turnover x 0,1%
Example = Slot Turnover (1,000,000) x 0,1% = 1,000 XP

XP Untuk Setiap VIP Level :
Iron
0 - 3,000 XP
Copper
3,000 - 6,000 XP
Bronze
6,000 - 12,000 XP
Silver
12,000 - 24,000 XP
Gold
24,000 - 48,000 XP
Platinum
48,000 - 96,000 XP
Emerald
96,000 - 192,000 XP
Aquamarine
192,000 - 384,000 XP
Ruby
384,000 - 768,000 XP
Diamond
768,000 - 1,536,000 X`,

  '#vip2': `Pemain VIP dapat menikmati hadiah berdasarkan progres XP, termasuk :

• Putaran Gratis

• Hadiah Uang - Bonus tunai

* Batas Waktu Klaim Hadiah : Hadiah harus diklaim dalam waktu 7 hari setelah setiap musim VIP berakhir. Hadiah yang kedaluwarsa tidak dapat diklaim.

* Batas Waktu Penggunaan Putaran Gratis : Hadiah harus digunakan dalam waktu 7 hari. Hadiah yang kedaluwarsa tidak dapat digunakan.

* Catatan: Untuk Free Spin dari Pragmatic Play, masa berlaku adalah 30 hari setelah diklaim. Silakan merujuk pada tanggal kedaluwarsa yang tertera`,

  '#vip3': `Hanya perputaran permainan dari penyedia berikut yang akan dihitung untuk perhitungan VIP XP Anda. Daftar ini dapat diperbarui dari waktu ke waktu untuk memastikan pengalaman pengguna terbaik.

Pragmatic Play
PG Soft
Cosmo Play
Fat Panda
FastSpin
Habanero
NetEnt
No Limit City
Red Tiger
5G Gaming
Relax Gaming
Playstar
Naga Games
Advant Play
Big Time Gaming
BESOFT
FunTa Gaming
Playtech
Hacksaw
Evoplay
568Win
Spadegaming
GamePlay
CQ9 Slot`,

  '#vipclaim': `Bagaimana Cara Klaim Hadiah?

1. Periksa Progres VIP Anda : Kunjungi Halaman VIP untuk melihat level XP Anda saat ini.
2. Buka Hadiah : Capai puncak setiap tingkatan untuk mengklaim bonus eksklusif.
3. Klaim Hadiah Anda :
• Bonus akan tersedia untuk klaim manual di Halaman VIP.
• Atau, kunjungi Halaman Bonus untuk melihat dan mengklaim hadiah yang telah dibuka.`,

  '#vipdelay': 'untuk bonus VIP yang masih dalam proses silahkan untuk menunggu sambil bermain ya kaka untuk bonus akan di berikan disaat kaka sedang bermain ya kaka sebelum mendapatkan bonusnya akan ada notifukasi khusunya ya kaka',

  '#vipdelay2': 'semua proses claim hadiah lencana VIP saat ini sedang ada delay ya kakak, dan kendala tersebut sedang dalam penanganan lebih lanjut kak. Silakan bisa cek secara berkala, untuk estimasi belum bisa dipastikan dikarenakan langsung dari sistem ya kak 🙂 mohon maaf atas ketidak nyamanannya ya kak 🙂🙏',

  '#vipdelay3': 'untuk claim bonus VIP yang masih tahap proses, silakan ditunggu dan cek secara berkala ya, kak. Karena masih dalam tahap pengecekan lebih lanjut. Terima kasih :)',

  '#vipmt': 'fitur VIP masih dalam maintenance hingga waktu yang belum dapat kami pastikan kapan selesainya ya kak. Jadi, untuk sementara waktu tidak ada fitur VIP kak🙏',

  '#wdcekmutasi': 'untuk kendala withdraw pada ID tersebut, setelah kami cek bahwa withdraw tersebut sudah kami transfer namun terjadi kegagalan dari pihak BANK/Ewallet terkait yang kakak gunakan ya kak, dan untuk saldo pada BANK Withdraw kami telah terpotong meskipun transaksinya gagal ya kak. Mohon ditunggu dalam 1 x 24 jam ke depan (estimasi Waktu paling cepat) atau dalam 7 x 24 jam ke depan (estimasi Waktu paling lambatnya) ',

  '#alasanreset': 'bisa berikan alasan mengapa ingin mengubah data rekening withdrawnya kak? 🙂 ',

  '#refferal': `Bonus referral dibagikan setiap hari Selasa - Rabu paling lambat pukul 23:00 WIB.
minimal memiliki 5 member aktif dalam 1 minggu, dan TO minimal -2,5 juta  dalam 1 minggu ya kak`,

  '#saldogacukup': `silahkan kakak tekan icon refresh yang berada di samping kanan saldonya ya kak ^^
Contohnya seperti ini ya kak: https://prnt.sc/t7OErtlY0yGH`,

  '#depopulsa': 'Mohon maaf kak, untuk deposit via pulsa tidak tersedia saat ini di situs kami ya kak. Silakan deposit ke BANK/QRIS kami pada menu deposit, dan jangan lupa untuk deposit sesuai NOMINAL yang muncul di form depositnya ya kak 🙂 ',

  '#artiTO': 'TurnOver adalah Total taruhan dari bettingan yang kakak pasang selama kakak bermain . Contoh : misalkan kakak bermain di salah satu game, dan memasang bett 1000 rupiah, lalu kakak memasang/melakukan betting sebanyak 100x putaran maka total TurnOver yang sudah kakak pasang adalah 1000 x 100 = 100.000 , jadi TurnOver yang sudah kakak capai adalah 100.000 rupiah 😊 ',

  '#pusatreset': `Halo kakak,

Terkait kendala lupa password, silakan gunakan fitur Lupa Password yang tersedia di beranda situs kami.

Namun, apabila email yang terhubung dengan ID akun sudah tidak aktif atau Anda juga lupa email yang terdaftar, Anda dapat mengajukan reset password dengan menghubungi tim kami melalui tautan berikut:

Link Pusat Reset Password:

https://widget.customersupportdesk.ai/chat?workspaceId=ZDdlZjE1MDYtYmZmMy00MGYxLTg4MTctYTZhODQ4MjQ1YTk1LjAxYTAyM2YwLTBmMzUtNzc2ZS05ZTFhLTQ4NWYwZWFjMmZhYw`,

  '#ssrek': 'silakan kirimkan screenshot yang menampilkan nama & nomor rekening BANK/Ewallet pada apikasi BANK/Ewallet-nya kak',

  '#cancelqr': `silakan tekan "Batal" pada halaman deposit QRISnya kak 🙂
Contohnya seperti ini kak: https://prnt.sc/wTRiAAMr8_76`,

  '#namapengirim': 'tolong sebutkan nama pengirimnya, agar dapat kami cek kak',

  '#qrisdouble': 'barcode QRIS hanya untuk 1x transaksi kak. Jika Anda menggunakan 1 barcode untuk 2x transaksi, maka hanya transaksi pertama yang sukses, dan transaksi kedua tidak akan sukses. Saldo akan tetap terpotong, dan akan kembali ke EWALLET/BANK yang Anda gunakan',


};

// 1. FITUR TAMBAH HASHTAG BARU
bot.command('add', async (ctx) => {
  try {
    const args = ctx.message.text.split(' ').slice(1);
    const input = args.join(' ').trim();
    if (!input) return ctx.reply('⚠️ Format: /add #hashtagbaru');

    let newTag = input.startsWith('#') ? input : `#${input}`;

    await ctx.reply('⏳ Sedang menyimpan...');

    // Ambil data hashtag (Aman untuk Array lokal maupun Objek GitHub)
    const res = await loadHashtags();
    let hashtags = [];
    let sha = null;

    if (Array.isArray(res)) {
      hashtags = res;
    } else if (res && res.hashtags) {
      hashtags = res.hashtags;
      sha = res.sha;
    }

    if (hashtags.some(tag => tag.toLowerCase() === newTag.toLowerCase())) {
      return ctx.reply(`⚠️ Hashtag ${newTag} udah ada!`);
    }

    hashtags.push(newTag);

    // Simpan data
    await saveHashtags(hashtags, sha);
    return ctx.reply(`✅ Berhasil menambahkan ${newTag}!`);
  } catch (err) {
    console.error('❌ Error di /add:', err.message);
    return ctx.reply('❌ Gagal menambahkan hashtag. Terjadi kesalahan.');
  }
});

// 📌 FITUR CARI HASHTAG & RESPONS PESAN
bot.on('text', async (ctx, next) => {
  try {
    const text = ctx.message.text.trim();

    // Abaikan perintah sistem utama biar gak dibaca sebagai hashtag!
    if (text.startsWith('/start') || text.startsWith('/list') || text.startsWith('/add')) {
      return next();
    }

    const notRegisteredMsg = 'Hashtag tidak terdaftar, silakan lihat #list terlebih dahulu';

    // Normalisasi teks agar selalu berawalan '#' (support /, #, maupun polos tanpa simbol)
    let cleanTag = text;
    if (cleanTag.startsWith('/')) {
      cleanTag = '#' + cleanTag.slice(1);
    } else if (!cleanTag.startsWith('#')) {
      cleanTag = '#' + cleanTag;
    }

    // 1. CEK DULU: Apakah ada isi pesan di objek responses (Case-Insensitive)
    if (typeof responses !== 'undefined' && responses) {
      const foundKey = Object.keys(responses).find(
        (key) => key.toLowerCase() === cleanTag.toLowerCase()
      );

      if (foundKey && responses[foundKey]) {
        return ctx.reply(responses[foundKey]);
      }
    }

    // 2. JIKA TIDAK ADA RESPONS: Cek hashtags.json & pencarian list hashtag
    const rawData = await loadHashtags();
    const hashtags = Array.isArray(rawData)
      ? rawData
      : (rawData && Array.isArray(rawData.hashtags) ? rawData.hashtags : []);

    const hasExactInJson = hashtags.some(
      tag => (tag.startsWith('#') ? tag : `#${tag}`).toLowerCase() === cleanTag.toLowerCase()
    );

    if (hasExactInJson) {
      return ctx.reply(notRegisteredMsg);
    }

    if (text.startsWith('/') || text.startsWith('#')) {
      const keyword = text.replace(/^[/#]/, '').toLowerCase();
      if (!keyword) return ctx.reply(notRegisteredMsg);

      const matches = hashtags.filter(tag =>
        tag.replace(/^#/, '').toLowerCase().startsWith(keyword)
      );

      if (matches.length > 0) {
        return ctx.reply(`🔍 Pilihan Hashtag untuk "${keyword}":\n\n${matches.join(', ')}`);
      }
    }

    // 3. Jika tetap tidak terdaftar (baik pakai /, #, maupun polos)
    return ctx.reply(notRegisteredMsg);
  } catch (err) {
    console.error('❌ Error di text handler:', err.message);
  }
});

// Command /start
bot.start((ctx) => {
  ctx.reply('Butuh bantuan hashtag? Ketik /list ya ^^.\nDibuat oleh @shllwGrave 🗿');
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function sendLongHtmlMessage(ctx, text, chunkSize = 3800) {
  if (text.length <= chunkSize) {
    return ctx.reply(text, { parse_mode: 'HTML' });
  }

  const lines = text.split('\n');
  let current = '';

  for (const line of lines) {
    const candidate = current ? `${current}\n${line}` : line;
    if (candidate.length > chunkSize) {
      if (current) {
        await ctx.reply(current, { parse_mode: 'HTML' });
      }
      current = line;
    } else {
      current = candidate;
    }
  }

  if (current) {
    await ctx.reply(current, { parse_mode: 'HTML' });
  }
}

bot.command('list', async (ctx) => {
  try {
    const allHashtags = Object.keys(responses);

    // 1. Inisialisasi Kategori
    const grouped = {
      cek: [], riwayat: [], reset: [], promo: [], vip: [],
      rollingan: [], deposit: [], withdraw: [], estimasi: [],
      clear: [], baca: [], bahas: [], followup: [], kasar: [],
      kalibrasi: [], tutorial: [], berita: [], saldo: [], lainnya: []
    };

    // 2. Label Tampilan Kategori
    const labels = {
      cek: "🔍 Cek & Kendala",
      riwayat: "📜 Riwayat",
      reset: "🔑 Reset Account & Password",
      promo: "🎁 Promo",
      vip: "👑 VIP",
      rollingan: "🎰 Rollingan & Freeround",
      deposit: "💳 Deposit & QRIS",
      withdraw: "💸 Withdraw & Transaksi",
      estimasi: "⏳ Estimasi",
      clear: "🧹 Clear Cache",
      baca: "📖 Baca",
      bahas: "💬 Bahas",
      followup: "🔄 Follow Up",
      kasar: "⚠️ Kata Kasar & Marah",
      kalibrasi: "⚙️ Kalibrasi",
      tutorial: "📚 Tutorial & Cara",
      berita: "‼️ Berita",
      saldo: "💰 Saldo",
      lainnya: "📌 Lainnya"
    };

    // 3. Kelompokkan Hashtag
    allHashtags.forEach(tag => {
      const t = tag.toLowerCase();
      if (t.includes('cek') || t.includes('detail') || t.includes('kendala')) { grouped.cek.push(tag); }
      else if (t.includes('riwayat') || t.includes('rekam')) { grouped.riwayat.push(tag); }
      else if (t.includes('reset') || t.includes('pass')  || t.includes('pw')) { grouped.reset.push(tag); }
      else if (t.includes('promo') || t.includes('selesai')) { grouped.promo.push(tag); }
      else if (t.includes('vip')) { grouped.vip.push(tag); }
      else if (t.includes('rollingan') || t.includes('cashback') || t.includes('free') || t.includes('round')) { grouped.rollingan.push(tag); }
      else if (t.includes('qris') || t.includes('bukti') || t.includes('depo')) { grouped.deposit.push(tag); }
      else if (t.includes('wd') || t.includes('format') || t.includes('limit') || t.includes('invalid') || t.includes('selamat')) { grouped.withdraw.push(tag); }
      else if (t.includes('estimasi')) { grouped.estimasi.push(tag); }
      else if (t.includes('clear')) { grouped.clear.push(tag); }
      else if (t.includes('baca')) { grouped.baca.push(tag); }
      else if (t.includes('bahas')) { grouped.bahas.push(tag); }
      else if (t.includes('followup')) { grouped.followup.push(tag); }
      else if (t.includes('kasar') || t.includes('marah')) { grouped.kasar.push(tag); }
      else if (t.includes('kalibrasi')) { grouped.kalibrasi.push(tag); }
      else if (t.includes('berita')) { grouped.berita.push(tag); }
      else if (t.includes('saldo') || t.includes('saldohilang')) { grouped.saldo.push(tag); }
      else if (t.includes('tutor') || t.includes('tutorial') || t.includes('cara')) { grouped.tutorial.push(tag); }
      else { grouped.lainnya.push(tag); }
    });

    // 4. Susun Format Pesan (Dengan Koma & Pindah Baris)
    let message = '<b>Daftar Hashtag Tersedia:</b>\n\n';
    for (const [key, tags] of Object.entries(grouped)) {
      if (tags.length > 0) {
        // Urutkan A-Z
        const sortedTags = tags.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));

        const labelText = escapeHtml(labels[key] || key);
        const formattedTags = sortedTags
          .map(tag => escapeHtml(`#${String(tag).replace(/^#+/, '')}`))
          .join(', ');
        message += `<b>${labelText}</b>\n${formattedTags}\n\n`;
      }
    }
    message += 'Ketik #namahashtag atau /namahashtag yang ada di list agar muncul isinya ya 😁';

    // 5. Kirim Pesan ke Telegram (otomatis dipecah jika > 4096 karakter)
    await sendLongHtmlMessage(ctx, message);
  } catch (error) {
    console.error('Error pada command /list:', error);
    await ctx.reply(`Gagal mengambil daftar hashtag. (${error.message})`);
  }
});

// Web Server
app.get('/', (req, res) => {
  res.send('Bot Telegram Aktif!');
});

bot.launch()
  .then(() => console.log('Bot berhasil aktif!'))
  .catch((err) => console.error('Gagal menjalankan bot:', err));

app.listen(port, () => {
  console.log(`Server berjalan di port ${port}`);
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
