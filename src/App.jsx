import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const API = "http://localhost:3000/api/siswa";
const kosong = { kode: "", nama: "", alamat: "", tglLahir: "", jurusan: "" };
const label = {
  kode: "Kode siswa",
  nama: "Nama siswa",
  alamat: "Alamat siswa",
  tglLahir: "Tanggal lahir",
  jurusan: "Jurusan",
};

export default function App() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState(kosong);
  const [edit, setEdit] = useState(false);

  const muat = () =>
    fetch(API)
      .then((r) => r.json())
      .then(setList)
      .catch(() => alert("Server tidak bisa dihubungi"));

  useEffect(() => {
    muat();
  }, []);

  const batal = () => {
    setForm(kosong);
    setEdit(false);
  };

  async function simpan(e) {
    e.preventDefault();
    const res = await fetch(
      edit ? `${API}/${encodeURIComponent(form.kode)}` : API,
      {
        method: edit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      },
    );
    if (!res.ok) return alert((await res.json()).pesan);
    batal();
    muat();
  }

  async function hapus(kode) {
    if (!confirm(`Hapus siswa ${kode}?`)) return;
    const res = await fetch(`${API}/${encodeURIComponent(kode)}`, {
      method: "DELETE",
    });
    if (!res.ok) return alert((await res.json()).pesan);
    muat();
  }

  return (
    <main className="container py-4">
      <h1 className="mb-4">Data Siswa</h1>

      <form onSubmit={simpan} className="card card-body mb-4">
        <div className="row g-3">
          {Object.keys(kosong).map((k) => (
            <div className="col-md-4" key={k}>
              <label className="form-label" htmlFor={k}>
                {label[k]}
              </label>
              <input
                id={k}
                className="form-control"
                type={k === "tglLahir" ? "date" : "text"}
                value={form[k]}
                disabled={edit && k === "kode"}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                required
              />
            </div>
          ))}
        </div>
        <div className="d-flex gap-2 mt-3">
          <button className="btn btn-primary">
            {edit ? "Update" : "Simpan"}
          </button>
          {edit && (
            <button type="button" className="btn btn-secondary" onClick={batal}>
              Batal
            </button>
          )}
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              {Object.values(label).map((l) => (
                <th key={l}>{l}</th>
              ))}
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.kode}>
                <td>{s.kode}</td>
                <td>{s.nama}</td>
                <td>{s.alamat}</td>
                <td>{s.tglLahir.slice(0, 10)}</td>
                <td>{s.jurusan}</td>
                <td className="text-nowrap">
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => {
                      setForm({ ...s, tglLahir: s.tglLahir.slice(0, 10) });
                      setEdit(true);
                    }}
                  >
                    Ubah
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => hapus(s.kode)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
