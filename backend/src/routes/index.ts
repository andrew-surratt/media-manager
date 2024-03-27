import express, { Request, Response } from 'express';
import { HomeController } from '../controllers/home';

const router = express.Router();

/* GET home page. */
router.get('/', function (req: Request, res: Response) {
  const home = new HomeController().getHome();
  res.render(home.viewName, { title: home.title });
});

export default router;
