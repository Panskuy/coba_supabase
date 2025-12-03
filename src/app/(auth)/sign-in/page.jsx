import { signIn } from "@/lib/auth";

export default function SignIn() {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("google");
      }}
      className="flex justify-center items-center h-screen"
    >
      <button
        type="submit"
        className="flex items-center gap-3 px-6 py-3 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-shadow shadow-md hover:shadow-lg"
      >
        <svg
          className="w-6 h-6"
          viewBox="0 0 533.5 544.3"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="#4285F4"
            d="M533.5 278.4c0-18.7-1.5-36.8-4.4-54.4H272v102.9h147.4c-6.3 33.8-25.1 62.5-53.8 81.6v67h86.9c50.9-46.8 81-116 81-197.1z"
          />
          <path
            fill="#34A853"
            d="M272 544.3c72.6 0 133.5-24 178-65.4l-86.9-67c-24.1 16.2-55 25.9-91.1 25.9-69.9 0-129.3-47.3-150.6-110.6H33v69.5C77.6 481 167.6 544.3 272 544.3z"
          />
          <path
            fill="#FBBC04"
            d="M121.4 326.2c-5-15.2-7.9-31.4-7.9-48 0-16.7 2.9-32.8 7.9-48V160.7H33c-16.1 31.9-25.3 67.7-25.3 107.5 0 39.8 9.2 75.6 25.3 107.5l88.4-49.5z"
          />
          <path
            fill="#EA4335"
            d="M272 107.7c39.5 0 75 13.6 103 40.3l77.1-77.1C398.7 24.4 339.6 0 272 0 167.6 0 77.6 63.3 33 160.7l88.4 49.5c21.3-63.3 80.7-110.6 150.6-110.6z"
          />
        </svg>
        Sign in with Google
      </button>
    </form>
  );
}
