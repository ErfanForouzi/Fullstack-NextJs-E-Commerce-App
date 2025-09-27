import Loading from "@/common/Loading";
import TextField from "@/common/TextField";

const SendOTPForm = ({ phoneNumber, onChange, onSubmit, isGettingOtp }) => {
  return (
    <form onSubmit={onSubmit} className="mx-6 w-full h-full flex flex-col justify-evenly text-secondary-500 p-5">
      <h3 className="lg:text-xl text-base">ورود به حساب کاربری</h3>
      <div className="flex flex-col text-sm/24px space-y-2">
        <p>سلام!</p>
        <p>لطفا شماره موبایل خود را وارد کنید</p>
      </div>
      <TextField
      label="شماره موبایل"
        placeholder="مثال : 09201567646"
        name="phoneNumber"
        value={phoneNumber}
        onChange={onChange}
        className="bg-secondary-0 border border-gray outline-none p-4 rounded-lg text-secondary-500
        focus:shadow-sm 
        "
      />
      <button type="submit" className="w-full text-white bg-red-500 py-3 font-bold rounded-lg text-lg">
        
        {isGettingOtp ? <Loading/>:"ارسال کد تائید"}
      </button>
      <div className="text-sm flex flex-wrap items-center gap-1">
        <span className="whitespace-nowrap">ورود شما به معنای پذیرش</span>
        <a className="text-primary-600 whitespace-nowrap" href="#">
          شرایط دیجی‌کالا
        </a>
        <span>و</span>
        <a className="text-primary-600 whitespace-nowrap" href="#">
          قوانین حریم خصوصی
        </a>
        <span>است.</span>
                  
      </div>
    </form>
  );
};
export default SendOTPForm;
