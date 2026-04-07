import { prisma } from "../../../prisma/lib/client";
import { UserCreateDTO, UserUpdateDTO } from "./dto/user.dto";

export const createUser = async (data: UserCreateDTO) => {
    return prisma.user.create({
        data: {
            username: data.username,
            fullName: data.fullname,
            email: data.email,
            profilePic: data.profilePhoto
        }
    });
};

export const updateUser = async (id: number, data: UserUpdateDTO) => {
    return prisma.user.update({
        where: { id },
        data: {
            username: data.username,
            fullName: data.fullname,
            email: data.email,
            profilePic: data.profilePhoto
        }
    });
};
