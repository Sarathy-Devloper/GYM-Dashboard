import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = (data) => {
    const existingUser = JSON.parse(localStorage.getItem(data.email));
    if (existingUser) {
      alert("Email is already registered!");
    } else {
      const userData = {
        name: data.name,
        email: data.email,
        password: data.password,
      };
      localStorage.setItem(data.email, JSON.stringify(userData));
      alert(`${data.name}, you are successfully registered!`);
      navigate("/login");
    }
  };

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <>
      <form className="App" onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          {...register("name", { required: true })}
          placeholder="Name"
        />
        {errors.name && <span style={{ color: "red" }}>*Name* is mandatory</span>}

        <input
          type="email"
          {...register("email", { required: true })}
          placeholder="Email"
        />
        {errors.email && <span style={{ color: "red" }}>Email is required</span>}

        <input
          type="password"
          {...register("password", { required: true })}
          placeholder="Password"
        />
        {errors.password && <span style={{ color: "red" }}>Password is required</span>}

        <br />
        <button type="submit" style={{ backgroundColor: "#a1eafb", padding: 8 }}>
          Submit
        </button>
        <button type="button" style={{ backgroundColor: "#a8a1fb52", padding: 8, borderRadius:10}} onClick={handleLogin}>
          Sign In
        </button>
      </form>
    </>
  );
}

export default Register;
