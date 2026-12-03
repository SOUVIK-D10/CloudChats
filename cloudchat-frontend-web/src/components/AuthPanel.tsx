import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { registerUser, loginUser } from '../hooks/useAuth'
import { useAuthStore } from '../state/useAuthStore';
import { useNavigate } from 'react-router-dom';

const Panel = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  
  const [isReg, setReg] = useState(false);
  const [isLoading, setLoading] = useState(false);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      // await new Promise((resolve) => setTimeout(resolve, 3000));
      const response = isReg ? await registerUser(data) : await loginUser(data);
      setAuth(response.data, { email: data.email, username: data.username });
      //console.log("Auth success",response.data);
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    !isLoading ? (
      <div className='flex flex-col items-center bg-transparent'>
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5 w-64 p-8'>
          <div>
            <input
              placeholder='email'
              {...register("email", { required: "Email is required" })}
              type='email'
              className='border p-2.5 rounded-2xl bg-amber-50 w-full'
            />
            {errors.email && <p className='text-red-600 mt-1 text-xs font-medium tracking-wide'>{errors.email.message?.toString()}</p>}
          </div>
          <div>
            <input
              placeholder='password'
              {...register("password", { 
                required: "Password is required", 
                minLength: { value: 3, message: 'Min length is 3' }, 
                maxLength: { value: 10, message: 'Max length is 10' } 
              })}
              type='password'
              className='border p-2.5 rounded-2xl bg-amber-50 w-full'
            />
            {errors.password && <p className='text-red-600 mt-1 text-xs font-medium tracking-wide'>{errors.password.message?.toString()}</p>}
          </div>
          {
            isReg &&
            <div>
              <input
                placeholder='username'
                {...register("username", { 
                  required: "Username is required", 
                  minLength: { value: 3, message: 'Min length is 3' }, 
                  maxLength: { value: 10, message: 'Max length is 10' } 
                })}
                type='text'
                className='border p-2.5 rounded-2xl bg-amber-50 w-full'
              />
              {errors.username && <p className='text-red-600 mt-1 text-xs font-medium tracking-wide'>{errors.username.message?.toString()}</p>}
            </div>
          }
          <input 
            type="submit" 
            value="Submit"
            className='bg-blue-600 rounded-full text-white p-2 cursor-pointer font-medium hover:bg-blue-800 transition'
          />
        </form>
        <div className='flex justify-end items-center mt-2'>
          <button 
            type="button" 
            onClick={() => setReg(!isReg)}
            className='text-sm text-white underline cursor-pointer'
          >
            {isReg ? 'Already Registered? Login' : 'Not Registered? Register'}
          </button>
        </div>
      </div>
    ) : (
      <div className="text-white font-medium">Loading...</div>
    )
  );
}

export default Panel