export class UserSnapshot {
    public readonly summaryName: string;

    public constructor(
        public readonly firstName: string,
        public readonly lastName: string,
        public readonly username: string
    ) {
        this.summaryName = username ? `${firstName} ${lastName} | ${username}` : `${firstName} ${lastName}`;
    }
}