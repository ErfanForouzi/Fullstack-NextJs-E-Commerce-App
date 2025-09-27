import OTPInput from "react-otp-input";
import { CiEdit } from "react-icons/ci";
import { HiArrowNarrowRight } from "react-icons/hi";
import Loading from "@/common/Loading";

const CheckOTPForm = ({
  otp,
  setOtp,
  onSubmit,
  onBack,
  time,
  onResendOtp,
  otpResponse,
  isCheckingOtp,
}) => {
  return (
    <div className="w-full h-full flex flex-col items-start justify-center p-5">
      <button className="btn bg-cyan-500 text-white" onClick={onBack}>
        <HiArrowNarrowRight className="w-6 h-6" />
      </button>
      {otpResponse && (
        <div className="flex items-center gap-x-2 text-secondary-600">
          <p>{otpResponse.message}</p>
          <button className="btn bg-purple-500 text-white" onClick={onBack}>
            <CiEdit className="w-6 h-6" />
          </button>
        </div>
      )}
      <div className="my-2 text-secondary-600">
        {time > 0 ? (
          <p>{time} ثانیه تا ارسال مجدد کد</p>
        ) : (
          <button
            onClick={onResendOtp}
            className="btn bg-purple-500 text-white"
          >
            ارسال مجدد کد
          </button>
        )}
      </div>
      <form className="w-full flex flex-col gap-y-3" onSubmit={onSubmit}>
        <p className="text-secondary-600">کد تائید را وارد کنید:</p>

        <OTPInput
          onChange={setOtp}
          value={otp}
          numInputs={6}
          inputStyle={{
          
            width: "2.5rem",
            padding: "0.2rem 0.5rem",
            border: "1px solid ",
            borderRadius: "0.5rem",
          }}
          containerStyle={"flex flex-row-reverse gap-x-2 justify-center"}
          renderSeparator={<span>-</span>}
          renderInput={(props) => <input {...props} />}
        />
        <div>
          {isCheckingOtp ? (
           <Loading/>
          ) : (
            <button className="btn btn--red w-full mt-10" type="submit">
              تایید کد 
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
export default CheckOTPForm;
