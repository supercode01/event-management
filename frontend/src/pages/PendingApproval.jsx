import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, ShieldCheck, LogOut, RefreshCw } from "lucide-react";
import { useToast } from "../hooks/useToast";
import Toast from "../components/Toast";

const PendingApproval = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isChecking, setIsChecking] = useState(false);
  const { toast, showToast, hideToast } = useToast();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(userData);

    // If user is already approved, redirect them
    if (userData.isApprovedByAdmin) {
      if (userData.role === "provider") {
        navigate("/provider/dashboard");
      } else {
        navigate("/");
      }
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleCheckStatus = async () => {
    setIsChecking(true);
    try {
      const token = localStorage.getItem("token");
      const apiUrl =
        import.meta.env.VITE_API_URL || "http://localhost:5000/api";

      const response = await fetch(`${apiUrl}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const updatedUser = data.data;

        // Update localStorage
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);

        // If approved, redirect
        if (updatedUser.isApprovedByAdmin) {
          showToast("🎉 Your account has been approved! Redirecting...", "success");
          setTimeout(() => {
            if (updatedUser.role === "provider") {
              navigate("/provider/dashboard");
            } else {
              navigate("/");
            }
          }, 1500);
        } else if (updatedUser.adminApprovalStatus === "rejected") {
          showToast(
            `❌ Your account has been rejected. Reason: ${
              updatedUser.adminRejectionReason || "Not specified"
            }`,
            "error"
          );
        } else {
          showToast(
            "⏳ Your account is still pending approval. Please check back later.",
            "info"
          );
        }
      }
    } catch (error) {
      console.error("Error checking status:", error);
      showToast("Failed to check approval status. Please try again.", "error");
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#B7410E] to-[#D7490C] px-8 py-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <Clock className="w-20 h-20 text-white animate-pulse" />
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Pending Admin Approval
            </h1>
            <p className="text-orange-100 text-lg">
              Your account is being reviewed
            </p>
          </div>

          {/* Content */}
          <div className="px-8 py-10">
            {user && (
              <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Account Details:
                </h3>
                <div className="space-y-1 text-sm text-gray-700">
                  <p>
                    <strong>Name:</strong> {user.name}
                  </p>
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>Role:</strong>{" "}
                    <span className="capitalize">{user.role}</span>
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        user.adminApprovalStatus === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : user.adminApprovalStatus === "rejected"
                          ? "bg-red-100 text-red-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {user.adminApprovalStatus || "Pending"}
                    </span>
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    Registration Complete
                  </h3>
                  <p className="text-gray-600 text-sm">
                    You have successfully registered and verified your email.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Clock className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    Awaiting Admin Review
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Our admin team is currently reviewing your account. This
                    usually takes 24-48 hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    Next Steps
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Once approved, you'll be able to access all features. We'll
                    notify you via email.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleCheckStatus}
                disabled={isChecking}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#B7410E] to-[#D7490C] text-white rounded-lg hover:from-[#A03A0C] hover:to-[#C0400B] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw
                  className={`w-5 h-5 ${isChecking ? "animate-spin" : ""}`}
                />
                {isChecking ? "Checking..." : "Check Approval Status"}
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>

            {/* Info Box */}
            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>💡 Tip:</strong> You can click "Check Approval Status"
                to see if your account has been approved. You'll also receive an
                email notification once the review is complete.
              </p>
            </div>

            {user?.adminApprovalStatus === "rejected" && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800 font-semibold mb-2">
                  ❌ Account Rejected
                </p>
                <p className="text-sm text-red-700">
                  <strong>Reason:</strong>{" "}
                  {user.adminRejectionReason || "Not specified"}
                </p>
                <p className="text-xs text-red-600 mt-2">
                  Please contact support if you believe this is an error.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Need help?{" "}
            <a
              href="mailto:support@evnity.com"
              className="text-[#D7490C] hover:underline font-medium"
            >
              Contact Support
            </a>
          </p>
        </div>
      </div>

      {/* Toast Notification */}
      {toast.show && (
        <Toast message={toast.message} type={toast.type} onClose={hideToast} />
      )}
    </div>
  );
};

export default PendingApproval;
