import { Router } from "express";
import * as StudentController from "../controller/studentController";

const router = Router();

router.post("/", StudentController.createStudent);
router.get("/", StudentController.getStudents);
router.get("/:id", StudentController.getStudentById);
router.put("/:id", StudentController.updateStudent);
router.delete("/:id", StudentController.deleteStudent);

export default router;
