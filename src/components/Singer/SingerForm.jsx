import React from 'react'
import { useForm } from '../../hooks/useForm';
import { useSingers } from '../../context/SingerContext';

const SingerForm = ({ id = "", name = "", age = 0, genre = "", onClose }) => {
    const { formState, onInputChange, resetForm } = useForm({ name, age, genre });
    const { addSinger, deleteSinger, editSinger } = useSingers();
    const { name: nameText, age: ageText, genre: genreText } = formState;

    const onSubmit = async (event) => {
        event.preventDefault();
        try {
            console.log(formState, id)
            if (!formState.name.trim() || formState.age == 0 || !formState.genre.trim()) {
                alert("Todos los campos son obligatorios")
                return;
            }
            if (id) {
                await editSinger(id, formState);
            } else {
                await addSinger(formState);
            }
            onClose()
            resetForm();
        } catch (error) {
            console.log(error)
            alert("Hubo un error al realizar esta accion, intentalo mas tarde", "Oops...",)
        }
    };

    return (
        <form className="form" onSubmit={onSubmit}>
            <div className="input input_modal">
                <label htmlFor="name">Ingrese el nombre</label>
                <input name="name" type="text" value={formState.name} placeholder="EJ: eminen" onChange={onInputChange} />
            </div>
            <div className="input input_modal">
                <label htmlFor="age">Ingrese la edad</label>
                <input name="age" type="number" value={formState.age} placeholder="EJ: 34" onChange={onInputChange} />
            </div>
            <div className="input input_modal">
                <label htmlFor="genre">Ingrese el genero musical</label>
                <input name="genre" type="text" value={formState.genre} placeholder="EJ: hiphop" onChange={onInputChange} />
            </div>
            <div className="btn_submit">
                <button type="submit" className="btn">
                    Guardar
                </button>
            </div>
        </form>
    )
}

export default SingerForm