const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

export async function uploadWorkbook(file) {
  const formData = new FormData()
  formData.append("file", file)

  let response
  try {
    response = await fetch(`${BASE_URL}/upload`, {
      method: "POST",
      body: formData,
    })
  } catch (err) {
    throw new Error(
      "Cannot reach the Flask server at " + BASE_URL +
      ". Make sure you ran: cd server && python app.py"
    )
  }

  // Guard against HTML error pages (happens when server is misconfigured)
  const contentType = response.headers.get("content-type") || ""
  if (!contentType.includes("application/json")) {
    const text = await response.text()
    throw new Error(
      `Server returned non-JSON response (${response.status}). ` +
      `Check that Flask is running. Preview: ${text.slice(0, 120)}`
    )
  }

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || `Upload failed (${response.status})`)
  }

  return data
}

export async function checkHealth() {
  try {
    const res = await fetch(`${BASE_URL}/health`)
    return res.ok
  } catch {
    return false
  }
}
