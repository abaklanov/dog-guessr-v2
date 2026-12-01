import { describe, expect, it } from 'vitest'
import { DEV_SERVER, FRONTEND_PORT } from './devServer.ts'

describe('dev server', () => {
  it('listens only on the configured port', () => {
    expect(DEV_SERVER).toEqual({
      port: FRONTEND_PORT,
      strictPort: true,
    })
    expect(FRONTEND_PORT).toBe(5173)
  })
})
