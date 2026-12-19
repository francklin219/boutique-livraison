import { describe, it, expect } from 'vitest'
import { calculerFacture } from '../src/facture.js'

describe('calculerFacture', () => {
  const articles = [{ prix: 20, quantite: 2 }, { prix: 15, quantite: 1 }]

  it('offre la livraison standard sur un panier de 55 €', () => {
    expect(calculerFacture(articles)).toEqual({ sousTotal: 55, apresRemise: 55, frais: 0, total: 55 })
  })

  it('conserve la livraison gratuite à 50 € après MOINS5', () => {
    expect(calculerFacture(articles, { code: 'MOINS5' }))
      .toEqual({ sousTotal: 55, apresRemise: 50, frais: 0, total: 50 })
  })

  it('facture la livraison quand BIENVENUE10 fait passer le panier sous 50 €', () => {
    expect(calculerFacture(articles, { code: 'BIENVENUE10' }))
      .toEqual({ sousTotal: 55, apresRemise: 49.5, frais: 4.9, total: 54.4 })
  })

  it('ajoute les frais express', () => {
    expect(calculerFacture(articles, { express: true }))
      .toEqual({ sousTotal: 55, apresRemise: 55, frais: 9.9, total: 64.9 })
  })

  it('applique le tarif standard au panier vide', () => {
    expect(calculerFacture([])).toEqual({ sousTotal: 0, apresRemise: 0, frais: 4.9, total: 4.9 })
  })

  it('arrondit la remise au centime et la combine avec la livraison express', () => {
    expect(calculerFacture([{ prix: 12.34, quantite: 1 }], { code: 'BIENVENUE10', express: true }))
      .toEqual({ sousTotal: 12.34, apresRemise: 11.11, frais: 9.9, total: 21.01 })
  })
})
