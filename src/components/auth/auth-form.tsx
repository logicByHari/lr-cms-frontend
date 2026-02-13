"use client";
import { LoginSubmitAction } from "@/app/actions/auth/login.action";
import { Button } from "@/components/shadcn/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/shadcn/ui/field";
import { Input } from "@/components/shadcn/ui/input";
import { ChangeEvent, useState } from "react";

const formFields = [
  {
    label: "User Email",
    id: "email",
    type: "text",
    placeholder: "Enter your email",
  },
  {
    label: "Password",
    id: "password",
    type: "password",
    placeholder: "••••••••",
  },
];

const AuthForm: React.FC = () => {
  const [formData, setFormData] = useState({
    [formFields[0].id]: "",
    [formFields[1].id]: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  function handleFormChage(e: ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    setFormData((prevVal) => {
      return {
        ...prevVal,
        [e.target.name]: e.target.value,
      };
    });
  }

  const handleSubmit = async () => {
    setIsProcessing(true);
    const response = await LoginSubmitAction(formData);
    if (!response.success) {
      console.log("Error Logining in :", response.error);
    }
    setIsProcessing(false);
  };

  return (
    <>
      <FieldSet className="w-sm">
        <FieldGroup>
          {formFields.map((el, eli) => {
            return (
              <Field key={`${el.id}-${eli}`}>
                <FieldLabel htmlFor={el.id}>{el.label}</FieldLabel>
                <Input
                  id={el.id}
                  name={el.id}
                  type={el.type}
                  placeholder={el.placeholder}
                  value={formData[el.id]}
                  onChange={handleFormChage}
                />
              </Field>
            );
          })}
        </FieldGroup>

        <Button
          disabled={isProcessing}
          onClick={handleSubmit}
          className="w-full"
        >
          Login
        </Button>
      </FieldSet>
    </>
  );
};

export default AuthForm;
