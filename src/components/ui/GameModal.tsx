import Modal from "react-modal";
import { AiOutlineCloseSquare } from "react-icons/ai";
import type { Game } from "../game/Types";
import { GameComponents } from "../game/GameComponents";

Modal.setAppElement("#root");

interface GameProps {
  game?: Game | null;
  closeModal: () => void;
  modalIsOpen: boolean;
}

export function GameModal({ game, closeModal, modalIsOpen }: GameProps) {
  const SelectedGameComponent = game ? GameComponents[game.id] : null;

  return (
    <>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        className="bg-secondary min-h-9/10 min-w-full shadow-md shadow-secondary rounded-s "
        overlayClassName="fixed inset-10 flex flex-wrap justify-center items-start z-50"
        shouldCloseOnEsc={true}
      >
        <div className="flex justify-end p-2 group">
          <button onClick={closeModal} className="hover:cursor-pointer">
            <AiOutlineCloseSquare size={40} color="white" />
          </button>
        </div>
        <div>
          {SelectedGameComponent ? (
            <SelectedGameComponent />
          ) : (
            <p>Kunde inte ladda speled med id: {game?.id} </p>
          )}{" "}
        </div>
      </Modal>
    </>
  );
}
