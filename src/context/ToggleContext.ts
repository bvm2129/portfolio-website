import React from 'react'
import type {ContextMode} from '../types'

const ToggleContext = React.createContext<ContextMode>({
  mode: true,
  toggleMode: () => {},
})

export default ToggleContext