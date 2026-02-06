import { Request, Response } from "express";
import * as StudentService from "../services/student";

export const createStudent = async (req: Request, res: Response) => {
  try {
    const student = await StudentService.createStudent(req.body);
    res.status(201).json(student);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getStudents = async (req: Request, res: Response) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const result = await StudentService.getStudents(page, limit);
    res.status(200).json(result);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getStudentById = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const student = await StudentService.getStudentById(id);
    res.status(200).json(student);
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
};

export const updateStudent = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const student = await StudentService.updateStudent(id, req.body);
    res.status(200).json(student);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    await StudentService.deleteStudent(id);
    res.status(200).json({ message: "Student deleted successfully" });
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
};
