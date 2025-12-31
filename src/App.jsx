import { useEffect, useState } from "react"
import { fetchTaxes, updateTax } from "./api/taxes"
import { fetchCountries } from "./api/countries"
import DataTable from "./components/DataTable"
import EditModal from "./components/EditModal"
import "./index.css"

export default function App() {
  const [data, setData] = useState([])
  const [countries, setCountries] = useState([])
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetchTaxes().then(setData)
    fetchCountries().then(setCountries)
  }, [])

  const handleSave = async (updated) => {
    const res = await updateTax(updated.id, updated)
    setData((prev) =>
      prev.map((row) => (row.id === res.id ? res : row))
    )
    setSelected(null)
  }

  return (
    <div className="container">
      <DataTable data={data} onEdit={setSelected} />
      <EditModal
        isOpen={!!selected}
        data={selected}
        countries={countries}
        onClose={() => setSelected(null)}
        onSave={handleSave}
      />
    </div>
  )
}
