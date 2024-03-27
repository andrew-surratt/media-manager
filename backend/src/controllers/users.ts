import { Controller, Get, Route } from 'tsoa';
import { User } from '../models/users';

@Route('users')
export class UsersController extends Controller {
  /**
   * Retrieves list of all users.
   */
  @Get()
  public getUsers(): User[] {
    return [
      {
        id: crypto.randomUUID(),
        name: 'Jon',
      },
      {
        id: crypto.randomUUID(),
        name: 'Jonny',
      },
    ];
  }
}
