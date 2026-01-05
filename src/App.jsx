import Navbar from './components/Navbar/Navbar'
import Content from './components/Content/Content'
import Footer from './components/Footer/Footer'
import './App.css'
import Card from './components/Card/Card'
import Gcard from './components/Card/Gcard'
import Kard from './components/Kard/Kard'

function App() {
  return (
    <>
    <Navbar />
    <Content nama="Ucup" membership="Platinum"/>
    <Content nama="Bambang" membership="Gold"/>
    <Content nama="Budi" membership="Silver"/>
        <h3>Yuk Berlangganan Membership!</h3>
        <div className="card-wrapper"></div>
        <Kard title="Free" price={0}  b1="Gratis tanpa biaya langganan" b2="Bisa melihat katalog & update terbaru" b3="Akses daser ke fitur utama" b4="Dukungan komunitas"/>
        <Kard title="Gold" price={100000} isPopular={true} b1="Prioritas layanan pelanggan" b2="Akses premium terpilih" b3="Promo & diskon khusus member" b4="Dukungan komunitas diutamakan"/>
        <Kard title="Platinum" price={20000} b1="Akses penuh ke seluruh fitur premium" b2="Prioritas tertinggi support & layanan" b3="Penawaran ekslusif & early access" b4="Promo & diskon khusus member"/>

        {/* <Card kelas="Free" harga="Rp0/" l1="AI advisor for a day" l2="2 auto tracking" l3="7 day transaction clearing" l4="24/7 Costumer support" />
        <Gcard kelas="Gold" harga="Rp240.000/" l1="AI advisor full time" l2="Unlimited auto tracking" l3="1 Day transaction clearing" l4="Priority customer support"/>
        <Card kelas="Platinum" harga="Rp150.000/" l1="AI advisor full time" l2="Unlimited auto tracking" l3="1 Day transaction clearing" l4="Priority customer support" /> */}

    <Footer />
    </>
  )
}

export default App
