import { useForm } from 'react-hook-form';
import { appConfig } from '../config';

const LoginForm = () => {
  const {  handleSubmit, register } = useForm();


  const onSubmit = async (data: any) => {
    // console.log(data);

    const response = await fetch(`${appConfig.apiBaseUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    console.log(result);


  }

  return (
    <>
      <legend className="text-2xl font-bold text-center mb-4">
        {' '}
        Login Form
      </legend>

      <form
        onSubmit={handleSubmit((data) => onSubmit(data))}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            className="border border-gray-300 rounded-md p-2"
            {...register('email', { required: true })}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            className="border border-gray-300 rounded-md p-2"
            {...register('password', { required: true })}
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-300"
        >
          Login
        </button>
      </form>
    </>
  );
};

export default LoginForm;
