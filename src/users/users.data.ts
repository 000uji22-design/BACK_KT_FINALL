import { User } from "./users.types.js";
import { Role } from "./role.enum.js";
import { v4 as uuid } from "uuid";

export const users:User[]=[
    {id:uuid(), name: "cto-to_1", password: "qawsed", role: Role.ADMIN},
    {id:uuid(), name: "cto-to_2",password: "asdf",role: Role.USER},
    {id:uuid(), name: "cto-to_3",password: "azsxdc", role: Role.USER},     
]