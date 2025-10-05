import { DataGrid } from "@mui/x-data-grid";
import { getDataGridCols } from "./dataGridCols";
import { Flex } from "@chakra-ui/react";

export function SpendingsTable() {
    const columns = getDataGridCols()
    const rows = [{
        id: 1,
        description: "Gasolina",
        value: "540",
        category: "Automóvel",
        paymentMethod: "Crédito",
        date: new Date().toISOString()
    },
    {
        id: 2,
        description: "Gasolina",
        value: "540",
        paymentMethod: "Crédito",
        category: "Automóvel",
        date: new Date().toISOString()
    },
    {
        id: 3,
        description: "Gasolina",
        value: "540",
        paymentMethod: "Crédito",
        category: "Automóvel",
        date: new Date().toISOString()
    },
    {
        id: 4,
        description: "Gasolina",
        value: "540",
        paymentMethod: "Crédito",
        category: "Automóvel",
        date: new Date().toISOString()
    }
]
    return (
        <Flex h={"60vh"} w={"full"}>
            <DataGrid 
                columns={columns}
                rows={rows}
            />
        </Flex>
    )
}