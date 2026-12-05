import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useDisclosure } from './use-disclosure'
import { colorForName } from './colors'

describe('useDisclosure', () => {
  it('abre, cierra y alterna', () => {
    const { result } = renderHook(() => useDisclosure())
    expect(result.current.open).toBe(false)
    act(() => result.current.onOpen())
    expect(result.current.open).toBe(true)
    act(() => result.current.onToggle())
    expect(result.current.open).toBe(false)
  })

  it('las acciones no cambian de identidad entre renders', () => {
    const { result, rerender } = renderHook(() => useDisclosure())
    const before = result.current.onOpen
    rerender()
    expect(result.current.onOpen).toBe(before)
  })
})


describe('colorForName', () => {
  it('el mismo nombre da siempre el mismo color', () => {
    expect(colorForName('Ana Ruiz')).toBe(colorForName('Ana Ruiz'))
  })

  it('mira el orden de las letras, que es lo que sumar los códigos no hacía', () => {
    const pairs = [['Ana Ruiz', 'Ruiz Ana'], ['Juan Pérez', 'Pérez Juan'], ['Mora Tello', 'Tello Mora']] as const
    expect(pairs.some(([a, b]) => colorForName(a) !== colorForName(b))).toBe(true)
  })
})
