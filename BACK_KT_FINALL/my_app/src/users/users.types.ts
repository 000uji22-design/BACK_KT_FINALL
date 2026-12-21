import { Role } from "./role.enum.js"

export type User = {
    id: string,
    name: string
    password:string
    role: Role

    refreshTokenHsh?:string
}