"use client";

import Image from "next/image";
import "../styles/download.css";

export default function DownloadSection() {

  const produk = [
    {
      img: "tv.png",
      nama: "Smart TV 32 Inch",
      harga: "Rp 1.500.000",
      diskon: "-10%",
      rating: "4.8",
      terjual: "2RB+",
      lokasi: "Jakarta",
    },
    {
      img: "headset.png",
      nama: "Headset Bluetooth",
      harga: "Rp 75.000",
      diskon: "-5%",
      rating: "4.7",
      terjual: "5RB+",
      lokasi: "Bandung",
    },
    {
      img: "rice-cooker.png",
      nama: "Rice Cooker Mini",
      harga: "Rp 120.000",
      diskon: "-8%",
      rating: "4.6",
      terjual: "1RB+",
      lokasi: "Surabaya",
    },
    {
      img: "blender.png",
      nama: "Blender Portable",
      harga: "Rp 80.000",
      diskon: "-6%",
      rating: "4.5",
      terjual: "3RB+",
      lokasi: "Bekasi",
    },
  { img: "headset.png", nama: "Headset Bluetooth", harga: "Rp 75.000", diskon: "-5%", rating: "4.7", terjual: "5RB+", lokasi: "Bandung" },
  { img: "rice-cooker.png", nama: "Rice Cooker Mini", harga: "Rp 120.000", diskon: "-8%", rating: "4.6", terjual: "1RB+", lokasi: "Surabaya" },
  { img: "blender.png", nama: "Blender Portable", harga: "Rp 80.000", diskon: "-6%", rating: "4.5", terjual: "3RB+", lokasi: "Bekasi" },
  { img: "lampu-led.png", nama: "Lampu LED", harga: "Rp 30.000", diskon: "-12%", rating: "4.7", terjual: "10RB+", lokasi: "Jakarta" },
  { img: "rak-sepatu.png", nama: "Rak Sepatu", harga: "Rp 95.000", diskon: "-7%", rating: "4.6", terjual: "2RB+", lokasi: "Bandung" },
  { img: "shampoo.png", nama: "Shampoo", harga: "Rp 40.000", diskon: "-9%", rating: "4.8", terjual: "6RB+", lokasi: "Depok" },
  { img: "sabun.png", nama: "Sabun Wajah", harga: "Rp 25.000", diskon: "-4%", rating: "4.5", terjual: "4RB+", lokasi: "Bogor" },

  { img: "parfum.png", nama: "Parfum", harga: "Rp 90.000", diskon: "-15%", rating: "4.9", terjual: "1RB+", lokasi: "Jakarta" },
  { img: "kulkas.png", nama: "Kulkas 2 Pintu", harga: "Rp 2.500.000", diskon: "-11%", rating: "4.7", terjual: "500+", lokasi: "Surabaya" },
  { img: "kasut.png", nama: "Sepatu Sneakers", harga: "Rp 250.000", diskon: "-20%", rating: "4.8", terjual: "3RB+", lokasi: "Bandung" },
  { img: "kasur.png", nama: "Kasur Lipat", harga: "Rp 300.000", diskon: "-10%", rating: "4.6", terjual: "2RB+", lokasi: "Bekasi" },
  { img: "jam-tangan.png", nama: "Jam Tangan", harga: "Rp 120.000", diskon: "-13%", rating: "4.7", terjual: "5RB+", lokasi: "Jakarta" },
  { img: "kipas.png", nama: "Kipas Angin", harga: "Rp 150.000", diskon: "-9%", rating: "4.6", terjual: "2RB+", lokasi: "Depok" },
  { img: "pesawat.png", nama: "Tiket Pesawat", harga: "Rp 1.200.000", diskon: "-5%", rating: "4.9", terjual: "500+", lokasi: "Online" },
  { img: "rumah.png", nama: "Rumah Minimalis", harga: "Rp 150.000.000", diskon: "-2%", rating: "4.8", terjual: "50+", lokasi: "Jakarta" },
  { img: "gunung.png", nama: "Wisata Gunung", harga: "Rp 500.000", diskon: "-18%", rating: "4.9", terjual: "1RB+", lokasi: "Bandung" },
  ];

  return (
    <div className="download-page">

      {/* HERO */}
      <div className="hero">
        <Image src="/image/banner.png" width={1200} height={500} alt="banner" />
      </div>

      {/* FITUR */}
      <div className="fitur-menu">
  <div className="fitur-item">
    <img src="/image/bayar.png" />
    <p>Bayar</p>
  </div>

  <div className="fitur-item">
    <img src="/image/kirim.png" />
    <p>Kirim Uang</p>
  </div>

  <div className="fitur-item">
    <img src="/image/pulsa.png" />
    <p>Pulsa</p>
  </div>

  <div className="fitur-item">
    <img src="/image/voucher.png" />
    <p>Voucher</p>
  </div>

  {/* 🔥 TAMBAHAN */}
  <div className="fitur-item">
    <img src="/image/tarik.png" />
    <p>Tarik Tunai</p>
  </div>

  <div className="fitur-item">
    <img src="/image/pinjaman.png" />
    <p>Pinjaman</p>
  </div>
</div>

<div className="marquee">
  <div className="marquee-content">
    🔥 Promo Besar! Diskon 90% • Gratis Ongkir • Cashback 🔥  🔥 Promo Gacorr! Diskon 99% • Kunjungi Sosmed Netlab • 🔥
  </div>
</div>
      {/* YOUTUBR */}
      <div className="video-grid">

  <iframe src="https://www.youtube.com/embed/0M-vEPNnGt0"></iframe>
  <iframe src="https://www.youtube.com/embed/1_auANf7g38?si"></iframe>
  <iframe src="https://www.youtube.com/embed/Dy3KMv-YGR4?si"></iframe>
  <iframe src="https://www.youtube.com/embed/j_9w5Tx0m5k?si"></iframe>

<div className="produk-card" onClick={() => alert("Klik produk!")}></div>
</div>
      {/* PRODUK */}
      <div className="produk-section">
        <h2 className="produk-title">Produk Pilihan</h2>

        <div className="produk-grid">
          {produk.map((item, index) => (
            <div className="produk-card" key={index}>

              <div className="produk-flex">

                {/* KIRI (GAMBAR) */}
                <div className="produk-img">
                  <Image
                    src={`/image/${item.img}`}
                    width={120}
                    height={120}
                    alt={item.nama}
                  />
                </div>

                {/* KANAN (BOX ORANGE) */}
                <div className="produk-info">

                  <div className="diskon">{item.diskon}</div>

                  <p className="nama">{item.nama}</p>

                  <div className="rating">
                    ⭐ {item.rating} | {item.terjual}
                  </div>

                  <div className="harga">{item.harga}</div>

                  <div className="lokasi">📍 {item.lokasi}</div>

                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
{/* PROMO */}
<div className="promo">
  <Image src="/image/promo1.png" width={500} height={300} alt="" />
  <Image src="/image/promo3.png" width={500} height={300} alt="" />
  <Image src="/image/promo4.png" width={500} height={300} alt="" />
  <Image src="/image/promo2.png" width={500} height={300} alt="" />
</div>
    </div>
  );
  
}
