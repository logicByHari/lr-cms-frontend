import AuthForm from "@/components/auth/auth-form";

const Login: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-screen w-screen">
      <div className="auth-card">
        <p className="text-center py-2">Welcome Back.</p>
        <AuthForm />
      </div>
    </div>
  );
};

export default Login;
