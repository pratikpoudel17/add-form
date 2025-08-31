import { Formik, Form, Field } from "formik";
import { z } from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";

const validationSchema = z.object({
  name: z.string().min(5, "Name is required").max(50, "Name is too long"),
  email: z.string().email("Invalid email address"),
  age: z.number().min(18, "You must be at least 18 years old"),
});

const initialValues = {
  name: "",
  email: "",
  age: "",
};

const SimpleForm = () => {
  const handleSubmit = (values, {setSubmitting}) => {
    console.log("Form Values:", values);
    setSubmitting(false);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={toFormikValidationSchema(validationSchema)}
      onSubmit={handleSubmit}
    >
      {( {errors, isSubmitting, }) => (
        <Form>
          <div>
            <label>Name</label>
            <Field
              type="text"
              name="name"
              className="border border-red-500 rounded-md"
            />
            {errors.name}
          </div>

          <div>
            <label>Email</label>
            <Field
              type="email"
              name="email"
              placeholder="Enter your email"
              className="border border-red-500 rounded-md"
            />
            {errors.email}
          </div>

          <div>
            <label>Age</label>
            <Field
              type="number"
              name="age"
              className="border border-red-500 rounded-md"
            />
            {errors.age}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="border border-green-800 bg-red-900 text-white rounded-md"
          >
            Submit
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default SimpleForm;
// import { Formik, Form, Field } from "formik";
// import { z } from "zod";
// import { toFormikValidationSchema } from "zod-formik-adapter";

// const validationSchema = z.object({
//   username: z.string().min(5, "Username must be at least 5 characters"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
// });

// const initialValues = {
//   username: "",
//   password: "",
// };

// const SimpleForm = () => {
//   const handleSubmit = (values, { setSubmitting }) => {
//     console.log("Form Values:", values);
//     // setSubmitting(false);
//   };

//   return (
//     <Formik
//       initialValues={initialValues}
//       validationSchema={toFormikValidationSchema(validationSchema)}
//       onSubmit={handleSubmit}
//     >
//       {({ errors, touched }) => (
//         <Form className="flex flex-col gap-3 w-64 mx-auto mt-10">
//           <div>
//             <label className="block text-sm font-medium mb-1">Username</label>
//             <Field
//               type="text"
//               name="username"
//               className="border border-gray-300 rounded-md px-2 py-1 w-full"
//             />
//             {touched.username && errors.username && (
//               <p className="text-green-500 text-sm">{errors.username}</p>
//             )}
//           </div>

//           <div>
//             <label className=" font-medium mb-1">Password</label>
//             <Field
//               type="password"
//               name="password"
//               className="border border-gray-300 rounded-md px-2 py-1 w-full"
//             />
//             {touched.password && errors.password && (
//               <p className="text-green-500 text-sm">{errors.password}</p>
//             )}
//           </div>

//           <button
//             type="submit"
//             className="bg-purple-500 text-white py-1 rounded-md hover:bg-purple-800"
//           >
//             Submit
//           </button>
//         </Form>
//       )}
//     </Formik>
//   );
// };

// export default SimpleForm;
