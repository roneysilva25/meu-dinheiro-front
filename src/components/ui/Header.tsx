import { Flex, Icon, Text } from "@chakra-ui/react";
import { RiMoneyDollarCircleFill } from "react-icons/ri";
import { UserAvatar } from "./UserAvatar";

export function Header() {
    return <Flex px={"4"} py={"6"} borderBottomWidth={"thin"} justifyContent={"space-between"} alignItems={"center"}>
        <Flex alignItems={"center"} gap={1}>
            <Icon size={"lg"}>
                <RiMoneyDollarCircleFill color="#2563eb" />
            </Icon>
            <Text fontWeight={"bold"} fontSize={"md"} borderLeftColor={"#2563eb"} borderLeftWidth={"thick"} pl={1} borderRadius="2px 0 0 2px">MEU DINHEIRO</Text> 
        </Flex>
        <Flex>
            <UserAvatar src="" name="Peste" size="md" />
        </Flex>
    </Flex>
}