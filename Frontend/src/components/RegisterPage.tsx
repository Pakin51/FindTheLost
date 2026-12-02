import { useState, type SyntheticEvent } from "react";
import { Link, useNavigate } from "react-router";
import { ApiError, registerUser } from "../services/api";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [tel, setTel] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !username.trim() || !tel.trim() || !password) {
      setError("กรุณากรอก Email, Username, Tel. และ Password ให้ครบถ้วน");
      return;
    }

    // เบอร์โทรต้องมีตัวเลข 10 หลัก (ไม่นับเครื่องหมาย -)
    if (!/^\d{10}$/.test(tel.replace(/-/g, ""))) {
      setError("เบอร์โทรไม่ถูกต้อง (ต้องเป็นตัวเลข 10 หลัก)");
      return;
    }

    setIsLoading(true);
    try {
      await registerUser({
        email: email.trim(),
        name: username.trim(),
        tel: tel.trim(),
        password,
      });

      navigate("/login", {
        state: { message: "ลงทะเบียนสำเร็จ กรุณาเข้าสู่ระบบ" },
      });
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("เกิดข้อผิดพลาดในการลงทะเบียน");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8] flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md min-h-135 bg-[#edf5ff] border border-gray-300 rounded-3xl px-8 py-12 shadow-sm flex flex-col">
        <h1 className="text-2xl font-medium text-center text-gray-900 mb-8">
          Register
        </h1>

        {error && (
          <div className="mb-4 rounded-xl bg-red-100 border border-red-300 px-4 py-2.5 text-sm text-red-700 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm text-gray-800 mb-1.5 pl-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              required
              className="w-full rounded-full bg-white px-5 py-2.5 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-[#6694ff]"
            />
          </div>

          <div>
            <label
              htmlFor="username"
              className="block text-sm text-gray-800 mb-1.5 pl-1"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ชื่อผู้ใช้งาน"
              required
              className="w-full rounded-full bg-white px-5 py-2.5 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-[#6694ff]"
            />
          </div>

          <div>
            <label
              htmlFor="tel"
              className="block text-sm text-gray-800 mb-1.5 pl-1"
            >
              Tel.
            </label>
            <input
              id="tel"
              type="tel"
              inputMode="tel"
              maxLength={12}
              value={tel}
              // อนุญาตเฉพาะตัวเลขและเครื่องหมาย - เท่านั้น
              onChange={(e) => setTel(e.target.value.replace(/[^0-9-]/g, ""))}
              placeholder="08x-xxx-xxxx"
              required
              className="w-full rounded-full bg-white px-5 py-2.5 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-[#6694ff]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm text-gray-800 mb-1.5 pl-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full rounded-full bg-white px-5 py-2.5 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-[#6694ff]"
            />
          </div>

          <div className="pt-4 flex justify-center">
            <button
              type="submit"
              disabled={isLoading}
              className="w-40 rounded-full bg-[#6694ff] hover:bg-[#5282f5] disabled:opacity-60 text-white text-sm font-medium py-2.5 transition-colors cursor-pointer"
            >
              {isLoading ? "Registering..." : "Register"}
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-gray-800">
          Already have an account? Go{" "}
          <Link
            to="/login"
            className="text-[#4c82fb] underline hover:text-[#3367e0]"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}