export const fetchTaxes = async () => {
  const res = await fetch(
    "https://685013d7e7c42cfd17974a33.mockapi.io/taxes"
  )
  return res.json()
}

export const updateTax = async (id, data) => {
  const res = await fetch(
    `https://685013d7e7c42cfd17974a33.mockapi.io/taxes/${id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  )
  return res.json()
}
