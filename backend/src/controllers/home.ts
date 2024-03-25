import { Controller, Get, Route } from 'tsoa';
import { HomePage } from '../models/home';

@Route('/')
export class HomeController extends Controller {
  /**
   * Renders home page from the view referenced by `viewName`.
   */
  @Get()
  public getHome(): HomePage {
    return {
      viewName: 'index',
      title: 'Express',
    };
  }
}
