'use client';

import { useState } from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loading } from '@/components/ui/loading';
import { useSignIn } from '@/hooks';

export const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirectTo') ?? '/dashboard';
  const signIn = useSignIn();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await signIn.mutateAsync({
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe,
      });

      if (response.error) {
        return; // Error is handled by the mutation
      }

      if (response.user) {
        // Use window.location for full page reload to ensure session is available to middleware
        // This ensures the middleware can properly authenticate the user
        window.location.href = redirectTo;
      }
    } catch (error) {
      // Error is handled by the mutation
      console.error('Login error:', error);
    }
  };

  return (
    <form onSubmit={(e) => { void onSubmit(e); }} className='space-y-6'>
      {signIn.error && (
        <div className='bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm'>
          {signIn.error.message || 'An error occurred during login'}
        </div>
      )}

      <div>
        <label
          htmlFor='email'
          className='block text-sm font-medium text-gray-700'
        >
          Email address
        </label>
        <div className='mt-1'>
          <Input
            id='email'
            name='email'
            type='email'
            autoComplete='email'
            placeholder='Enter your email'
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div>
        <label
          htmlFor='password'
          className='block text-sm font-medium text-gray-700'
        >
          Password
        </label>
        <div className='mt-1'>
          <Input
            id='password'
            name='password'
            type='password'
            autoComplete='current-password'
            placeholder='Enter your password'
            value={formData.password}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div className='flex items-center justify-between'>
        <div className='flex items-center'>
          <input
            id='remember-me'
            name='rememberMe'
            type='checkbox'
            checked={formData.rememberMe}
            onChange={handleInputChange}
            className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded'
          />
          <label
            htmlFor='remember-me'
            className='ml-2 block text-sm text-gray-900'
          >
            Remember me
          </label>
        </div>

        <div className='text-sm'>
          <a
            href='/forgot-password'
            className='font-medium text-blue-600 hover:text-blue-500'
          >
            Forgot your password?
          </a>
        </div>
      </div>

      <div>
        <Button type='submit' disabled={signIn.isPending} className='w-full'>
          {signIn.isPending ? <Loading /> : 'Sign in'}
        </Button>
      </div>
    </form>
  );
};
