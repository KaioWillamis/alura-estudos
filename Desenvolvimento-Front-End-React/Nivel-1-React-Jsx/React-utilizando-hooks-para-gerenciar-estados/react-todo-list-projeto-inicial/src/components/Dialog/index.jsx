import React, { useEffect } from "react"
import './dialog.style.css';
import { useRef } from 'react'; 

function Dialog ({ isOpen, onClose}) {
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
            <dialog ref={dialogRef}>
                <button autoFocus onClick={onClose}>Close</button>
                <p>This modal dialog has a groovy backdrop!</p>
            </dialog>
        </React.Fragment>
    )
}

export default Dialog;