import "../App.css"

type ModalProps = {
  title?: string
  isOpen: boolean
  onClose: () => void
  children?: any
}

export function Modal({ title = "Modal", isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="modal modal-open" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-bold text-lg">{title}</h3>
        <div className="py-4">{children}</div>
        
      </div>
    </div>
  )
}
