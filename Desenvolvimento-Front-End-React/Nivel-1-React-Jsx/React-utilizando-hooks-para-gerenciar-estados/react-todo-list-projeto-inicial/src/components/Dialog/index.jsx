import React from "react"
import './dialog.style.css';

function Dialog () {
    const dialog = document.querySelector("dialog");
    // não deveríamos fazer buscas no DOM dessa forma!
    //"Show the dialog" button opens the dialog modally

    const openDialog = () =>{
        dialog.showModal();
    };

    // "Close" button closes the dialog
    const closeDialog = () => {
        dialog.close();
    };

    return(
        <React.Fragment>
            <dialog>
                <button autoFocus onClick={closeDialog}>Close</button>
                <p>This modal dialog has a groovy backdrop!</p>
            </dialog>
            <button onClick={openDialog}>Show the dialog</button>
        </React.Fragment>
    )
}

export default Dialog;