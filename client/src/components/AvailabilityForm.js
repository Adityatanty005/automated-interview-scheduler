import React, { useState } from "react";
import { useForm } from "react-hook-form";

const AvailabilityForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    try {
      // First, create or get user
      const userResponse = await fetch(`http://localhost:5000/api/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          role: data.role,
        }),
      });
      if (!userResponse.ok) throw new Error("Failed to create user");

      // Then, submit availability
      const availResponse = await fetch(
        `http://localhost:5000/api/users/${data.email}/availability`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: data.availabilityText,
          }),
        },
      );
      if (!availResponse.ok) throw new Error("Failed to submit availability");

      setMessage("Availability submitted successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Name:</label>
        <input {...register("name", { required: true })} />
        {errors.name && <span>This field is required</span>}
      </div>
      <div>
        <label>Email:</label>
        <input type="email" {...register("email", { required: true })} />
        {errors.email && <span>This field is required</span>}
      </div>
      <div>
        <label>Role:</label>
        <select {...register("role", { required: true })}>
          <option value="candidate">Candidate</option>
          <option value="interviewer">Interviewer</option>
        </select>
      </div>
      <div>
        <label>Availability Text:</label>
        <textarea
          {...register("availabilityText", { required: true })}
          placeholder="e.g., Available from 9 AM to 5 PM on Monday, Tuesday, and Wednesday."
        />
        {errors.availabilityText && <span>This field is required</span>}
      </div>
      <button type="submit">Submit</button>
      {message && <p>{message}</p>}
    </form>
  );
};

export default AvailabilityForm;
