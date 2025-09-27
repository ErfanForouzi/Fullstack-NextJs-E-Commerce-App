"use client";
import { useEffect, useState } from "react";
import { checkOtp, getOtp } from "@/services/authServices";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import CheckOTPForm from "./CheckOTPForm";
import SendOTPForm from "./SendOTPForm";
import { useRouter } from "next/navigation";

const RESEND_TIME = 60;

const AuthPage = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [time, setTime] = useState(RESEND_TIME);
  const router = useRouter()

  const phoneNumberHandler = (e) => setPhoneNumber(e.target.value);

  const {
    isLoading:isGettingOtp,
    mutateAsync: mutateGetOtp,
    error,
    data: otpResponse,
  } = useMutation({
    mutationFn: getOtp,
  });

  
  const { mutateAsync: mutateCheckOtp,isLoading:isCheckingOtp } = useMutation({
    mutationFn: checkOtp,
  });

  const sendOTPHandler = async (e) => {
    e.preventDefault();
    try {
      const data = await mutateGetOtp({ phoneNumber });
      toast.success(`کد وارد شده : ${data?.code}`, { duration: 10000 });
      setStep(2);
      setTime(RESEND_TIME);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const checkOTPHandler = async (e) => {
    e.preventDefault();
    try {
      const { message, user } = await mutateCheckOtp({ phoneNumber, otp });
      toast.success(message, { duration: 10000 });
      if(user.isActive){
        router.push("/")
      }else{
        router.push("/complete-profile")
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  useEffect(() => {
    const timer =
      time > 0 &&
      setInterval(() => {
        setTime((t) => t - 1);
      }, 1000);

    return () => {
      if (timer > 0) {
        clearInterval(timer);
      }
    };
  }, [time]);

  const renderedInputs = () => {
    switch (step) {
      case 1:
        return (
          <SendOTPForm
            phoneNumber={phoneNumber}
            onChange={phoneNumberHandler}
            onSubmit={sendOTPHandler}
            isGettingOtp={isGettingOtp}
          />
        );
      case 2:
        return (
          <CheckOTPForm
            otp={otp}
            setOtp={setOtp}
            onSubmit={checkOTPHandler}
            onBack={() => setStep((s) => s - 1)}
            time={time}
            onResendOtp={sendOTPHandler}
            otpResponse={otpResponse}
            isCheckingOtp={isCheckingOtp}
          />
        );
      default:
        return null;
    }
  };

  return (
     <>
     {renderedInputs()}
     </>
  );
};

export default AuthPage;
