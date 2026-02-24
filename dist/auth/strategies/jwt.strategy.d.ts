import { ConfigService } from '@nestjs/config';
import { IJwtPayload } from '../interface/userpayload.interface';
declare const JwtStrategy_base: new (...args: any) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    private configService;
    constructor(configService: ConfigService);
    validate(payload: IJwtPayload): {
        userId: number;
        email: string;
        role: string;
    };
}
export {};
