import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {
  it('retire 10 % avec BIENVENUE10', () => {
    expect(appliquerCodePromo(55, 'BIENVENUE10')).toBe(49.5)
  })

  it('retire 5 € avec MOINS5', () => {
    expect(appliquerCodePromo(55, 'MOINS5')).toBe(50)
  })

  it('limite la remise au montant du panier', () => {
    expect(appliquerCodePromo(3, 'MOINS5')).toBe(0)
  })

  it('refuse un code inconnu', () => {
    expect(() => appliquerCodePromo(20, 'INCONNU')).toThrow('Code promo invalide')
  })

  it('refuse un montant négatif', () => {
    expect(() => appliquerCodePromo(-1, 'MOINS5')).toThrow('Montant invalide')
  })

  it('refuse un montant non numérique', () => {
    expect(() => appliquerCodePromo('20', 'MOINS5')).toThrow('Montant invalide')
  })
})
