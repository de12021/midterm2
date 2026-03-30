import { useState } from "react";
import { useUsers } from "../../context/UserContext";
import "./UserForm.css";

function UserForm() {
  const { addUser } = useUsers();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    age: ""
  });

  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const err = {};
    if (!form.firstName) err.firstName = "Required";
    if (!form.lastName) err.lastName = "Required";
    if (!form.email.includes("@")) err.email = "Invalid email";
    if (form.age <= 0) err.age = "Invalid age";
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);

    if (Object.keys(err).length) return;

    addUser({
      ...form,
      id: Date.now(),
      age: Number(form.age),
      image: "https://dummyjson.com/icon/user/128"
    });

    setForm({ firstName: "", lastName: "", email: "", age: "" });
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h2>Add User</h2>

      <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} />
      <p className="error">{errors.firstName}</p>

      <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} />
      <p className="error">{errors.lastName}</p>

      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <p className="error">{errors.email}</p>

      <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} />
      <p className="error">{errors.age}</p>

      <button>Add</button>
    </form>
  );
}
export default UserForm;