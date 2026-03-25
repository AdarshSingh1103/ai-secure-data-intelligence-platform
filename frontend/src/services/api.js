import axios from 'axios'

const BASE = '/api'

export async function analyzeText({ input_type, content, options }) {
  const { data } = await axios.post(`${BASE}/analyze`, {
    input_type,
    content,
    options,
  })
  return data
}

export async function analyzeFile(file, options = {}) {
  const form = new FormData()
  form.append('file', file)
  form.append('mask', options.mask ?? true)
  form.append('block_high_risk', options.block_high_risk ?? true)
  form.append('log_analysis', options.log_analysis ?? true)

  const { data } = await axios.post(`${BASE}/analyze/file`, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}
