import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

describe('verifierStock', () => {
  const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

  it('accepte une quantité disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 2)).toBe(true)
  })

  it('accepte exactement la quantité restante', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })

  it('signale un stock insuffisant', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
    expect(verifierStock(stock, 'MUG-02', 1)).toBe(false)
  })

  it('refuse une référence absente', () => {
    expect(() => verifierStock(stock, 'SAC-03', 1)).toThrow('Produit inconnu')
  })

  it.each([0, -1, 1.5])('refuse la quantité %s', (quantite) => {
    expect(() => verifierStock(stock, 'TSHIRT-01', quantite)).toThrow('Quantité invalide')
  })
})
