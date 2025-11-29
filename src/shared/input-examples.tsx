'use client';

import { useState } from 'react';

import {
  Calendar,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  Phone,
  Search,
  User,
} from 'lucide-react';

import { SharedInput } from '@/shared';

export const InputExamples = () => {
  const [showPassword] = useState(false);

  return (
    <div className='mx-auto max-w-4xl space-y-8 p-8'>
      <h1 className='mb-8 text-3xl font-bold text-gray-900'>
        Shared Input Component Examples
      </h1>

      {/* Basic Inputs */}
      <section>
        <h2 className='mb-4 text-xl font-semibold text-gray-800'>
          Basic Inputs
        </h2>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <SharedInput
            label='Name'
            placeholder='Enter your name'
            helperText='This is a helper text'
          />
          <SharedInput
            label='Email'
            placeholder='Enter your email'
            type='email'
            icon={Mail}
            iconPosition='left'
          />
        </div>
      </section>

      {/* Input Variants */}
      <section>
        <h2 className='mb-4 text-xl font-semibold text-gray-800'>
          Input Variants
        </h2>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
          <SharedInput
            label='Default'
            placeholder='Default variant'
            variant='default'
          />
          <SharedInput
            label='Outlined'
            placeholder='Outlined variant'
            variant='outlined'
          />
          <SharedInput
            label='Filled'
            placeholder='Filled variant'
            variant='filled'
          />
        </div>
      </section>

      {/* Input Sizes */}
      <section>
        <h2 className='mb-4 text-xl font-semibold text-gray-800'>
          Input Sizes
        </h2>
        <div className='space-y-4'>
          <SharedInput
            label='Small'
            placeholder='Small size'
            size='sm'
            icon={User}
            iconPosition='left'
          />
          <SharedInput
            label='Medium (Default)'
            placeholder='Medium size'
            size='md'
            icon={User}
            iconPosition='left'
          />
          <SharedInput
            label='Large'
            placeholder='Large size'
            size='lg'
            icon={User}
            iconPosition='left'
          />
        </div>
      </section>

      {/* Icon Positions */}
      <section>
        <h2 className='mb-4 text-xl font-semibold text-gray-800'>
          Icon Positions
        </h2>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <SharedInput
            label='Left Icon'
            placeholder='Search...'
            icon={Search}
            iconPosition='left'
          />
          <SharedInput
            label='Right Icon'
            placeholder='Search...'
            icon={Search}
            iconPosition='right'
          />
        </div>
      </section>

      {/* Error States */}
      <section>
        <h2 className='mb-4 text-xl font-semibold text-gray-800'>
          Error States
        </h2>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <SharedInput
            label='Email'
            placeholder='Enter your email'
            type='email'
            error='Please enter a valid email address'
            icon={Mail}
            iconPosition='left'
          />
          <SharedInput
            label='Password'
            placeholder='Enter your password'
            type='password'
            error='Password must be at least 8 characters'
            icon={Lock}
            iconPosition='left'
          />
        </div>
      </section>

      {/* Complex Examples */}
      <section>
        <h2 className='mb-4 text-xl font-semibold text-gray-800'>
          Complex Examples
        </h2>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <SharedInput
            label='Phone Number'
            placeholder='+1 (555) 123-4567'
            type='tel'
            icon={Phone}
            iconPosition='left'
            helperText='Include country code'
          />
          <SharedInput
            label='Location'
            placeholder='Enter your address'
            icon={MapPin}
            iconPosition='left'
            variant='filled'
          />
        </div>
      </section>

      {/* Password with Toggle */}
      <section>
        <h2 className='mb-4 text-xl font-semibold text-gray-800'>
          Password with Toggle
        </h2>
        <div className='max-w-md'>
          <SharedInput
            label='Password'
            placeholder='Enter your password'
            type={showPassword ? 'text' : 'password'}
            icon={showPassword ? EyeOff : Eye}
            iconPosition='right'
            iconClassName='cursor-pointer hover:text-gray-600'
            helperText='Click the eye icon to toggle visibility'
          />
        </div>
      </section>

      {/* Search Bar Example */}
      <section>
        <h2 className='mb-4 text-xl font-semibold text-gray-800'>
          Search Bar Example
        </h2>
        <div className='rounded-xl bg-white p-6 shadow-lg'>
          <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
            <SharedInput
              placeholder='What service do you need?'
              icon={Search}
              iconPosition='left'
              size='lg'
            />
            <SharedInput
              placeholder='Where?'
              icon={MapPin}
              iconPosition='left'
              size='lg'
            />
            <SharedInput
              placeholder='When?'
              type='date'
              icon={Calendar}
              iconPosition='left'
              size='lg'
            />
          </div>
        </div>
      </section>
    </div>
  );
};
