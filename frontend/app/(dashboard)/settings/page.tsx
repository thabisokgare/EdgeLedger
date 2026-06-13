'use client';

import { useAuth } from '@/hooks/useAuth';
import Button from '@/components/common/Button';

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Manage your account preferences</p>
      </div>

      {/* Profile Section */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Profile Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Name
            </label>
            <input
              type="text"
              value={user?.name || ''}
              disabled
              className="w-full rounded-base border border-slate-300 px-3 py-2 text-base bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Email
            </label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full rounded-base border border-slate-300 px-3 py-2 text-base bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Preferences</h2>
        <div className="space-y-4">
          <label className="flex items-center cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded-base border-slate-300" />
            <span className="ml-3 text-slate-700 dark:text-slate-300">Email notifications for new trades</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded-base border-slate-300" />
            <span className="ml-3 text-slate-700 dark:text-slate-300">Weekly performance summaries</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input type="checkbox" className="rounded-base border-slate-300" />
            <span className="ml-3 text-slate-700 dark:text-slate-300">Dark mode</span>
          </label>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-lg border border-danger-200 dark:border-danger-800 bg-danger-50 dark:bg-danger-900/20 p-6">
        <h2 className="text-lg font-semibold text-danger-900 dark:text-danger-100 mb-4">Danger Zone</h2>
        <p className="text-sm text-danger-800 dark:text-danger-200 mb-4">
          Permanently delete your account and all associated data.
        </p>
        <Button variant="danger">Delete Account</Button>
      </div>
    </div>
  );
}
