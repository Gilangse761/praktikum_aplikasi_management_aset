import { useState, useRef } from "react";
import Header from "./components/header";
import Statistik from "./components/statistik";
import DaftarDataBarang from "./components/daftar-data-barang";
import "./App.css";

function App() {
  // Data dummy barang aset
  const dataBarang = [
    {
      kodebarang: "AST-001",
      namabarang: "Laptop Dell Latitude 5430",
      kategori: "Elektronik",
      jumlahbarang: 5,
      Hargasatuan: 14500000,
    },
    {
      kodebarang: "AST-002",
      namabarang: "Printer Epson L3210",
      kategori: "Elektronik",
      jumlahbarang: 3,
      Hargasatuan: 2600000,
    },
    {
      kodebarang: "AST-003",
      namabarang: "Meja Kerja Kayu Jati",
      kategori: "Furnitur",
      jumlahbarang: 10,
      Hargasatuan: 1850000,
    },
    {
      kodebarang: "AST-004",
      namabarang: "Kursi Ergonomis Kantor",
      kategori: "Furnitur",
      jumlahbarang: 12,
      Hargasatuan: 1350000,
    },
    {
      kodebarang: "AST-005",
      namabarang: "Proyektor Epson EB-X500",
      kategori: "Elektronik",
      jumlahbarang: 2,
      Hargasatuan: 6200000,
    },
    {
      kodebarang: "AST-006",
      namabarang: "Lemari Arsip Besi",
      kategori: "Furnitur",
      jumlahbarang: 4,
      Hargasatuan: 2400000,
    },
    {
      kodebarang: "AST-007",
      namabarang: "AC Split Daikin 1 PK",
      kategori: "Elektronik",
      jumlahbarang: 4,
      Hargasatuan: 4800000,
    },
    {
      kodebarang: "AST-008",
      namabarang: "Mobil Operasional Avanza",
      kategori: "Kendaraan",
      jumlahbarang: 1,
      Hargasatuan: 235000000,
    },
    {
      kodebarang: "AST-009",
      namabarang: "Motor Operasional Vario",
      kategori: "Kendaraan",
      jumlahbarang: 2,
      Hargasatuan: 24500000,
    },
    {
      kodebarang: "AST-010",
      namabarang: "Mesin Penghancur Kertas",
      kategori: "Peralatan Kantor",
      jumlahbarang: 2,
      Hargasatuan: 1250000,
    },
  ];

  const [keyword, setKeyword] = useState("");
  const [kategori, setKategori] = useState("Semua");
  const [tampilkanDetail, setTampilkanDetail] = useState(true);
  const searchRef = useRef(null);

  // Proses pencarian dan filter
  const barangFiltered = dataBarang.filter((m) => {
    const cocokNama =
      m.namabarang.toLowerCase().includes(keyword.toLowerCase()) ||
      m.kodebarang.toLowerCase().includes(keyword.toLowerCase());

    const cocokKategori =
      kategori === "Semua" || m.kategori === kategori;

    return cocokNama && cocokKategori;
  });

  const totalNilai = dataBarang.reduce(
    (total, m) => total + m.jumlahbarang * m.Hargasatuan,
    0
  );

  const handleResetSearch = () => {
    setKeyword("");
    setKategori("Semua");

    searchRef.current.focus();
  };

  return (
    <div className="container">
      <Header />

      <Statistik
        total={dataBarang.length}
        nilai={`Rp ${totalNilai.toLocaleString("id-ID")}`}
      />

      <div className="content">
        <h2>Daftar Barang</h2>

        <div className="filter-container">
          <input
            ref={searchRef}
            type="text"
            placeholder="Cari nama atau kode barang..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />

          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          >
            <option value="Semua">Semua Kategori</option>
            <option value="Elektronik">Elektronik</option>
            <option value="Furnitur">Furnitur</option>
            <option value="Kendaraan">Kendaraan</option>
            <option value="Peralatan Kantor">Peralatan Kantor</option>
          </select>

          <button onClick={handleResetSearch}>
            Reset Filter
          </button>
        </div>

        <button
          className="btn-toggle"
          onClick={() =>
            setTampilkanDetail(!tampilkanDetail)
          }
        >
          {tampilkanDetail
            ? "Sembunyikan Detail"
            : "Tampilkan Detail"}
        </button>

        <DaftarDataBarang
          barang={barangFiltered}
          tampilkanDetail={tampilkanDetail}
        />

        <p>
          Data ditemukan: {barangFiltered.length} barang
        </p>
      </div>
    </div>
  );
}

export default App;
