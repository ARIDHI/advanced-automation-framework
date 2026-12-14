import AuthenticationPort from '../interfaces/AuthenticationPort.ts';

export default class LoginService {
    constructor(private auth: AuthenticationPort) {}

    async execute(username: string, password: string): Promise<void> {
        await this.auth.login(username, password);
    }
}