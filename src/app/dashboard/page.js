// export default function Dashboard() {
//   return (
//     <div className="p-6 ">
//       <h1 className="text-2xl font-bold p-50">Dashboard</h1>
//     </div>
//   )
// }



'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import ProfileBanner from '@/components/dashboard/ProfileBanner';
import WalletCard from '@/components/dashboard/WalletCard';
import StatsGrid from '@/components/dashboard/StatsGrid';
import ApplicationsTable from '@/components/dashboard/ApplicationsTable';
import ProfileCompletionCard from '@/components/dashboard/ProfileCompletionCard';
import WithdrawModal from '@/components/dashboard/WithdrawModal';
import {
  useUser,
  useWallet,
  useApplicationStats,
  useApplications,
  useProfileCompletion,
  useWithdraw,
} from '@/lib/hooks/useApi';

export default function DashboardPage() {
  const router = useRouter();
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);

  // Fetch all data using React Query hooks
  const { data: user, isLoading: userLoading } = useUser();
  const { data: wallet, isLoading: walletLoading } = useWallet();
  const { data: stats, isLoading: statsLoading } = useApplicationStats();
  const { data: applications, isLoading: applicationsLoading } = useApplications();
  const { data: profileCompletion, isLoading: profileLoading } = useProfileCompletion();

  // Withdraw mutation
  const { mutate: withdraw, isPending: isWithdrawing } = useWithdraw({
    onSuccess: (data) => {
      console.log('Withdrawal successful:', data);
      setIsWithdrawModalOpen(false);
      alert('Withdrawal initiated successfully!');
    },
    onError: (error) => {
      console.error('Withdrawal failed:', error);
      alert('Withdrawal failed. Please try again.');
    },
  });

  // Loading state
  const isLoading = userLoading || walletLoading || statsLoading || applicationsLoading || profileLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Handlers
  const handleWithdraw = () => {
    setIsWithdrawModalOpen(true);
  };

  const handleConfirmWithdraw = (amount) => {
    withdraw(amount);
  };

  const handleCompleteProfile = () => {
    // TODO: Navigate to profile page
    // router.push('/profile');
    alert('Navigating to profile page...');
  };

  const handleViewDetails = (applicationId) => {
    // TODO: Navigate to application details or open modal
    // router.push(`/applications/${applicationId}`);
    alert(`Viewing application #${applicationId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-15">
      <Header userName={user?.name} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Profile Completion Banner */}
        <ProfileBanner
          percentage={profileCompletion?.percentage}
          onComplete={handleCompleteProfile}
        />

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Wallet Card */}
            <WalletCard
              balance={wallet?.balance}
              pendingPayment={wallet?.pendingPayment}
              currency={wallet?.currency}
              onWithdraw={handleWithdraw}
            />

            {/* Stats Grid */}
            <StatsGrid stats={stats} />

            {/* Applications Table */}
            <ApplicationsTable
              applications={applications}
              onViewDetails={handleViewDetails}
            />
          </div>

          {/* Right Column - Profile Completion */}
          <div className="lg:col-span-1">
            <ProfileCompletionCard
              profileData={profileCompletion}
              onCompleteProfile={handleCompleteProfile}
            />
          </div>
        </div>
      </main>

      {/* Withdraw Modal */}
      <WithdrawModal
        isOpen={isWithdrawModalOpen}
        onClose={() => setIsWithdrawModalOpen(false)}
        balance={wallet?.balance}
        onConfirm={handleConfirmWithdraw}
        isLoading={isWithdrawing}
      />
    </div>
  );
}