import SingerForm from "../../components/singer/SingerForm";
import "./Modal.scss";
export const Modal = ({ title, open, onClose, dataToEdit }) => {
    return (
        <div className={`overlay ${open ? 'visible' : ''}`}>
            <div className="modal">
                <div className="header">
                    <h2>{title}</h2>
                    <button onClick={onClose} className="btn_close" >
                        X
                    </button>
                </div>
                <div>{<SingerForm {...dataToEdit} onClose={onClose} />}</div>
            </div>
        </div>
    );
};
