import Image from "next/image";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-col">
          <h4>Layanan Pelanggan</h4>
          <p>Bantuan</p>
          <p>Metode Pembayaran</p>
          <p>ShopeePay</p>
          <p>Koin Shopee</p>
          <p>Lacak Pesanan</p>
          <p>Gratis Ongkir</p>
        </div>

        <div className="footer-col">
          <h4>Jelajahi Shopee</h4>
          <p>Tentang Kami</p>
          <p>Karir</p>
          <p>Kebijakan Privasi</p>
          <p>Blog</p>
          <p>Shopee Mall</p>
          <p>Seller Centre</p>
        </div>

        <div className="footer-col">
          <h4>Pembayaran</h4>
          
          <div className="logo-grid">
            <Image src="/image/step1.png" width={60} height={40} alt="" />
            <Image src="/image/step2.png" width={60} height={40} alt="" />
            <Image src="/image/step3.png" width={60} height={40} alt="" />
            <Image src="/image/step4.png" width={60} height={40} alt="" />
            <Image src="/image/step5.png" width={60} height={40} alt="" />
          </div>

          <h4>Pengiriman</h4>
          <div className="logo-grid">
            <Image src="/image/jnt.png" width={60} height={40} alt="" />
            <Image src="/image/jne.png" width={60} height={40} alt="" />
            <Image src="/image/sicepat.png" width={60} height={40} alt="" />
          </div>
        </div>

        <div className="footer-col">
          <h4>Ikuti Kami</h4>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>Twitter</p>
          <p>TikTok</p>

          <h4>Download Aplikasi</h4>
          <Image src="/image/qrcode.png" width={100} height={100} alt="" />
        </div>

      </div>

      <p className="copyright">
        © 2026 Shopee Indonesia
      </p>

    </footer>
  );
}