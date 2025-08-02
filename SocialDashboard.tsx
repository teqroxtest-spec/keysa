import React from 'react';
import PostSchedulerModal from './PostSchedulerModal';
import PlatformConnect from './PlatformConnect';

const SocialDashboard = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Social Media Dashboard</h2>
      <PlatformConnect />
      <PostSchedulerModal />
    </div>
  );
};

export default SocialDashboard;