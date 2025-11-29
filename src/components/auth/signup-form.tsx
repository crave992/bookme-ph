'use client';

import { useState } from 'react';

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loading } from '@/components/ui/loading';
import { useSignUp } from '@/hooks';

export const SignupForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    role: 'user' as const,
  });
  const router = useRouter();
  const signUp = useSignUp();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      return; // Will be handled by form validation
    }

    if (formData.password.length < 8) {
      return; // Will be handled by form validation
    }

      try {
      const response = await signUp.mutateAsync({
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone || undefined,
        role: formData.role,
      });

      if (response.user && !response.error) {
        // User is automatically logged in, redirect to dashboard
        window.location.href = '/dashboard';
      } else if (response.message && !response.error) {
        // Email verification required, redirect to login after showing message
        setTimeout(() => {
          router.push('/login');
        }, 3000);
      }
    } catch (error) {
      // Error is handled by the mutation
      console.error('Signup error:', error);
    }
  };

  return (
    <form onSubmit={(e) => { void onSubmit(e); }} className='space-y-6'>
      {signUp.error && (
        <div className='bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm'>
          {signUp.error.message || 'An error occurred during signup'}
        </div>
      )}

      {signUp.data?.message && (
        <div className='bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-md text-sm'>
          {signUp.data.message}
        </div>
      )}

      <div className='grid grid-cols-2 gap-4'>
        <div>
          <label
            htmlFor='firstName'
            className='block text-sm font-medium text-gray-700'
          >
            First name
          </label>
          <div className='mt-1'>
            <Input
              id='firstName'
              name='firstName'
              type='text'
              autoComplete='given-name'
              placeholder='First name'
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor='lastName'
            className='block text-sm font-medium text-gray-700'
          >
            Last name
          </label>
          <div className='mt-1'>
            <Input
              id='lastName'
              name='lastName'
              type='text'
              autoComplete='family-name'
              placeholder='Last name'
              value={formData.lastName}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
      </div>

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
          htmlFor='phone'
          className='block text-sm font-medium text-gray-700'
        >
          Phone number (optional)
        </label>
        <div className='mt-1'>
          <Input
            id='phone'
            name='phone'
            type='tel'
            autoComplete='tel'
            placeholder='Enter your phone number'
            value={formData.phone}
            onChange={handleInputChange}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor='role'
          className='block text-sm font-medium text-gray-700'
        >
          Account type
        </label>
        <div className='mt-1'>
          <select
            id='role'
            name='role'
            value={formData.role}
            onChange={handleInputChange}
            className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500'
          >
            <option value='user'>Customer</option>
            <option value='provider'>Service Provider</option>
          </select>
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
            autoComplete='new-password'
            placeholder='Create a password'
            value={formData.password}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div>
        <label
          htmlFor='confirmPassword'
          className='block text-sm font-medium text-gray-700'
        >
          Confirm password
        </label>
        <div className='mt-1'>
          <Input
            id='confirmPassword'
            name='confirmPassword'
            type='password'
            autoComplete='new-password'
            placeholder='Confirm your password'
            value={formData.confirmPassword}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div className='flex items-center'>
        <input
          id='terms'
          type='checkbox'
          required
          className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded'
        />
        <label htmlFor='terms' className='ml-2 block text-sm text-gray-900'>
          I agree to the{' '}
          <a href='/terms' className='text-blue-600 hover:text-blue-500'>
            Terms of Service
          </a>{' '}
          and{' '}
          <a href='/privacy' className='text-blue-600 hover:text-blue-500'>
            Privacy Policy
          </a>
        </label>
      </div>

      <div>
        <Button type='submit' disabled={signUp.isPending} className='w-full'>
          {signUp.isPending ? <Loading /> : 'Create account'}
        </Button>
      </div>
    </form>
  );
};
