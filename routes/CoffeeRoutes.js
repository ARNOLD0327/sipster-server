import{Router}from "express";
import { createCoffee, deleteCoffee, findCoffeeById, getAllCoffees, updateCoffee } from "../controllers/CoffeeController.js";
const router=Router();
router.post("/store",createCoffee);
router.get("/store", getAllCoffees);
router.delete("/store/:id", deleteCoffee);
router.get("/store/:id", findCoffeeById);
router.put("/store/:id",updateCoffee);
export default router;