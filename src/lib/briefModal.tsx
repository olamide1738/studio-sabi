import { createContext, useContext, useState } from 'react'

type BriefModalCtx = {
  isOpen: boolean
  openModal: () => void
  closeModal: () => void
}

const BriefModalContext = createContext<BriefModalCtx>({
  isOpen: false, openModal: () => {}, closeModal: () => {},
})

export function BriefModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <BriefModalContext.Provider value={{
      isOpen,
      openModal:  () => setIsOpen(true),
      closeModal: () => setIsOpen(false),
    }}>
      {children}
    </BriefModalContext.Provider>
  )
}

export const useBriefModal = () => useContext(BriefModalContext)
