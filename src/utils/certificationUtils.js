export const getCertificationStatus = (expiryDate) => {
  const today = new Date()
  const expiry = new Date(expiryDate)
  const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24))

  if (daysUntilExpiry < 0) {
    return 'Expired'
  } else if (daysUntilExpiry <= 30) {
    return 'Expiring Soon'
  } else {
    return 'Valid'
  }
}
