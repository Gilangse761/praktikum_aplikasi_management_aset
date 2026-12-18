function DaftarDataBarang({
    barang,
    tampilkanDetail,
}) {
    return (
        <table>
            <thead>
                <tr>
                    <>
                        <th>No</th>
                    </>
                    <th>Kode Barang</th>
                    <th>Nama Barang</th>
                    <th>Kategori</th>
                    {tampilkanDetail && (
                        <>
                            <th>Jumlah Barang</th>
                            <th>Harga Satuan</th>
                            <th>Total Nilai</th>
                        </>
                    )}

                </tr>
            </thead>
            <tbody>
                {barang.length === 0 ? (
                    <tr>
                        <td
                            colSpan={tampilkanDetail ? 7 : 4}
                            className="empty"
                        >
                            Data Barang Tidak DiTemukan
                        </td>
                    </tr>
                ) : (

                    barang.map((m, index) => (

                        <tr key={m.kodebarang}>
                            <td>{index + 1}</td>
                            <td>{m.kodebarang}</td>
                            <td>{m.namabarang}</td>
                            <td>{m.kategori}</td>
                            {tampilkanDetail && (
                                <>
                                    <td>{m.jumlahbarang}</td>
                                    <td>{m.Hargasatuan}</td>
                                    <td>{((m.jumlahbarang * m.Hargasatuan) || 0).toFixed(2)}</td>
                                </>
                            )}
                        </tr>
                    )
                    )
                )
                }
            </tbody>
        </table>
    )
}
export default DaftarDataBarang;