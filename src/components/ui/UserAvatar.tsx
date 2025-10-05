import { Avatar, AvatarGroup } from "@chakra-ui/react"

interface IUserAvatar {
    name: string;
    src: string;
    size: "sm" | "md" | "lg" | "xl" | "2xl" | "full" | "2xs" | "xs"
}

export function UserAvatar({
    name,
    src,
    size
}: IUserAvatar) {
    return (
        <AvatarGroup>
            <Avatar.Root size={size}>
                <Avatar.Fallback name={name} />
                <Avatar.Image src={src} />
            </Avatar.Root>
        </AvatarGroup>
    )
}