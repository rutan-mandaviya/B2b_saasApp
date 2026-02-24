import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    console.log('user', user);
    // Agar humne @GetUser('id') likha hai, toh sirf user.id return karega
    // Agar sirf @GetUser() likha hai, toh poora user object return karega
    return data ? user?.[data] : user;
  },
);
