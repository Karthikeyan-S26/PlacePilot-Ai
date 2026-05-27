import AuthLayout from '../../components/auth/AuthLayout';
import LoginForm from '../../components/auth/LoginForm';

export const metadata = {
  title: 'Sign In - PlacePilot AI',
  description: 'Log in to your PlacePilot AI student portal to manage roadmaps and attempt technical assessments.',
};

export default function Login() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}
