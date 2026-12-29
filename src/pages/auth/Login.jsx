
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import {
    ShieldCheck,
    Eye,
    EyeOff,
    LockKeyhole,
    Smartphone,
    ArrowRight,
    LoaderCircle,
    CheckCircle2,
} from "lucide-react";
import { loginUser, clearAuthError } from "../../store/authSlice";

function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isAuthenticated, loading, error } = useSelector(
        (state) => state.auth
    );

    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [validationError, setValidationError] = useState("");

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setValidationError("");
        dispatch(clearAuthError());

        if (!/^[0-9]{10}$/.test(mobile)) {
            setValidationError("Enter a valid 10-digit mobile number.");
            return;
        }

        if (!password) {
            setValidationError("Please enter your password.");
            return;
        }

        const result = await dispatch(
            loginUser({ mobile, password, rememberMe })
        );

        if (loginUser.fulfilled.match(result)) {
            navigate("/dashboard", { replace: true });
        }
    };

    return (
        <div className="min-h-screen bg-[#f4f6fc] flex">
            {/* Left branding section */}
            <div className="hidden lg:flex lg:w-1/2 bg-[#0b1437] text-white relative overflow-hidden flex-col justify-between p-12">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />

                <div className="relative z-10 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                        <ShieldCheck size={28} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-wide">FixProof</h1>
                        <p className="text-xs text-blue-200">
                            Citizen Complaint Platform
                        </p>
                    </div>
                </div>

                <div className="relative z-10 max-w-lg">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 text-sm text-cyan-200 mb-6">
                        <CheckCircle2 size={16} />
                        Transparent. Accountable. Reliable.
                    </div>

                    <h2 className="text-5xl font-bold leading-tight mb-6">
                        Your voice can
                        <span className="text-cyan-300"> fix </span>
                        your community.
                    </h2>

                    <p className="text-blue-100 text-lg leading-8">
                        Report civic problems, follow their progress, and
                        confirm whether the work has actually been completed.
                    </p>

                    <div className="mt-12 grid grid-cols-3 gap-4">
                        {[
                            ["01", "Report issues"],
                            ["02", "Track progress"],
                            ["03", "Verify work"],
                        ].map(([number, label]) => (
                            <div
                                key={number}
                                className="border-t border-white/20 pt-4"
                            >
                                <p className="text-cyan-300 font-bold">{number}</p>
                                <p className="text-sm text-blue-100 mt-2">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="relative z-10 text-sm text-blue-300">
                    Resolved only when there is proof.
                </p>
            </div>

            {/* Login form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-5 sm:p-10">
                <div className="w-full max-w-md">
                    <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
                        <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                            <ShieldCheck size={26} />
                        </div>
                        <span className="text-2xl font-bold text-[#0b1437]">
                            FixProof
                        </span>
                    </div>

                    <div className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 p-7 sm:p-10">
                        <div className="mb-8">
                            <p className="text-blue-600 font-semibold text-sm mb-2">
                                CITIZEN PORTAL
                            </p>
                            <h2 className="text-3xl font-bold text-[#0b1437]">
                                Welcome back
                            </h2>
                            <p className="text-gray-500 mt-2">
                                Sign in to manage your complaints.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Mobile Number
                                </label>
                                <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                                    <Smartphone size={19} className="text-gray-400" />
                                    <span className="text-gray-500 ml-3 mr-2">+91</span>
                                    <input
                                        type="tel"
                                        inputMode="numeric"
                                        maxLength={10}
                                        value={mobile}
                                        onChange={(e) =>
                                            setMobile(e.target.value.replace(/\D/g, ""))
                                        }
                                        placeholder="Enter mobile number"
                                        className="w-full py-4 outline-none text-gray-800"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Password
                                </label>
                                <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                                    <LockKeyhole size={19} className="text-gray-400" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        className="w-full py-4 px-3 outline-none text-gray-800"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="text-gray-400 hover:text-blue-600"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="w-4 h-4 accent-blue-600"
                                    />
                                    Remember me
                                </label>
                                <span className="text-gray-400">Citizen access</span>
                            </div>

                            {(validationError || error) && (
                                <div
                                    role="alert"
                                    className="bg-red-50 border border-red-100 text-red-600 rounded-xl px-4 py-3 text-sm"
                                >
                                    {validationError || error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition"
                            >
                                {loading ? (
                                    <>
                                        <LoaderCircle size={20} className="animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        Sign In
                                        <ArrowRight size={19} />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-7 p-4 rounded-xl bg-blue-50 border border-blue-100">
                            <p className="text-xs font-bold text-blue-800 mb-2">
                                DEMO LOGIN CREDENTIALS
                            </p>
                            <p className="text-sm text-blue-700">
                                Mobile: <strong>9000000001</strong>
                            </p>
                            <p className="text-sm text-blue-700">
                                Password: <strong>demo123</strong>
                            </p>
                        </div>
                    </div>

                    <p className="text-center text-xs text-gray-400 mt-6">
                        FixProof Citizen Portal · Frontend Demo
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;
