import express, { Router } from "express";
import { EmployeeCreate } from "../controllers/createEmployee.js";

export const crudRouter = Router()

crudRouter.post("/create", EmployeeCreate);
