export const formatPrice = (amount) => `$${Math.round(amount || 0).toLocaleString('en-US')}`
