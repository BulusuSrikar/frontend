import axios from "axios";

const api = axios.create({

    baseURL: "http://localhost:8000",

});

export const translateAssembly = async (assemblyCode) => {

    const response = await api.post(

        "/translate",

        {

            code: assemblyCode,

        }

    );

    return response.data;

};