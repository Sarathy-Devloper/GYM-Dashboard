import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = (data) => {
    const userData = JSON.parse(localStorage.getItem(data.email));
    if (userData) {
      if (userData.password === data.password) {
        console.log(`${userData.name} You Are Successfully Logged In`);
        navigate("/ecommerce");
      } else {
        alert("Email or Password is not matching with our record");
      }
    } else {
      alert("Email or Password is not matching with our record");
    }
  };

  const handleRegister = () => {
    navigate("/register");
  };

  return (
    <>
      <form className="App" onSubmit={handleSubmit(onSubmit)}>
        <input
          type="email"
          {...register("email", { required: true })}
          placeholder="Email"
        />
        {errors.email && (
          <span style={{ color: "red", display: "block" }}>
            * Email is required
          </span>
        )}

        <input
          type="password"
          {...register("password", { required: true })}
          placeholder="Password"
        />
        {errors.password && (
          <span style={{ color: "red", display: "block" }}>
            * Password is required
          </span>
        )}

        <button
          type="submit"
          style={{ backgroundColor: "#a1eafb", padding: 8, }}
        >
          Login
        </button>
        <button
          type="button"
          style={{ backgroundColor: "#a1eafb", padding: 4 }}
          onClick={handleRegister}
        >
          Sign Up?
        </button>
      </form>
    </>
  );
}

export default Login;
