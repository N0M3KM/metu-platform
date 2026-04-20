// "use client";



// import React, { useState } from 'react';

// import Link from 'next/link';

// import Image from 'next/image';

// import { useRouter } from 'next/navigation';

// import { Icon } from '@iconify/react';

// import { signIn, signInSocial, signUp } from "@/lib/actions/auth-actions";



// // Assuming these are in your components folder

// import { InputField } from '../../components/auth/InputField';

// import BorderGradientAnimation from '../../components/GradientBorder';

// import { email } from 'better-auth';



// export default function SignupPage() {

//   const router = useRouter();



//   const [isSignIn, setIsSignIn] = useState(true);

//   const [email, setEmail] = useState("");

//   const [password, setPassword] = useState("");

//   const [confirmedPassword, setConfirmedPassword] = useState("");

//   const [firstName, setFirstName] = useState("");

//   const [lastName, setLastName] = useState("");

//   const [isLoading, setIsLoading] = useState(false);

//   const [error, setError] = useState("");



//   const [passwordsVisible, setPasswordsVisible] = useState(false);



//     const handleSocialAuth = async (provider: "google" | "github") => {

//     setIsLoading(true);

//     setError("");



//     try {

//       await signInSocial(provider);

//     } catch (err) {

//       setError(

//         `Error authenticating with ${provider}: ${

//           err instanceof Error ? err.message : "Unknown error"

//         }`

//       );

//     } finally {

//       setIsLoading(false);

//     }

//   };



//   const handleEmailAuth = async (e: React.FormEvent) => {

//     e.preventDefault();

//     setIsLoading(true);

//     setError("");



//     try {

//       if (isSignIn) {

//         const result = await signIn(email, password);

//         if (!result.user) {

//           setError("Invalid email or password");

//         }

//       } else {

//         const result = await signUp(email, password, name);

//         if (!result.user) {

//           setError("Failed to create account");

//         }

//       }

//     } catch (err) {

//       setError(

//         `Authentication error: ${

//           err instanceof Error ? err.message : "Unknown error"

//         }`

//       );

//     } finally {

//       setIsLoading(false);

//     }

//   };



//   return (

//     <div className="bg-background text-on-background font-body min-h-screen flex flex-col">

//       <main className="flex-grow flex flex-col lg:flex-row">

//         {/* Left Side: Branding */}

//         <section className="lg:w-1/2 vibrant-mesh flex flex-col justify-center items-center p-12 relative overflow-hidden min-h-[409px] lg:min-h-screen">

//           <div className="absolute inset-0 bg-neutral-900/10 backdrop-blur-[2px]"></div>

//           <div className="relative z-10 text-center lg:text-left w-full max-w-md">

//             <div className="mb-8 flex items-center justify-center lg:justify-start gap-3">

//               <div className="w-12 h-12 bg-zinc-900 flex items-center justify-center rounded-xl shadow-2xl">

//                 <Icon icon="mdi:blur" className="text-metu-yellow text-3xl" />

//               </div>

//               <span className="font-headline text-3xl font-extrabold tracking-tighter text-white">Onyx Pulse</span>

//             </div>

//             <h1 className="font-headline text-6xl lg:text-8xl font-extrabold tracking-tighter text-white leading-none mb-6">

//               Sign up

//             </h1>

//             <p className="font-body text-white/80 text-lg max-w-sm font-medium">

//               Enter the world's most exclusive digital vault. Curate your legacy in the midnight hours.

//             </p>

//           </div>

//         </section>



//         {/* Right Side: Form */}

//         <section className="lg:w-1/2 bg-black flex flex-col justify-center items-center p-8 lg:p-24 overflow-y-auto">

//           <div className="w-full max-w-md space-y-8">

//             <div className="space-y-2">

//               <h2 className="font-headline text-3xl font-bold text-white tracking-tight">Create your account</h2>

//               <p className="text-zinc-500 text-sm">Join the inner circle of global curators.</p>

//             </div>



//             <form className="space-y-5" onSubmit={handleSubmit}>

//               {/* Grouped Name Fields */}

//               <div className="grid grid-cols-2 gap-4">

//                 <InputField label="First Name" id="firstName" type="text" placeholder="John" />

//                 <InputField label="Last Name" id="lastName" type="text" placeholder="Doe" />

//               </div>



//               {/* Birth Date with Calendar Picker */}

//               <InputField

//                 label="Date of Birth"

//                 id="dob"

//                 type="date"

//                 placeholder="MM/DD/YYYY"

//               />



//               <div className="space-y-1.5">

//                 <label htmlFor="sex" className="block text-zinc-400 text-xs font-bold uppercase tracking-widest ml-1">

//                   Sex

//                 </label>

//                 <div className="relative">

//                   <select

//                     id="sex"

//                     name="sex"

//                     required

//                     defaultValue=""

//                     className="w-full bg-zinc-900 border border-white/10 rounded-lg py-4 px-4 text-white focus:outline-none focus:border-metu-yellow transition-all appearance-none cursor-pointer"

//                   >

//                     <option value="" disabled>Select your gender</option>

//                     <option value="MALE">Male</option>

//                     <option value="FEMALE">Female</option>

//                     <option value="OTHER">Other</option>

//                   </select>

//                   <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">

//                     <Icon icon="mdi:chevron-down" className="text-zinc-500 text-xl" />

//                   </div>

//                 </div>

//               </div>



//               <InputField label="Email Address" id="email" type="email" placeholder="curator@midnight.com" />

//               <InputField

//                 label="Password"

//                 id="password"

//                 type="password"

//                 placeholder="••••••••"

//                 showVisibilityToggle={true}

//                 isVisible={passwordsVisible}

//                 onToggle={() => setPasswordsVisible(!passwordsVisible)}

//               />

//               <InputField

//                 label="Confirm Password"

//                 id="confirm-password"

//                 type="password"

//                 placeholder="••••••••"

//                 showVisibilityToggle={false}

//                 isVisible={passwordsVisible}

//               />



//               <div className="pt-4">

//                 <button

//                   type="submit"

//                   className="w-full py-5 rounded-lg bg-gradient-to-br from-metu-yellow to-yellow-600 text-black font-headline font-extrabold text-lg tracking-tight hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(253,192,3,0.3)]"

//                 >

//                   Create Account

//                 </button>

//               </div>



//               <div className="relative flex items-center py-2">

//                 <div className="flex-grow border-t border-white/10"></div>

//                 <span className="flex-shrink mx-4 text-zinc-600 text-[10px] uppercase tracking-widest font-bold">Or with Google</span>

//                 <div className="flex-grow border-t border-white/10"></div>

//               </div>



//               <BorderGradientAnimation color='#FFD16C' borderRadius={8} className="w-full">

//                 <button type="button" onClick={()=>handleSocialAuth("google")} className="w-full py-4 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center gap-3 font-semibold text-white hover:bg-zinc-800 transition-all duration-300">

//                   <Image src="/logos/google-logo.svg" alt="Google" width={20} height={20} className="w-5 h-5" />

//                   Sign up with Google

//                 </button>

//               </BorderGradientAnimation>

//             </form>



//             <p className="text-center text-zinc-500 text-sm">

//               Already a member? <Link href="/signin" className="text-metu-yellow font-bold hover:underline">Sign in here</Link>

//             </p>

//           </div>

//         </section>

//       </main>

//     </div>

//   );

// }