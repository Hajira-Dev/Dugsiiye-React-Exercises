import { useState } from "react";

const useForm = (startValues) => {
  const [fields, setFields] = useState(startValues);

  const onFieldChange = (event) => {
    const { name, value } = event.target;
    setFields((current) => ({
      ...current,
      [name]: value,
    }));
  };

  return { fields, onFieldChange };
};

export default useForm;
