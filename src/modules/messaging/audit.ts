export const messagingAuditActions = {
  notificationEnqueued: "messaging.notification.enqueued",
  notificationSent: "messaging.notification.sent",
  notificationFailed: "messaging.notification.failed",
  notificationRetried: "messaging.notification.retried",
  notificationPrepared: "messaging.notification.prepared",
  guardianCreated: "messaging.guardian.created",
  weeklyReportOptionsUpdated: "messaging.weekly_report_options_updated",
  weeklyReportStudentUpdated: "messaging.weekly_report_student_updated",
  settingsUpdated: "integrations.settings_updated",
  testMessageSent: "messaging.test_message.sent",
  testMessageFailed: "messaging.test_message.failed",
} as const;
