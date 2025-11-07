import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../services/firebase";

export default function Login() {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Usuario autenticado:", result.user);
      navigate("/dashboard");
    } catch (error) {
      console.error("Error al iniciar sesión con Google:", error);
      alert("Ocurrió un error al iniciar sesión");
    }
  };

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-gray-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <img
          alt="MiniStore Logo"
          src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
          className="mx-auto h-10 w-auto"
        />
        <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-gray-900">
          Bienvenido a MiniStore
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Inicia sesión con tu cuenta de Google para continuar
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <button
          onClick={handleGoogleLogin}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.94 0 7.46 1.37 10.25 3.66l7.63-7.63C37.6 1.95 31.22-.5 24 .5 14.82.5 7.05 6.1 3.63 13.78l8.9 6.93C14.2 14.67 18.8 9.5 24 9.5z"
            />
            <path
              fill="#34A853"
              d="M46.5 24.5c0-1.59-.14-3.13-.4-4.62H24v9.08h12.7c-.55 2.95-2.23 5.45-4.73 7.14l7.27 5.63c4.25-3.92 6.76-9.7 6.76-17.23z"
            />
            <path
              fill="#4A90E2"
              d="M24 48c6.48 0 11.9-2.15 15.87-5.84l-7.27-5.63c-2.02 1.35-4.63 2.15-8.6 2.15-6.61 0-12.21-4.47-14.21-10.54H3.63l-8.9 6.94C7.05 41.9 14.82 47.5 24 47.5z"
            />
            <path
              fill="#FBBC05"
              d="M9.79 28.14A14.49 14.49 0 0 1 9.5 24c0-1.43.24-2.82.65-4.14l-8.9-6.94A23.92 23.92 0 0 0 .5 24c0 3.82.89 7.43 2.48 10.64l8.9-6.94z"
            />
          </svg>
          Iniciar sesión con Google
        </button>
      </div>
    </div>
  );
}
