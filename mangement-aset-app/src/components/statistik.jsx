function Statistik({ total, nilai }) {
    return (
        <div className="statistik">
            <div className="card">
                <h3>Total Barang</h3>
                <h1>{total}</h1>
            </div>

            <div className="card">
                <h3>Nilai Barang</h3>
                <h1>{nilai}</h1>
            </div>

        </div>

    );
}
export default Statistik;