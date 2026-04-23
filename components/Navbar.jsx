"use client";

import Image from "next/image";
import "../styles/navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">

      {/* TOP BAR */}
      <div className="topbar">
        <div className="top-left">
          <span>Seller Centre</span>
          <span>Mulai Berjualan</span>
          <span>Download</span>
        </div>

        <div className="top-right">
          <span>Notifikasi</span>
          <span>Bantuan</span>
          <span>Bahasa Indonesia</span>
          <span>Daftar</span>
          <span>Log In</span>
        </div>
      </div>

      {/* MAIN NAV */}
      <div className="main-nav">

        {/* LOGO */}
        <div className="logo">
          <Image src="/image/shopee-logo.png" width={40} height={40} alt="logo" />
          <h2>Shopee</h2>
        </div>

        {/* SEARCH */}
        <div className="search-box">
          <input 
            type="text" 
            placeholder="Ayo cari yang kamu butuh sekarang"
          />
          <button>🔍</button>
        </div>

        {/* CART */}
        <div className="cart">
          🛒
        </div>

      </div>

      {/* MENU */}
      <div className="menu">
        <span>Celana Pants</span>
        <span>Celana Perempuan Kekinian</span>
        <span>Basreng 1 Kilo</span>
        <span>Headset TWS Bluetooth</span>
        <span>Tas Wanita</span>
        <span>Skincare Wajah</span>
      </div>

    </div>
  );
}