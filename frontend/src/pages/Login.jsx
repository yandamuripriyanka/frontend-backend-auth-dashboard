import api from "../api/api";

export default function Login() {
  const submit = async e => {
    e.preventDefault();
    const res = await api.post("/auth/login", {
      email: e.target.email.value,
      password: e.target.password.value
    });
    localStorage.setItem("token", res.data.token);
    window.location = "/";
  };

  return (
    <form onSubmit={submit}>
      <input name="email" placeholder="Email" required />
      <input name="password" type="password" required />
      <button>Login</button>
    </form>
  );
}
