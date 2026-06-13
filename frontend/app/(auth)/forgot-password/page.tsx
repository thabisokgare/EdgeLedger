'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';

const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const email = watch('email');

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    try {
      // Mock implementation - in real app, this would call an API endpoint
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitted(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <>
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm text-center">
          <div className="mb-4 text-4xl">📧</div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Check your email</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            We've sent a password reset link to <strong>{email}</strong>
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            The link will expire in 24 hours. If you don't see the email, check your spam folder.
          </p>

          <Link href={ROUTES.LOGIN}>
            <Button className="w-full">Back to sign in</Button>
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Reset your password</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Enter your email address and we'll send you a link to reset your password.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            {...register('email')}
            error={errors.email?.message}
            required
          />

          <Button type="submit" isLoading={isLoading} className="w-full">
            Send reset link
          </Button>
        </form>
      </div>

      <div className="mt-6 text-center">
        <Link href={ROUTES.LOGIN} className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium">
          Back to sign in
        </Link>
      </div>
    </>
  );
}
