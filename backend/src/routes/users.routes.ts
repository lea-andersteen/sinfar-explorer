
import { Router } from "express";
import { verifyToken } from './../middleware/authMiddleware';
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  login
} from "./../controllers/UserController";

const router = Router();

router.post("/register", createUser);
router.get("/", verifyToken,getUsers);
router.get("/:id_user", verifyToken,getUserById);
router.put("/:id_user", verifyToken,updateUser);
router.delete("/:id_user", verifyToken,deleteUser);
router.post("/login",login)

export default router;
