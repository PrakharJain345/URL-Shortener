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
import { signup } from '../db/apiAuth'
import useFetch from '../hooks/use-fetch'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { UrlState } from '../context.jsx'



export const SignUp = () => {
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    password: '',
    profile_pic: '',
  })

  const navigate = useNavigate();
  let [searchParams] = useSearchParams();
  const longlink = searchParams.get("createNew");


  const handleInputChange = (e) => {
    const { name, value, files } = e.target
    setFormData((prev) => ({ ...prev, [name]: files ? files[0] : value }))
  }

  const { data, loading, error, fn: fnSignup } = useFetch(signup);
  const {fetchUser} = UrlState();
  
  useEffect(() => {
    //console.log(data);
    if (error === null && data) {
        navigate(longlink ? `/auth?createNew=${longlink}` : '/dashboard');
        fetchUser();

    }

},[data, error]);



  const handleSignup = async () => {
    setErrors({})
    try {
      const schema = Yup.object().shape({
        name: Yup.string().required('Name is required'),
        email: Yup.string()
          .email('Invalid email format')
          .required('Email is required'),
        password: Yup.string()
          .min(6, 'Password must be at least 6 characters')
          .required('Password is required'),
        profile_pic: Yup.mixed().required('Profile picture is required'),
      })
      await schema.validate(formData, { abortEarly: false })
  // setLoading(true) removed, use loading from useFetch
  await fnSignup(formData);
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
        <CardTitle>SignUp</CardTitle>
        <CardDescription>
          Create a new account to get started.
        </CardDescription>
        {error && <Error message={error.message} />}
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="space-y-1">
          <Input
            name="name"
            type="text"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleInputChange}
          />
          {errors.name && <Error message={errors.name} />}
        </div>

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
        <div className="space-y-1">
          <Input
            name="profile_pic"
            type="file"
            accept="image/*"
            //value={formData.profile_pic}
            onChange={handleInputChange}
          />
          {errors.profile_pic && <Error message={errors.profile_pic} />}
        </div>
      </CardContent>

      <CardFooter>
        <Button onClick={handleSignup} className="w-full" disabled={loading}>
          {loading ? <BeatLoader size={10} color="#36d7b7" /> : 'Create Account'}
        </Button>
      </CardFooter>
    </Card>
  )
}


export default SignUp
