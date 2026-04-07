import { UserCreateDTO, UserUpdateDTO } from "./dto/user.dto";
import * as userRepository from "./user.repository";

export const createProfile = async (data: UserCreateDTO) => {
    return userRepository.createUser(data);
};

export const updateProfile = async (id: number, data: UserUpdateDTO) => {
    return userRepository.updateUser(id, data);
};
