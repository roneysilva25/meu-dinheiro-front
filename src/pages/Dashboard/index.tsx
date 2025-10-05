import { Flex, Grid, GridItem } from "@chakra-ui/react";

export function Dashboard() {
    return (
        <Grid templateColumns={"2fr 1fr"}>
            <GridItem>
                <Flex flexDir={"column"}>
                </Flex>
            </GridItem>
            <GridItem>
                <Flex flexDir="column">

                </Flex>
            </GridItem>
        </Grid>
    )
}