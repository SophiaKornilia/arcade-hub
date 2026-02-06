import { useState } from "react";
import Modal from "react-modal";
import { AiOutlineCloseSquare } from "react-icons/ai";

Modal.setAppElement("#root");

interface GameProps {
    game: React.ReactNode; 
}

export function GameModal({game}: GameProps) {
  const [modalIsOpen, setModalIsOpen] = useState(false);

  function closeModal() {
    setModalIsOpen(false);
  }

  function openModal() {
    setModalIsOpen(true);
  }
  return (
    <>
      <button onClick={openModal}>Open Modal</button>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        className="bg-secondary min-h-9/10 min-w-full shadow-md shadow-secondary rounded-s "
        overlayClassName="fixed inset-10 flex flex-wrap justify-center items-start z-50"
        shouldCloseOnEsc={true}
      >
        <div className="flex justify-end p-2 group">
          <button onClick={closeModal} className="hover:cursor-pointer" >
            <AiOutlineCloseSquare size={40} color="white" />
          </button>
        </div>
        <div>
            {game}
        </div>
      </Modal>
    </>
  );
}
