type UserCreateDTO = {
    username: string;
    fullname: string;
    email: string;
    profilePhoto?: string;
}


type UserUpdateDTO = {
    username?: string;
    fullname?: string;
    email?: string;
    profilePhoto?: string;
}


export type { UserCreateDTO, UserUpdateDTO };