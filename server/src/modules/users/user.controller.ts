import express, { Request, Response } from 'express';
import * as userService from './user.service';
import { UserCreateDTO, UserUpdateDTO } from './dto/user.dto';
const router = express.Router();

//? Auth methods

router.post('/profile/create', async (req: Request, res: Response) => {
    try {
        const data = req.body as UserCreateDTO;
        const user = await userService.createProfile(data);
        res.json({ success: true, user });
    } catch (error: Error | any) {
        res.status(500).json({ success: false, message: 'Failed to create profile', error: error.message});
    }
});

router.put('/profile/update/:id', async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string, 10);
        const data = req.body as UserUpdateDTO;
        const user = await userService.updateProfile(id, data);
        res.json({ success: true, user });
    } catch (error: Error | any) {
        res.status(500).json({ success: false, message: 'Failed to update profile', error: error.message });
    }
});

export default router;