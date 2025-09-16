import { DataGrid } from "@mui/x-data-grid";
import { useSingers } from "../../context/SingerContext";

import { Modal } from "../../utils/modal/Modal";
import { useState } from "react";

export default function SingerTable() {
    const [modalInfo, setModalInfo] = useState({ title: "", open: false, dataToEdit: {} });
    const { singers, deleteSinger } = useSingers();

    const onClose = () => {
        setModalInfo({ title: "", dataToEdit: {}, open: false });
    };

    const handleDeleteSinger = async (id) => {
        if (confirm("Esta seguro que desea eliminar este cantante?")) {
            await deleteSinger();
            
        }
    }

    const columns = [
        { field: "id", headerName: "ID", width: 70 },
        { field: "name", headerName: "Nombre", flex: 1 },
        { field: "age", headerName: "Edad", type: "number", flex: 1 },
        { field: "genre", headerName: "Género", flex: 1 },
        {
            field: "actions",
            headerName: "Acciones",
            flex: 1,
            sortable: false,
            renderCell: (params) => (
                <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                        className="actions__buttons edit"
                        onClick={() => {
                            return setModalInfo({
                                open: true,
                                title: "Editar cantante",
                                dataToEdit: params.row,
                            })
                        }
                        }
                    >
                        Editar
                    </button>
                    <button
                        className="actions__buttons delete"
                        onClick={() => handleDeleteSinger(params.row.id)}
                    >
                        Eliminar
                    </button>
                </div>
            ),
        },
    ];




    return (
        <div style={{ height: 400, width: "100%" }} className="singer__table container">
            {modalInfo.open && <Modal {...modalInfo} onClose={onClose} />}
            <div className="singer__button">
                <button onClick={() => setModalInfo({ ...modalInfo, title: "Crear cantante", open: true })}>Crear cantante</button>
            </div>
            <DataGrid
                rows={singers}
                columns={columns}
                pageSize={5}
                rowsPerPageOptions={[5, 10, 20]}
                
                sx={{
                    "& .MuiDataGrid-cell": {
                        fontSize: "1.4rem",
                    },
                    "& .MuiDataGrid-columnHeader": {
                        fontSize: "1.4rem",
                        fontWeight: "bold",
                    },
                }}
            />

        </div>
    );
}
