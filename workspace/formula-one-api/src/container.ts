import "reflect-metadata";
import { container } from "tsyringe";
import { PrismaClient } from "@prisma/client";
import prisma from "./database/prisma";

container.registerInstance<PrismaClient>(PrismaClient, prisma);
