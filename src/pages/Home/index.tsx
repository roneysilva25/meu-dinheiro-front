import { Stack, Heading, Button } from "@chakra-ui/react";
import { SpendingsTable } from "./components/SpendingsTable";
import { BiPlus } from "react-icons/bi";

export function Home() {
    return (
        <Stack gap="5">
            <Heading fontWeight={"bold"} size={"2xl"}>
                Seja bem vindo, fela da puta!
            </Heading>

            <Button width={"fit-content"} colorPalette={"blue"} variant={"surface"}>
                <BiPlus /> Novo gasto
            </Button>            
            <SpendingsTable />
        </Stack>
    )
}