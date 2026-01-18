import dotenv from 'dotenv'

dotenv.config();

const secret=process.env.JWT_SECRET;

if(!secret){
    throw new Error("env secret don't exsit in .env file")

}

export const jwtSecret:string=secret;