import React, { useState, useEffect } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { BeatLoader } from 'react-spinners'
import { Button } from '@/components/ui/button'
import Error from './error'
import * as Yup from 'yup'
import { login } from '../db/apiAuth'
import useFetch from '../hooks/use-fetch'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { UrlState } from '../context.jsx'


const Login = () => {
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const navigate = useNavigate();
  let [searchParams] = useSearchParams();
  const longlink = searchParams.get("createNew");


  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const { data, loading, error, fn: fnLogin } = useFetch(login);
  const {fetchUser} = UrlState();
  
  useEffect(() => {
    //console.log(data);
    if (error==null && data) {
        navigate(longlink ? `/auth?createNew=${longlink}` : '/dashboard');
        fetchUser();

    }

},[data,error,fetchUser,navigate,longlink]);



  const handleLogin = async () => {
    setErrors({})
    try {
      const schema = Yup.object().shape({
        email: Yup.string()
          .email('Invalid email format')
          .required('Email is required'),
        password: Yup.string()
          .min(6, 'Password must be at least 6 characters')
          .required('Password is required'),
      })
      await schema.validate(formData, { abortEarly: false })
  // setLoading(true) removed, use loading from useFetch
  await fnLogin(formData.email, formData.password);
      // Perform login API call here
      console.log('Login successful with:', formData)
    } catch (e) {
      const newErrors = {}
      if (e.inner) {
        e.inner.forEach((err) => {
          newErrors[err.path] = err.message
        })
      }
      setErrors(newErrors)
    } finally {
  // setLoading(false) removed, use loading from useFetch
    }
  }

  return (
    <Card className="w-[400px] mx-auto mt-10">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>
          Login to your account if you already have one
        </CardDescription>
        {error && <Error message={error.message} />}
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="space-y-1">
          <Input
            name="email"
            type="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleInputChange}
          />
          {errors.email && <Error message={errors.email} />}
        </div>

        <div className="space-y-1">
          <Input
            name="password"
            type="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleInputChange}
          />
          {errors.password && <Error message={errors.password} />}
        </div>
      </CardContent>

      <CardFooter>
        <Button onClick={handleLogin} className="w-full" disabled={loading}>
          {loading ? <BeatLoader size={10} color="#36d7b7" /> : 'Login'}
        </Button>
      </CardFooter>
    </Card>
  )
}

export default Login
