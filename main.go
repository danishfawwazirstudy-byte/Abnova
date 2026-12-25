package main

import (
	"bufio"
	"os"
	"strconv"
	"strings"
)

var input = bufio.NewReader(os.Stdin)

func bacaTeks(pesan string) string {
	print(pesan)
	teks, _ := input.ReadString('\n')
	return strings.TrimSpace(teks)
}

func bacaAngka(pesan string) int {
	for {
		teks := bacaTeks(pesan)
		angka, err := strconv.Atoi(teks)

		if err == nil {
			return angka
		}

		println("Masukkan angka yang valid!")
	}
}

// Menggunakan rune sebagai pengganti tipe char.
func bacaKarakter(pesan string) rune {
	for {
		teks := bacaTeks(pesan)

		for _, karakter := range teks {
			return karakter
		}

		println("Inisial tidak boleh kosong!")
	}
}

func namaProduk(pilihan int) string {
	switch pilihan {
	case 1:
		return "Ajazz N07Z Gaming Mouse"
	case 2:
		return "Ajazz AK820 Gaming Keyboard"
	case 3:
		return "JBL Waterproof Bluetooth"
	case 4:
		return "SanDisk Flashdisk 64 GB"
	case 5:
		return "Buku Otodidak Coding"
	}

	return "Produk tidak ditemukan"
}

func hargaProduk(pilihan int) int {
	switch pilihan {
	case 1:
		return 199000
	case 2:
		return 600000
	case 3:
		return 555000
	case 4:
		return 150000
	case 5:
		return 67000
	}

	return 0
}

// Menggunakan float64 untuk persentase diskon.
func diskonProduk(pilihan int) float64 {
	switch pilihan {
	case 1:
		return 5.0
	case 2:
		return 10.0
	case 3:
		return 5.0
	default:
		return 0.0
	}
}

func main() {

	// ==========================================
	// 1. DATA PEMBELI DAN KERANJANG
	// ==========================================

	inisialPembeli := bacaKarakter("Masukkan inisial pembeli: ")

	qty1 := 0
	qty2 := 0
	qty3 := 0
	qty4 := 0
	qty5 := 0

	warna1 := ""
	warna2 := ""
	warna3 := ""

	println("\n==============================================")
	println("             E-COMMERCE SIMULATION")
	println("==============================================")
	println("Inisial pembeli:", string(inisialPembeli))

	// ==========================================
	// 2. PEMILIHAN PRODUK
	// ==========================================

	selesai := false

	// Perulangan dengan kondisi sebagai pengganti while.
	for selesai == false {

		println("\nDAFTAR PRODUK")
		println("1.", namaProduk(1), "| Rp", hargaProduk(1), "| Diskon:", diskonProduk(1), "%")
		println("2.", namaProduk(2), "| Rp", hargaProduk(2), "| Diskon:", diskonProduk(2), "%")
		println("3.", namaProduk(3), "| Rp", hargaProduk(3), "| Diskon:", diskonProduk(3), "%")
		println("4.", namaProduk(4), "| Rp", hargaProduk(4), "| Diskon:", diskonProduk(4), "%")
		println("5.", namaProduk(5), "| Rp", hargaProduk(5), "| Diskon:", diskonProduk(5), "%")
		println("0. Selesai memilih produk")

		pilihan := bacaAngka("\nPilih produk: ")

		if pilihan == 0 {

			totalItem := qty1 + qty2 + qty3 + qty4 + qty5

			if totalItem == 0 {
				println("Keranjang masih kosong!")
			} else {
				selesai = true
				println("Berhasil menyelesaikan pemilihan produk.")
			}

		} else if pilihan < 1 || pilihan > 5 {

			println("Pilihan produk tidak valid!")

		} else {

			// ==========================================
			// 3. PEMILIHAN WARNA
			// ==========================================

			if pilihan == 1 && qty1 == 0 {

				println("Pilihan warna: Black / White")
				warna1 = strings.ToLower(bacaTeks("Pilih warna: "))

				for warna1 != "black" && warna1 != "white" {
					println("Warna tidak tersedia!")
					warna1 = strings.ToLower(bacaTeks("Pilih Black / White: "))
				}

				if warna1 == "black" {
					warna1 = "Black"
				} else {
					warna1 = "White"
				}

			} else if pilihan == 2 && qty2 == 0 {

				println("Pilihan warna: Grey White / Black")
				warna2 = strings.ToLower(bacaTeks("Pilih warna: "))

				for warna2 != "grey-white" && warna2 != "black" {
					println("Warna tidak tersedia!")
					warna2 = strings.ToLower(bacaTeks("Pilih grey-white / black: "))
				}

				if warna2 == "grey-white" {
					warna2 = "Grey White"
				} else {
					warna2 = "Black"
				}

			} else if pilihan == 3 && qty3 == 0 {

				println("Pilihan warna: Merah / Biru")
				warna3 = strings.ToLower(bacaTeks("Pilih warna: "))

				for warna3 != "merah" && warna3 != "biru" {
					println("Warna tidak tersedia!")
					warna3 = strings.ToLower(bacaTeks("Pilih Merah / Biru: "))
				}

				if warna3 == "merah" {
					warna3 = "Merah"
				} else {
					warna3 = "Biru"
				}
			}

			// ==========================================
			// 4. JUMLAH PEMBELIAN
			// ==========================================

			jumlah := bacaAngka("Jumlah pembelian: ")

			for jumlah < 1 {
				println("Jumlah harus minimal 1!")
				jumlah = bacaAngka("Masukkan jumlah: ")
			}

			if pilihan == 1 {
				qty1 += jumlah
			} else if pilihan == 2 {
				qty2 += jumlah
			} else if pilihan == 3 {
				qty3 += jumlah
			} else if pilihan == 4 {
				qty4 += jumlah
			} else if pilihan == 5 {
				qty5 += jumlah
			}

			println("Produk berhasil ditambahkan!")
		}
	}

	// ==========================================
	// 5. SUBTOTAL DAN DISKON PRODUK
	// ==========================================

	harga1 := hargaProduk(1) * qty1
	harga2 := hargaProduk(2) * qty2
	harga3 := hargaProduk(3) * qty3
	harga4 := hargaProduk(4) * qty4
	harga5 := hargaProduk(5) * qty5

	subtotal := harga1 + harga2 + harga3 + harga4 + harga5

	// Konversi float64 digunakan dalam perhitungan diskon.
	diskon1 := int(float64(harga1) * diskonProduk(1) / 100)
	diskon2 := int(float64(harga2) * diskonProduk(2) / 100)
	diskon3 := int(float64(harga3) * diskonProduk(3) / 100)
	diskon4 := int(float64(harga4) * diskonProduk(4) / 100)
	diskon5 := int(float64(harga5) * diskonProduk(5) / 100)

	totalDiskon := diskon1 + diskon2 + diskon3 + diskon4 + diskon5

	totalSetelahDiskon := subtotal - totalDiskon

	// ==========================================
	// 6. VOUCHER
	// ==========================================

	potonganVoucher := 0

	println("\nVOUCHER TERSEDIA: HEMAT10")

	voucher := strings.ToUpper(bacaTeks("Masukkan voucher (- jika tidak ada): "))

	if voucher == "HEMAT10" {

		if totalSetelahDiskon >= 200000 {

			persentaseVoucher := 10.0
			potonganVoucher = int(float64(totalSetelahDiskon) * persentaseVoucher / 100)

			if potonganVoucher > 50000 {
				potonganVoucher = 50000
			}

			println("Voucher berhasil digunakan!")

		} else {
			println("Belanja belum mencapai minimum voucher!")
		}

	} else if voucher != "-" {
		println("Voucher tidak valid!")
	}

	totalSetelahDiskon -= potonganVoucher

	// ==========================================
	// 7. ONGKOS KIRIM
	// ==========================================

	ongkir := 15000

	if totalSetelahDiskon >= 500000 {
		ongkir = 0
		println("Selamat! Kamu mendapatkan gratis ongkir.")
	}

	// ==========================================
	// 8. CASHBACK
	// ==========================================

	cashback := 0

	if totalSetelahDiskon >= 300000 {

		persentaseCashback := 5.0
		cashback = int(float64(totalSetelahDiskon) * persentaseCashback / 100)

		if cashback > 25000 {
			cashback = 25000
		}
	}

	// ==========================================
	// 9. TOTAL PEMBAYARAN
	// ==========================================

	totalBayar := totalSetelahDiskon + ongkir

	// ==========================================
	// 10. STRUK PEMBELIAN
	// ==========================================

	println("\n==============================================")
	println("                 STRUK PEMBELIAN")
	println("==============================================")
	println("Inisial pembeli:", string(inisialPembeli))

	// For loop untuk menampilkan lima produk.
	for i := 1; i <= 5; i++ {

		jumlah := 0
		warna := ""

		if i == 1 {
			jumlah = qty1
			warna = warna1
		} else if i == 2 {
			jumlah = qty2
			warna = warna2
		} else if i == 3 {
			jumlah = qty3
			warna = warna3
		} else if i == 4 {
			jumlah = qty4
		} else if i == 5 {
			jumlah = qty5
		}

		if jumlah > 0 {

			println("\nProduk:", namaProduk(i))

			if warna != "" {
				println("Warna:", warna)
			}

			println("Jumlah:", jumlah)
			println("Harga: Rp", hargaProduk(i)*jumlah)
		}
	}

	println("\n----------------------------------------------")
	println("Subtotal          : Rp", subtotal)
	println("Diskon Produk     : Rp", totalDiskon)
	println("Potongan Voucher  : Rp", potonganVoucher)
	println("Ongkos Kirim      : Rp", ongkir)
	println("----------------------------------------------")
	println("TOTAL BAYAR       : Rp", totalBayar)
	println("CASHBACK          : Rp", cashback)
	println("==============================================")

	println("Terima kasih telah berbelanja!")
}
