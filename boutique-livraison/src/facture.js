import { calculerTotal } from './panier.js'
import { appliquerCodePromo } from './promo.js'
import { calculerFrais } from './livraison.js'

function arrondir (montant) {
  const centimes = montant * 100
  return Math.round(centimes + Math.abs(centimes) * Number.EPSILON) / 100
}

export function calculerFacture (articles, { code, express } = {}) {
  const sousTotal = arrondir(calculerTotal(articles))
  const apresRemise = code === undefined ? sousTotal : arrondir(appliquerCodePromo(sousTotal, code))
  const frais = calculerFrais(apresRemise, express)
  return { sousTotal, apresRemise, frais, total: arrondir(apresRemise + frais) }
}
