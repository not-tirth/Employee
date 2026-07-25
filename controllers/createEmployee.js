import { Employee } from "../model/employeeSchema.js";
export const EmployeeCreate = async (req, res) => {
  try {
    const { name, email, age, department, salary } = req.body;
    if (!name || !email || !age || !department || !salary) {
      return res.json({
        status: false,
        message: "Field Missing",
      });
    }

    const employeInDb = await Employee.find({ email });
    if (employeInDb) {
      return res.json({
        status: false,
        message: "Already exist",
      });
    }
    await Employee.create({ name, email, age, department, salary });
    return res.status(201).json({
      success: true,
      message: "Employee Created",
    });
  } catch (error) {
    return res.json({
      status: false,
      message: "Error",
    });
  }
};
