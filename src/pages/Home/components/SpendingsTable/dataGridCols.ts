import type { GridColDef } from "@mui/x-data-grid";

export function getDataGridCols(): GridColDef[] {
    const columns: GridColDef[] = [
        {
            field: "description",
            headerName: "Descrição",
            flex: 1
        }, {
            field: "value",
            headerName: "Valor",
            flex: 1
        }, {
            field: "category",
            headerName: "Categoria",
            flex: 1
        },
        {
            field: "paymentMethod",
            headerName: "Forma de pagamento",
            flex: 1
        },
        {
            field: "date",
            headerName: "Data",
            flex: 1
        }
    ]
    
    return columns
}