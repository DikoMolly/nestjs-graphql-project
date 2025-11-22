import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { LoginInput } from './dto/login.input';
import { RegisterUserInput } from './dto/register-user.input';
import { User } from '../users/entities/user.entity';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => String)
  async login(@Args('input') input: LoginInput) {
    const user = await this.authService.validateUser(input.username, input.password);
    const token = await this.authService.login(user);
    return token.access_token;
  }

  @Mutation(() => User)
  async register(@Args('input') input: RegisterUserInput) {
    return this.authService.register(input.username, input.password);
  }
}
