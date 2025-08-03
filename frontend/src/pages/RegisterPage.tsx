import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Mail, Lock, User, Phone, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

interface RegisterForm {
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  name: string;
  age: number;
  gender: string;
  sexual_orientation: string;
  nationality: string;
  county: string;
  city: string;
  area: string;
  location: string;
  bio: string;
}

const RegisterPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterForm>();

  const password = watch('password');

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        toast.success('Registration successful! Please check your email for verification.');
        navigate('/login');
      } else {
        const error = await response.json();
        toast.error(error.message || 'Registration failed');
      }
    } catch (error) {
      toast.error('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Register - SweetMummy</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Join SweetMummy</h1>
              <p className="mt-2 text-gray-600">
                Create your escort profile and start earning
              </p>
            </div>

            <div className="card">
              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Account Information */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Account Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="form-group">
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            id="email"
                            type="email"
                            className="input pl-10"
                            placeholder="Enter your email"
                            {...register('email', {
                              required: 'Email is required',
                              pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Invalid email address',
                              },
                            })}
                          />
                        </div>
                        {errors.email && <p className="form-error">{errors.email.message}</p>}
                      </div>

                      <div className="form-group">
                        <label htmlFor="phone" className="form-label">Phone Number</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Phone className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            id="phone"
                            type="tel"
                            className="input pl-10"
                            placeholder="Enter your phone number"
                            {...register('phone', {
                              required: 'Phone number is required',
                            })}
                          />
                        </div>
                        {errors.phone && <p className="form-error">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="form-group">
                        <label htmlFor="password" className="form-label">Password</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            className="input pl-10 pr-10"
                            placeholder="Create a password"
                            {...register('password', {
                              required: 'Password is required',
                              minLength: {
                                value: 6,
                                message: 'Password must be at least 6 characters',
                              },
                            })}
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <EyeOff className="h-5 w-5 text-gray-400" />
                            ) : (
                              <Eye className="h-5 w-5 text-gray-400" />
                            )}
                          </button>
                        </div>
                        {errors.password && <p className="form-error">{errors.password.message}</p>}
                      </div>

                      <div className="form-group">
                        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            id="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            className="input pl-10 pr-10"
                            placeholder="Confirm your password"
                            {...register('confirmPassword', {
                              required: 'Please confirm your password',
                              validate: (value) =>
                                value === password || 'Passwords do not match',
                            })}
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-5 w-5 text-gray-400" />
                            ) : (
                              <Eye className="h-5 w-5 text-gray-400" />
                            )}
                          </button>
                        </div>
                        {errors.confirmPassword && (
                          <p className="form-error">{errors.confirmPassword.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="form-group">
                        <label htmlFor="name" className="form-label">Full Name</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            id="name"
                            type="text"
                            className="input pl-10"
                            placeholder="Enter your full name"
                            {...register('name', {
                              required: 'Name is required',
                              minLength: {
                                value: 2,
                                message: 'Name must be at least 2 characters',
                              },
                            })}
                          />
                        </div>
                        {errors.name && <p className="form-error">{errors.name.message}</p>}
                      </div>

                      <div className="form-group">
                        <label htmlFor="age" className="form-label">Age</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            id="age"
                            type="number"
                            className="input pl-10"
                            placeholder="Enter your age"
                            {...register('age', {
                              required: 'Age is required',
                              min: { value: 18, message: 'Must be at least 18 years old' },
                              max: { value: 100, message: 'Invalid age' },
                            })}
                          />
                        </div>
                        {errors.age && <p className="form-error">{errors.age.message}</p>}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="form-group">
                        <label htmlFor="gender" className="form-label">Gender</label>
                        <select
                          id="gender"
                          className="input"
                          {...register('gender', { required: 'Gender is required' })}
                        >
                          <option value="">Select gender</option>
                          <option value="female">Female</option>
                          <option value="male">Male</option>
                          <option value="transgender">Transgender</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.gender && <p className="form-error">{errors.gender.message}</p>}
                      </div>

                      <div className="form-group">
                        <label htmlFor="sexual_orientation" className="form-label">Sexual Orientation</label>
                        <input
                          id="sexual_orientation"
                          type="text"
                          className="input"
                          placeholder="e.g., Straight, Gay, Bisexual"
                          {...register('sexual_orientation')}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Location Information */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Location Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="form-group">
                        <label htmlFor="nationality" className="form-label">Nationality</label>
                        <input
                          id="nationality"
                          type="text"
                          className="input"
                          placeholder="Enter your nationality"
                          {...register('nationality')}
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="county" className="form-label">County</label>
                        <input
                          id="county"
                          type="text"
                          className="input"
                          placeholder="Enter your county"
                          {...register('county')}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="form-group">
                        <label htmlFor="city" className="form-label">City/Town</label>
                        <input
                          id="city"
                          type="text"
                          className="input"
                          placeholder="Enter your city or town"
                          {...register('city')}
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="area" className="form-label">Area</label>
                        <input
                          id="area"
                          type="text"
                          className="input"
                          placeholder="Enter your area"
                          {...register('area')}
                        />
                      </div>
                    </div>

                    <div className="form-group mt-4">
                      <label htmlFor="location" className="form-label">Detailed Location</label>
                      <textarea
                        id="location"
                        rows={3}
                        className="input"
                        placeholder="Provide detailed location information"
                        {...register('location')}
                      />
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="form-group">
                    <label htmlFor="bio" className="form-label">Bio</label>
                    <textarea
                      id="bio"
                      rows={4}
                      className="input"
                      placeholder="Tell us about yourself and your services..."
                      {...register('bio')}
                    />
                    <p className="form-help">This will be displayed on your public profile</p>
                  </div>

                  {/* Terms and Conditions */}
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="terms"
                        name="terms"
                        type="checkbox"
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        required
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="terms" className="text-gray-700">
                        I agree to the{' '}
                        <Link to="/terms" className="text-primary-600 hover:text-primary-500">
                          Terms and Conditions
                        </Link>{' '}
                        and{' '}
                        <Link to="/privacy" className="text-primary-600 hover:text-primary-500">
                          Privacy Policy
                        </Link>
                      </label>
                    </div>
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="btn-primary w-full flex justify-center py-3 px-4"
                    >
                      {isLoading ? (
                        <div className="spinner w-5 h-5"></div>
                      ) : (
                        'Create Account'
                      )}
                    </button>
                  </div>
                </form>

                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link
                      to="/login"
                      className="font-medium text-primary-600 hover:text-primary-500"
                    >
                      Sign in here
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage; 