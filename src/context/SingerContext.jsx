import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const SingerContext = createContext();

export const useSingers = () => useContext(SingerContext);


export const SingerProvider = ({ children }) => {
    const [singers, setSingers] = useState();

    const fetchSingers = async () => {
        const res = await axios.get("http://localhost:8000/api/v1/singers");
        setSingers(res.data);
    };

    const addSinger = async (newSinger) => {
        const res = await axios.post("http://localhost:8000/api/v1/singers", newSinger);
        setSingers([...singers, res.data]);
    };

    const editSinger = async (id, dataToEdit) => {
        const res = await axios.put(`http://localhost:8000/api/v1/singers/${id}`, dataToEdit);
        setSingers(
            singers.map(singer => singer.id === id ? res.data : singer)
        );
    };


    const deleteSinger = async (id) => {
        await axios.delete(`http://localhost:8000/api/v1/singers/${id}`);
        setSingers(singers.filter((s) => s.id !== id));
        alert("Cantante eliminado con exito")
    };

    useEffect(() => {
        fetchSingers();
    }, []);

    return (
        <SingerContext.Provider value={{ singers, addSinger, deleteSinger, fetchSingers, editSinger }}>
            {children}
        </SingerContext.Provider>
    );
}