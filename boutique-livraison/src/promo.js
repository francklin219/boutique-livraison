export function appliquerCodePromo (montant, code) {
  if (!Number.isFinite(montant) || montant < 0) {
    throw new Error('Montant invalide')
  }
  switch (code) {
    case 'BIENVENUE10':
      return montant * 0.9
    case 'MOINS5':
      return Math.max(0, montant - 5)
    default:
      throw new Error('Code promo invalide')
  }
}
