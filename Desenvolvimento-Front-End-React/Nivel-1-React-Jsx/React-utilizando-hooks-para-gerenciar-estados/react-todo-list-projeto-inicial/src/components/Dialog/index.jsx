import React from "react"
import './dialog.style.css';
import { useRef } from 'react'; 

function Dialog () {
    // não deveríamos fazer buscas no DOM dessa forma!
    //"Show the dialog" button opens the dialog modally

    const dialogRef = useRef(null);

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
                <button autoFocus onClick={closeDialog}>Close</button>
                <p>This modal dialog has a groovy backdrop!</p>
            </dialog>
            <button onClick={openDialog}>Show the dialog</button>
        </React.Fragment>
    )
}

export default Dialog;