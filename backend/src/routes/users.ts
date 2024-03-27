import express, { Request, Response } from 'express';
import { UsersController } from '../controllers/users';

const router = express.Router();

/* GET users listing. */
router.get('/', function (req: Request, res: Response) {
  const users = new UsersController().getUsers();
  res.send({
    users,
  });
});

export default router;
