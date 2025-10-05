import { Flex, IconButton } from "@chakra-ui/react";
import { type ReactElement } from "react";
import { MdHome, MdSpaceDashboard } from "react-icons/md";
import { Link, useLocation } from "react-router";
import { Tooltip } from "./tooltip";

interface IModules {
    name: string,
    icon: ReactElement,
    linkTo: string
}

const modules: IModules[] = [
    {
        name: "Início",
        icon: <MdHome />,
        linkTo: "/"
    },
    {
        name: "Dashboard",
        icon: <MdSpaceDashboard />,
        linkTo: "/dashboard"
    },
]

export function Sidebar() {
    const {pathname} = useLocation()

    return <Flex direction={"column"} alignItems={"center"} borderRightWidth={"thin"} h="full" w={"fit-content"} gap={5} px={4} py={6}>
         {modules.map((md) => {
            return (
                <Link to={md.linkTo} key={md.name}>
                    <Tooltip content={md.name}>
                        <IconButton colorPalette={"blue"} variant={pathname === md.linkTo ? "surface" : "ghost"} size="lg" key={md.name}>
                            {md.icon}
                        </IconButton>
                    </Tooltip>

                </Link>
            )
         })}
    </Flex>
}