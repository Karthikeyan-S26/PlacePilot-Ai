import AuthLayout from '../../components/auth/AuthLayout';
import RegisterForm from '../../components/auth/RegisterForm';

export const metadata = {
  title: 'Sign Up - PlacePilot AI',
  description: 'Create an account to unlock custom engineering learning roadmaps and dynamic proctored placement practice.',
};

export default function Register() {
  return (
    <AuthLayout>
      <RegisterForm />
    </AuthLayout>
  );
}
