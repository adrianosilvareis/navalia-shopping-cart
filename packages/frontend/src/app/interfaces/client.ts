export enum ClientType {
    COMMON = 'COMMON',
    VIP = 'VIP',
}

export interface Client {
    id: string,
    name: string,
    email: string,
    type: ClientType,
}
