import { CronJob } from 'cron';
import { db } from '../config/database';
import { sendSubscriptionExpiryEmail, sendSubscriptionExpiredEmail } from './email';

// Check for subscriptions expiring in 3 days
const checkExpiringSubscriptions = new CronJob(
  '0 9 * * *', // Run at 9 AM daily
  async () => {
    try {
      const threeDaysFromNow = new Date();
      threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);

      const expiringSubscriptions = await db('subscriptions')
        .join('users', 'subscriptions.user_id', 'users.id')
        .where('subscriptions.status', 'active')
        .where('subscriptions.end_date', '<=', threeDaysFromNow)
        .where('subscriptions.end_date', '>', new Date())
        .select('users.email', 'subscriptions.end_date');

      for (const subscription of expiringSubscriptions) {
        const daysLeft = Math.ceil((new Date(subscription.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
        await sendSubscriptionExpiryEmail(subscription.email, daysLeft);
      }

      console.log(`Sent ${expiringSubscriptions.length} subscription expiry notifications`);
    } catch (error) {
      console.error('Error checking expiring subscriptions:', error);
    }
  },
  null,
  false,
  'Africa/Nairobi'
);

// Check for expired subscriptions and deactivate profiles
const checkExpiredSubscriptions = new CronJob(
  '0 10 * * *', // Run at 10 AM daily
  async () => {
    try {
      const expiredSubscriptions = await db('subscriptions')
        .join('users', 'subscriptions.user_id', 'users.id')
        .join('user_profiles', 'subscriptions.user_id', 'user_profiles.user_id')
        .where('subscriptions.status', 'active')
        .where('subscriptions.end_date', '<', new Date())
        .select('users.email', 'subscriptions.user_id');

      for (const subscription of expiredSubscriptions) {
        // Update subscription status
        await db('subscriptions')
          .where('user_id', subscription.user_id)
          .update({ status: 'expired' });

        // Hide user profile
        await db('user_profiles')
          .where('user_id', subscription.user_id)
          .update({ is_visible: false });

        // Send expired notification
        await sendSubscriptionExpiredEmail(subscription.email);
      }

      console.log(`Deactivated ${expiredSubscriptions.length} expired subscriptions`);
    } catch (error) {
      console.error('Error checking expired subscriptions:', error);
    }
  },
  null,
  false,
  'Africa/Nairobi'
);

// Clean up old notifications (older than 30 days)
const cleanupOldNotifications = new CronJob(
  '0 2 * * 0', // Run at 2 AM every Sunday
  async () => {
    try {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const deletedCount = await db('notifications')
        .where('created_at', '<', thirtyDaysAgo)
        .del();

      console.log(`Cleaned up ${deletedCount} old notifications`);
    } catch (error) {
      console.error('Error cleaning up old notifications:', error);
    }
  },
  null,
  false,
  'Africa/Nairobi'
);

// Clean up old media files (older than 90 days and not approved)
const cleanupOldMedia = new CronJob(
  '0 3 * * 0', // Run at 3 AM every Sunday
  async () => {
    try {
      const ninetyDaysAgo = new Date();
      ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

      const oldMedia = await db('media')
        .where('created_at', '<', ninetyDaysAgo)
        .where('is_approved', false)
        .select('filename');

      // Delete files from filesystem (you would implement this)
      // For now, just delete from database
      const deletedCount = await db('media')
        .where('created_at', '<', ninetyDaysAgo)
        .where('is_approved', false)
        .del();

      console.log(`Cleaned up ${deletedCount} old media files`);
    } catch (error) {
      console.error('Error cleaning up old media:', error);
    }
  },
  null,
  false,
  'Africa/Nairobi'
);

export const startCronJobs = (): void => {
  checkExpiringSubscriptions.start();
  checkExpiredSubscriptions.start();
  cleanupOldNotifications.start();
  cleanupOldMedia.start();
  console.log('Cron jobs started');
};

export const stopCronJobs = (): void => {
  checkExpiringSubscriptions.stop();
  checkExpiredSubscriptions.stop();
  cleanupOldNotifications.stop();
  cleanupOldMedia.stop();
  console.log('Cron jobs stopped');
}; 