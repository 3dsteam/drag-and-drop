import { nanoid } from "nanoid";
import { faker } from "@faker-js/faker";

export interface IUser {
    id: number | string;
    name: string;
    email: string;
    age: Date;
}

export const User = {
    create: (): IUser => ({
        id: nanoid(),
        name: faker.person.fullName(),
        email: faker.internet.email(),
        age: faker.date.birthdate(),
    }),
};
