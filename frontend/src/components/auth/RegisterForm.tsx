'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { Mail, User } from 'lucide-react';
import { useAppStore } from '../../lib/store';

// Shared Components
import InputField from './InputField';
import PasswordStrength from './PasswordStrength';
import StepIndicator from './StepIndicator';
import CompanySelector from './CompanySelector';
import RoleSelector from './RoleSelector';
import SkillTagInput from './SkillTagInput';

const STEPS_LABELS = ['Account', 'Academic', 'Targets'];

export default function RegisterForm() {
  const router = useRouter();
  const registerUser = useAppStore((state) => state.register);
  const authError = useAppStore((state) => state.error);

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form Fields State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    collegeName: '',
    year: 1, // Will map to numbers: 1, 2, 3, 4, 5
    branch: 'CSE',
    gpa: '',
    skills: [] as string[],
    selectedCompanies: [] as string[],
    targetRole: 'Software Engineer',
  });

  // Validation Errors State
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must contain at least 8 characters.';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.collegeName.trim()) newErrors.collegeName = 'College name is required.';
    
    const gpaValue = parseFloat(formData.gpa);
    if (!formData.gpa) {
      newErrors.gpa = 'CGPA is required.';
    } else if (isNaN(gpaValue) || gpaValue < 0 || gpaValue > 10) {
      newErrors.gpa = 'CGPA must be a valid number between 0 and 10.';
    }

    if (formData.skills.length === 0) {
      toast.error('Please add at least one skill to your portfolio.');
      newErrors.skills = 'At least one skill is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (validateStep1()) {
        setDirection(1);
        setStep(2);
      }
    } else if (step === 2) {
      if (validateStep2()) {
        setDirection(1);
        setStep(3);
      }
    }
  };

  const handleBack = () => {
    setDirection(-1);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step !== 3) return;

    if (formData.selectedCompanies.length === 0) {
      toast.error('Please target at least one recruiting company.');
      return;
    }

    setIsSubmitting(true);
    const registerPromise = registerUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      collegeName: formData.collegeName,
      year: Number(formData.year),
      branch: formData.branch,
      gpa: parseFloat(formData.gpa),
      skills: formData.skills,
      targetCompany: formData.selectedCompanies[0], // primary company
      targetRole: formData.targetRole,
    });

    toast.promise(registerPromise, {
      loading: 'Building your PlacePilot account profile...',
      success: 'Account created successfully! 🎉',
      error: (err) => err.message || 'Registration failed. Please check inputs.',
    });

    try {
      await registerPromise;
      router.push('/onboarding');
    } catch (err) {
      console.error('[Register] Submit error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Sliding Animation Configurations
  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    }),
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Header Title */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
          Create your account
        </h1>
        <p className="text-xs text-muted">
          Kickstart your personalized adaptive prep roadmap today.
        </p>
      </div>

      {/* Stepper Progress bar */}
      <StepIndicator steps={STEPS_LABELS} currentStep={step} />

      {/* Forms Container */}
      <form onSubmit={handleSubmit} className="w-full relative overflow-hidden min-h-[360px]">
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          {step === 1 && (
            <motion.div
              key="step1"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col gap-4 w-full"
            >
              <InputField
                label="Full Name"
                placeholder="Enter full name"
                leftIcon={<User className="w-4 h-4" />}
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
                error={errors.name}
              />
              <InputField
                label="Email Address"
                placeholder="student@college.edu"
                type="email"
                leftIcon={<Mail className="w-4 h-4" />}
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                error={errors.email}
              />
              <InputField
                label="Password"
                type="password"
                placeholder="At least 8 characters"
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value });
                  if (errors.password) setErrors({ ...errors, password: '' });
                }}
                error={errors.password}
              />
              <PasswordStrength password={formData.password} />
              
              <InputField
                label="Confirm Password"
                type="password"
                placeholder="Repeat password"
                value={formData.confirmPassword}
                onChange={(e) => {
                  setFormData({ ...formData, confirmPassword: e.target.value });
                  if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' });
                }}
                error={errors.confirmPassword}
              />

              <button
                type="button"
                onClick={handleNext}
                className="w-full text-sm font-semibold py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.01] transition-all duration-200 mt-4 select-none cursor-pointer text-center"
              >
                Continue &rarr;
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col gap-4 w-full"
            >
              <InputField
                label="College Name"
                placeholder="e.g. VIT Vellore"
                value={formData.collegeName}
                onChange={(e) => {
                  setFormData({ ...formData, collegeName: e.target.value });
                  if (errors.collegeName) setErrors({ ...errors, collegeName: '' });
                }}
                error={errors.collegeName}
              />

              <div className="grid grid-cols-2 gap-4">
                {/* Year Dropdown */}
                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-xs font-semibold text-white/80 select-none">
                    Current Year
                  </label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                    className="w-full text-xs font-semibold px-4 py-3.5 rounded-xl border border-white/5 bg-card/60 text-white focus:border-primary/40 focus:outline-none transition-all duration-150 cursor-pointer"
                  >
                    <option value={1}>1st Year</option>
                    <option value={2}>2nd Year</option>
                    <option value={3}>3rd Year</option>
                    <option value={4}>4th Year</option>
                    <option value={5}>Final Year</option>
                  </select>
                </div>

                {/* Branch Dropdown */}
                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-xs font-semibold text-white/80 select-none">
                    Engineering Branch
                  </label>
                  <select
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    className="w-full text-xs font-semibold px-4 py-3.5 rounded-xl border border-white/5 bg-card/60 text-white focus:border-primary/40 focus:outline-none transition-all duration-150 cursor-pointer"
                  >
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                    <option value="EEE">EEE</option>
                    <option value="Mech">Mech</option>
                    <option value="Civil">Civil</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <InputField
                label="Current CGPA / GPA"
                placeholder="e.g. 8.45"
                type="number"
                step="0.01"
                min="0"
                max="10"
                value={formData.gpa}
                onChange={(e) => {
                  setFormData({ ...formData, gpa: e.target.value });
                  if (errors.gpa) setErrors({ ...errors, gpa: '' });
                }}
                error={errors.gpa}
              />

              {/* Tag Input for Skills */}
              <SkillTagInput
                skills={formData.skills}
                onChange={(tags) => setFormData({ ...formData, skills: tags })}
              />

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-3 w-full mt-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className="col-span-1 border border-white/5 hover:border-white/10 text-xs font-semibold py-3.5 rounded-xl bg-white/5 text-white/95 text-center transition-all cursor-pointer"
                >
                  &larr; Back
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="col-span-2 text-xs font-semibold py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg text-center transition-all cursor-pointer"
                >
                  Continue &rarr;
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col gap-6 w-full"
            >
              {/* Companies grid */}
              <CompanySelector
                selectedCompanies={formData.selectedCompanies}
                onChange={(companies) => setFormData({ ...formData, selectedCompanies: companies })}
              />

              {/* Roles list */}
              <RoleSelector
                selectedRole={formData.targetRole}
                onChange={(role) => setFormData({ ...formData, targetRole: role })}
              />

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-3 w-full mt-4">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={isSubmitting}
                  className="col-span-1 border border-white/5 hover:border-white/10 text-xs font-semibold py-3.5 rounded-xl bg-white/5 text-white/95 text-center transition-all cursor-pointer disabled:opacity-40"
                >
                  &larr; Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || formData.selectedCompanies.length === 0}
                  className="col-span-2 text-xs font-semibold py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg text-center transition-all cursor-pointer disabled:opacity-40 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Seeding Roadmap...
                    </>
                  ) : (
                    'Create My Account'
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      {/* Redirect footer linkage */}
      <div className="text-center mt-4">
        <p className="text-xs text-muted">
          Already have an account?{' '}
          <a href="/login" className="text-primary-light font-bold hover:underline select-none">
            Sign In &rarr;
          </a>
        </p>
      </div>
    </div>
  );
}
