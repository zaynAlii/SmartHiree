// components/SignupForm.js
"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useAppDispatch } from "@/app/store/hooks";
import { int, setNameAndId, str } from "@/app/store/slices/slice";
import Cookies from "js-cookie";
export type formDataType = {
  name: string;
  email: string;
  password: string;
  age: number;
  confirmPassword: string;
};

export type NewErrorType = Partial<Omit<formDataType, "age">>;
// export type NewErrorType = Partial<Omit<formDataType, "username">>;

const SignupForm = () => {
  const [formData, setFormData] = useState<formDataType>({
    name: "",
    email: "",
    password: "",
    age: 20,
    confirmPassword: "",
  });

  //   console.log("Hello")
  const dispatch=useAppDispatch()
  const [response, setResponse] = useState<{id:int}>({id:0});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState<Boolean>(false);
  const [buttonDisabled, setEnableNButton] = useState<Boolean>(true);
  const [usernamesetting,setUsernamesett]=useState<str>("")
  const [token, setToken] = useState<string>("");
  const { push } = useRouter();

  const [errors, setErrors] = useState<NewErrorType>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    let newErrors: NewErrorType = {};

    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 9) {
      newErrors.password = "Password must be at least 8 characters";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    // console.log(errors)

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);

      try {
        const repposne = await fetch(
          "http://localhost:8002/api/v1/user/regiter",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          }
        );

        if (!repposne.ok) {
          const result: { detail: string } = (await repposne.json()) as {
            detail: string;
          };
          console.log(result.detail);
          throw new Error("Request Failed");
        } else {
          // const result2 = await repposne.json()
          const result2 = await repposne.json() as {id:number , username:string , token:string};
          // setResponse()
          setToken(result2.token);
          setUsernamesett(result2.username)
          setResponse({id:result2.id})
           console.log(result2)
          dispatch(setNameAndId({username:result2.username , id:result2.id}))
        }

        // setResponse(result);
      } catch (err: any) {
        setError(err.message);
        // console.log(errors);
      }

      //   console.log("Form submitted:", formData);

      // Here you would typically send the data to your backend
    }

    // if (!(newErrors.email || newErrors.password || newErrors.confirmPassword)) {
    //   console.log("Form Submitted");
    // } else {
    //   console.log("Form  not  Submitted");
    // }
  };
  //   console.log(response);

  useEffect(() => {
    if (token) {
      if (response.id){
      Cookies.set('token', token)
      Cookies.set('username', usernamesetting)

      push(`/profile/`);
    }}
  }, [token]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign up for an account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <input type="hidden" name="remember" value="true" />
          <div className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Name<span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                onChange={handleChange}
                className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Enter Your Name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="email-address"
                className="block text-sm font-medium text-gray-700"
              >
                Email Address<span className="text-red-500">*</span>
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                onChange={handleChange}
                className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="example@example.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password<span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                onChange={handleChange}
                className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Password must be  9 or more characters"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="confirm-password"
                className="block text-sm font-medium text-gray-700"
              >
                Confirm Password<span className="text-red-500">*</span>
              </label>
              <input
                id="confirm-password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                onChange={handleChange}
                className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Confirm Password"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          {/* {!buttonDisabled && ( */}
          {/* // <> */}
          <div>
            <button
              //   disabled={buttonDisabled}
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign up
            </button>
          </div>
          {/* // </> */}
          {/* )}  */}
        </form>

        
        <div className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/log_in"
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            Log in
          </Link>
        </div>
      </div>
    </div>

   
  );
};

export default SignupForm;
