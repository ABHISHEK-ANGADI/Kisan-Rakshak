// Save farmer data to localStorage
export const saveFarmerData = (data) => {
  localStorage.setItem('farmerToken', data.token)
  localStorage.setItem('farmer', JSON.stringify(data))
}

// Get farmer data from localStorage
export const getFarmerData = () => {
  const farmer = localStorage.getItem('farmer')
  return farmer ? JSON.parse(farmer) : null
}

// Clear farmer data from localStorage
export const clearFarmerData = () => {
  localStorage.removeItem('farmerToken')
  localStorage.removeItem('farmer')
}

// Check if farmer is logged in
export const isLoggedIn = () => {
  return !!localStorage.getItem('farmerToken')
}