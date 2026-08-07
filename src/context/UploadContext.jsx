import { createContext, useContext, useRef, useState } from "react";

const UploadContext = createContext();

export const UploadProvider = ({ children }) => {

    const inputRef = useRef();

    const {

    file,

    setFile,

    inputRef,

} = useUpload();

    const openPicker = () => {

        inputRef.current.click();

    };

    return (

        <UploadContext.Provider
            value={{
                file,
                setFile,
                inputRef,
                openPicker,
            }}
        >

            {children}

        </UploadContext.Provider>

    );

};

export const useUpload = () => useContext(UploadContext);