import React, { useEffect } from "react"
import './dialog.style.css';
import { useRef } from 'react'; 

function Dialog ({ isOpen, onClose, children}) {
    // não deveríamos fazer buscas no DOM dessa forma!
    //"Show the dialog" button opens the dialog modally

    const dialogRef = useRef(null);

    useEffect(() =>{
        if(isOpen){
            openDialog();
        }
        else {
            closeDialog();
        }
    }, [isOpen])

    const openDialog = () =>{
        dialogRef.current.showModal();
    };

    // "Close" button closes the dialog
    const closeDialog = () => {
        dialogRef.current.close();
    };

    return(
        <React.Fragment>
            <dialog ref={dialogRef} className="dialog">
                <div className="btn-close-wrapper">
                    <button autoFocus className="btn-close" onClick={onClose}>
                        +
                    </button>
                </div>
                <div className="body">
                    {children}
                </div>
            </dialog>
        </React.Fragment>
    )
}

export default Dialog;