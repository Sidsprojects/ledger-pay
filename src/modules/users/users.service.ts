import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { DatabaseService } from 'src/db/database.service';
import { CreateUserDTO } from './users.dto';
import { accounts, users } from 'src/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from "bcrypt";
import { create } from 'domain';

@Injectable()
export class UsersService {
    constructor(
        private dbService: DatabaseService
    ) { }

    async createUser(payload: CreateUserDTO) {

        const userEmail = payload?.email ?? ''
        const rawPassword = payload?.password ?? ''

        if (userEmail != '') {
            try {

                const userExists = await this.dbService.db.select().from(users).where(eq(users.email, userEmail)).limit(1);

                //userExists will always be an array sid so userExists.length is a good way
                if (userExists?.length > 0) {
                    return `User already Exists`
                }

            } catch (error) {

                throw new BadRequestException(`Error in DB Connection:- ${error}`)
            }

        } else {
            throw new BadRequestException(`Email Not Recieved - Please enter complete the email`)
        }

        const saltRounds = 10
        const passwordHash = await bcrypt.hash(rawPassword, saltRounds);

        try {
            return await this.dbService.db.transaction(async (tx) => {
                
                const [createdUser] = await tx.insert(users).values({
                    name: payload?.name ?? '',
                    email: payload?.email ?? '',
                    passwordHash,
                }).returning({id: users.id})

                await tx.insert(accounts).values({
                    userId: createdUser?.id ?? '',
                    currency: "INR",
                    status: "ACTIVE",
                })

                return createdUser ?? {}
            });
        } catch (error: any) {
            throw new InternalServerErrorException(error instanceof Error
                ? error.message
                : "Unknown error");
        }

    }
}
