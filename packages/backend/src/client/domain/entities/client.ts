import { ClientType } from "./client-type";

export class Client {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly type: ClientType,
  ) {}
}