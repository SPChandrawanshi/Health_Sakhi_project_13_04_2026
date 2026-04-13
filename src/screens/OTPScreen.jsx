import React, { useState, useRef, useEffect } from 'react';
import { Heart, ArrowLeft, ShieldCheck, Smartphone, RefreshCw, Key } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OTPScreen = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    let interval;
    if (timer > 0 && !canResend) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer, canResend]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Focus next input
    if (value !== '' && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleResend = () => {
    setTimer(30);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    inputs.current[0].focus();
  };

  const handleVerify = () => {
    if (otp.every(v => v !== '')) {
      const role = sessionStorage.getItem('temp_role') || 'user';
      if (role === 'admin') {
        navigate('/admin');
      } else if (role === 'advisor') {
        navigate('/advisor');
      } else if (role === 'affiliate') {
        navigate('/affiliate');
      } else {
        navigate('/app');
      }
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-health-soft/40 relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-health-green/10 blur-[120px] rounded-full"></div>
      
      <div className="max-w-md w-full mx-4 relative z-10 animate-in fade-in zoom-in duration-500">
        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-black/[0.03] border border-black/5">
          <button 
            onClick={() => navigate('/login')}
            className="group flex items-center gap-2 text-health-gray hover:text-health-dark transition-all mb-8 font-bold text-xs uppercase tracking-widest"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Login
          </button>

          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-health-green rounded-2xl flex items-center justify-center text-white mx-auto mb-8 shadow-xl shadow-health-green/20">
              <Key size={32} />
            </div>
            <h2 className="text-3xl font-extrabold text-health-dark mb-2 tracking-tight">Security Check</h2>
            <p className="text-health-gray font-medium leading-relaxed">
              We've sent a 6-digit code to your email address.
            </p>
          </div>

          <div className="flex justify-between gap-2 mb-10">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputs.current[index] = el)}
                type="text"
                maxLength={1}
                autoFocus={index === 0}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-full aspect-square text-center text-2xl font-extrabold rounded-2xl border-2 border-black/5 bg-health-soft/30 focus:bg-white focus:border-health-green focus:ring-8 focus:ring-health-green/5 outline-none transition-all shadow-inner"
              />
            ))}
          </div>

          <div className="space-y-6">
            <button 
              onClick={handleVerify}
              disabled={otp.some(v => v === '')}
              className="btn-primary w-full py-5 text-xl font-bold rounded-2xl shadow-2xl shadow-health-green/20 disabled:grayscale disabled:opacity-30 disabled:shadow-none"
            >
              Verify OTP
            </button>

            <div className="flex items-center justify-center text-xs">
              {canResend ? (
                <button onClick={handleResend} className="text-health-green font-bold hover:underline flex items-center gap-2 px-4 py-2 bg-health-green/5 rounded-full">
                  <RefreshCw size={14} />
                  Resend Verification Code
                </button>
              ) : (
                <div className="px-4 py-2 bg-health-soft/50 rounded-full font-bold text-health-gray/60 uppercase tracking-widest">
                  Resend in {timer < 10 ? `0${timer}` : timer}s
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPScreen;
