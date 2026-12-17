import { createContext, useContext } from 'react'
export const AppContext = createContext({ introDone: false, openShowreel: () => {} })
export const useApp = () => useContext(AppContext)
