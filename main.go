package main

import (
	"fmt"
	"strings"
)

func main() {

	// ==========================================
	// 1. DATA PRODUK
	// ==========================================

	namaProduk := [5]string{
		"Ajazz N07Z Gaming Mouse",
		"Ajazz AK820 Gaming Keyboard",
		"JBL Waterproof Bluetooth",
		"SanDisk Flashdisk 64 GB",
		"Buku Otodidak Coding",
	}

	hargaProduk := [5]int{
		199000, 600000, 555000, 150000, 67000,
	}

	diskonProduk := [5]int{
		5, 10, 5, 0, 0,
	}

	qty := [5]int{}
	warna := [5]string{}

	// ==========================================
	// 2. MENU UTAMA
	// ==========================================

	fmt.Println("==============================================")
	fmt.Println("           E-COMMERCE SIMULATION")
	fmt.Println("==============================================")

	// ==========================================
	// 3. PEMILIHAN PRODUK
	// ==========================================

	selesai := false

	for selesai == false {

		fmt.Println("\nDAFTAR PRODUK")

		for i := 0; i < 5; i++ {
			fmt.Printf("%d. %s | Rp%d | Diskon: %d%%\n",
				i+1, namaProduk[i], hargaProduk[i], diskonProduk[i])
		}

		fmt.Println("0. Selesai memilih produk")

		var pilihan int

		fmt.Print("\nPilih produk: ")
		fmt.Scan(&pilihan)

		if pilihan == 0 {

			totalItem := 0

			for i := 0; i < 5; i++ {
				totalItem += qty[i]
			}

			if totalItem == 0 {
				fmt.Println("Keranjang masih kosong!")
			} else {
				selesai = true
				fmt.Println("Berhasil menyelesaikan pemilihan produk.")
			}

		} else if pilihan < 1 || pilihan > 5 {

			fmt.Println("Pilihan produk tidak valid!")

		} else {

			index := pilihan - 1

			// ==========================================
			// PEMILIHAN WARNA
			// ==========================================

			if qty[index] == 0 {

				if index == 0 {

					fmt.Println("Pilihan warna: Black / White")
					fmt.Print("Pilih warna: ")
					fmt.Scan(&warna[index])

					warna[index] = strings.ToLower(warna[index])

					for warna[index] != "black" && warna[index] != "white" {
						fmt.Println("Warna tidak tersedia!")
						fmt.Print("Pilih Black / White: ")
						fmt.Scan(&warna[index])

						warna[index] = strings.ToLower(warna[index])
					}

					if warna[index] == "black" {
						warna[index] = "Black"
					} else {
						warna[index] = "White"
					}

				} else if index == 1 {

					fmt.Println("Pilihan warna: Grey White / Black")
					fmt.Print("Pilih warna (grey-white / black): ")
					fmt.Scan(&warna[index])

					warna[index] = strings.ToLower(warna[index])

					for warna[index] != "grey-white" && warna[index] != "black" {
						fmt.Println("Warna tidak tersedia!")
						fmt.Print("Pilih grey-white / black: ")
						fmt.Scan(&warna[index])

						warna[index] = strings.ToLower(warna[index])
					}

					if warna[index] == "grey-white" {
						warna[index] = "Grey White"
					} else {
						warna[index] = "Black"
					}

				} else if index == 2 {

					fmt.Println("Pilihan warna: Merah / Biru")
					fmt.Print("Pilih warna: ")
					fmt.Scan(&warna[index])

					warna[index] = strings.ToLower(warna[index])

					for warna[index] != "merah" && warna[index] != "biru" {
						fmt.Println("Warna tidak tersedia!")
						fmt.Print("Pilih Merah / Biru: ")
						fmt.Scan(&warna[index])

						warna[index] = strings.ToLower(warna[index])
					}

					if warna[index] == "merah" {
						warna[index] = "Merah"
					} else {
						warna[index] = "Biru"
					}
				}
			}

			// ==========================================
			// JUMLAH PEMBELIAN
			// ==========================================

			var jumlah int

			fmt.Print("Jumlah pembelian: ")
			fmt.Scan(&jumlah)

			for jumlah < 1 {
				fmt.Println("Jumlah harus minimal 1!")
				fmt.Print("Masukkan jumlah: ")
				fmt.Scan(&jumlah)
			}

			qty[index] += jumlah

			fmt.Println("Produk berhasil ditambahkan!")
		}
	}

	// ==========================================
	// 4. HITUNG SUBTOTAL DAN DISKON PRODUK
	// ==========================================

	subtotal := 0
	totalDiskon := 0

	for i := 0; i < 5; i++ {

		if qty[i] > 0 {

			harga := hargaProduk[i] * qty[i]
			diskon := harga * diskonProduk[i] / 100

			subtotal += harga
			totalDiskon += diskon
		}
	}

	totalSetelahDiskon := subtotal - totalDiskon

	// ==========================================
	// 5. VOUCHER
	// ==========================================

	var voucher string
	potonganVoucher := 0

	fmt.Println("\nVOUCHER TERSEDIA: HEMAT10")
	fmt.Print("Masukkan voucher (- jika tidak ada): ")
	fmt.Scan(&voucher)

	voucher = strings.ToUpper(voucher)

	if voucher == "HEMAT10" {

		if totalSetelahDiskon >= 200000 {

			potonganVoucher = totalSetelahDiskon * 10 / 100

			if potonganVoucher > 50000 {
				potonganVoucher = 50000
			}

			fmt.Println("Voucher berhasil digunakan!")

		} else {
			fmt.Println("Belanja belum mencapai minimum voucher!")
		}

	} else if voucher != "-" {

		fmt.Println("Voucher tidak valid!")
	}

	totalSetelahDiskon -= potonganVoucher

	// ==========================================
	// 6. ONGKOS KIRIM
	// ==========================================

	ongkir := 15000

	if totalSetelahDiskon >= 500000 {
		ongkir = 0
		fmt.Println("Selamat! Kamu mendapatkan gratis ongkir.")
	}

	// ==========================================
	// 7. CASHBACK
	// ==========================================

	cashback := 0

	if totalSetelahDiskon >= 300000 {

		cashback = totalSetelahDiskon * 5 / 100

		if cashback > 25000 {
			cashback = 25000
		}
	}

	// ==========================================
	// 8. TOTAL PEMBAYARAN
	// ==========================================

	totalBayar := totalSetelahDiskon + ongkir

	// ==========================================
	// 9. STRUK PEMBELIAN
	// ==========================================

	fmt.Println("\n==============================================")
	fmt.Println("                 STRUK PEMBELIAN")
	fmt.Println("==============================================")

	for i := 0; i < 5; i++ {

		if qty[i] > 0 {

			fmt.Println("\nProduk:", namaProduk[i])

			if warna[i] != "" {
				fmt.Println("Warna:", warna[i])
			}

			fmt.Println("Jumlah:", qty[i])
			fmt.Println("Harga:", hargaProduk[i]*qty[i])
		}
	}

	fmt.Println("\n----------------------------------------------")
	fmt.Println("Subtotal          : Rp", subtotal)
	fmt.Println("Diskon Produk     : Rp", totalDiskon)
	fmt.Println("Potongan Voucher  : Rp", potonganVoucher)
	fmt.Println("Ongkos Kirim      : Rp", ongkir)
	fmt.Println("----------------------------------------------")
	fmt.Println("TOTAL BAYAR       : Rp", totalBayar)
	fmt.Println("CASHBACK          : Rp", cashback)
	fmt.Println("==============================================")

	fmt.Println("Terima kasih telah berbelanja!")
}
