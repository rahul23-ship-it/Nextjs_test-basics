import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({connectionString: process.env.DATABASE_URL})

const prismaClient = new PrismaClient({adapter}) ;

export async function POST(req: NextRequest) {
  const data = await req.json();

  await prismaClient.user.create({ data: {
    username: data.username ,
    password : data.password
  }})

  return NextResponse.json({
    message: "User signed up"
  });
}


export async function GET(req: NextRequest){
  const data = await req.json();

  return NextResponse.json({
    data
  })
}