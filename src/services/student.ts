import Student, { IStudent } from "../schemas/student";

export const createStudent = async (data: IStudent) => {
  const existing = await Student.findOne({ email: data.email });
  if (existing) throw new Error("Student already exists");
  return await Student.create(data);
};

export const getStudents = async (page = 1, limit = 5) => {
  const skip = (page - 1) * limit;
  const [students, total] = await Promise.all([
    Student.find().skip(skip).limit(limit).sort({ createdAt: -1 }),
    Student.countDocuments(),
  ]);
  return { students, total, totalPages: Math.ceil(total / limit), page, limit };
};

export const getStudentById = async (id: string) => {
  const student = await Student.findById(id);
  if (!student) throw new Error("Student not found");
  return student;
};

export const updateStudent = async (id: string, data: Partial<IStudent>) => {
  const student = await Student.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!student) throw new Error("Student not found");
  return student;
};

export const deleteStudent = async (id: string) => {
  const student = await Student.findByIdAndDelete(id);
  if (!student) throw new Error("Student not found");
  return student;
};
