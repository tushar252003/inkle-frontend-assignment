import { useState, useEffect } from "react"

export default function EditModal({
  isOpen,
  data,
  countries,
  onClose,
  onSave,
}) {
  const [name, setName] = useState("")
  const [country, setCountry] = useState("")

  useEffect(() => {
    if (data) {
      setName(data.entity)
      setCountry(data.country)
    }
  }, [data])

  if (!isOpen) return null

  const handleSave = () => {
    onSave({
      ...data,
      entity: name,
      country,
    })
  }

  return (
    <div className="overlay">
      <div className="modal">
        <h3>Edit Customer</h3>

        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />

        <label>Country</label>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          {countries.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <div className="actions">
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
