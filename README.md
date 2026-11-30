PROJECT MASTER PROMPT

Smart Salah Reminder – Al Ahsan Foundation Bangladesh

Build a complete, production-ready Islamic Prayer Time, Reminder, and Muslim Utility Web Application for Al Ahsan Foundation Bangladesh.

The application must be fully functional, responsive, modern, secure, and installable as a Progressive Web App (PWA).

Reference website:
https://alahsanfoundationbangladeshprayeraa.vercel.app/

First inspect the reference website if accessible. Use it as a design and branding reference. Do not assume its existing code or database is available.

IMPORTANT TECHNOLOGY RULE:
Use Lovable for application development and Supabase as the single primary backend and database platform.

Do not use Firebase.
Do not create a separate Firebase database.
All application data must be stored in Supabase PostgreSQL.

1. TECHNOLOGY STACK

Frontend:

- React
- TypeScript
- Tailwind CSS
- Modern responsive UI
- PWA support

Backend:

- Supabase PostgreSQL
- Supabase Authentication
- Supabase Storage
- Supabase Edge Functions
- Supabase Row Level Security (RLS)
- Supabase Scheduled Functions or pg_cron where appropriate

Deployment:

- Vercel compatible
- Custom domain compatible
- HTTPS enabled

External integrations:

- Google OAuth for Gmail-based login
- Email delivery provider such as Resend
- Web Push Notification service
- Prayer time calculation API or reliable calculation library
- Maps/geolocation service
- Voice calling provider with API support in Bangladesh

All API keys and secrets must be stored securely in server-side environment variables or Supabase Secrets.

2. AUTHENTICATION AND USER ACCOUNTS

Implement a complete authentication system.

Features:

- Sign up using Google account.
- Sign in using Google account.
- Secure user sessions.
- User profile creation automatically.
- User profile editing.
- User logout.
- Account deletion request.
- Email verification where applicable.
- Phone number verification for calling features.
- Password recovery if password-based authentication is enabled.

Every registered user must have an individual profile.

User profile fields:

- Full name
- Email address
- Phone number
- Profile image
- Country
- Division
- District
- City
- Preferred language
- Time zone
- Account creation date
- Notification preferences

Use Supabase Authentication and Google OAuth. Never request or store a user's Gmail password.

3. PRAYER TIME SYSTEM

Implement accurate daily prayer schedules for:

1. Fajr
2. Dhuhr
3. Asr
4. Maghrib
5. Isha

Features:

- Automatic location detection with user permission.
- Manual country, district, and city selection.
- Latitude and longitude support.
- Bangladesh location support.
- Daily prayer schedule.
- Monthly prayer calendar.
- Next prayer countdown.
- Current prayer indicator.
- Remaining time until the next prayer.
- Prayer time calculation method selection.
- Asr calculation method selection.
- Time zone support.
- Manual adjustment settings where appropriate.

Never display invented prayer times.

Use a reliable prayer calculation library or API and clearly identify the calculation method.

Refresh prayer schedules when the user's location, date, or calculation settings change.

4. MAIN FEATURE: ONE-HOUR PRAYER REMINDERS

This is the most important feature.

Automatically send a preparation reminder exactly 60 minutes before each prayer.

The five daily reminders are:

- One hour before Fajr.
- One hour before Dhuhr.
- One hour before Asr.
- One hour before Maghrib.
- One hour before Isha.

Every user should receive reminders according to their own location and local time zone.

Default setting:

- Email reminders enabled for registered users.
- Push notifications enabled after permission is granted.
- Automatic voice calls available as an optional feature after explicit user consent.

Users can customize their preferences.

Reminder intervals:

- 60 minutes before.
- 30 minutes before.
- 15 minutes before.
- 10 minutes before.
- 5 minutes before.

Users can enable or disable reminders separately for each prayer.

Prevent duplicate reminders. Every scheduled reminder must have a unique identifier and delivery status.

If a prayer time changes, update the corresponding future reminders.

5. EMAIL NOTIFICATION SYSTEM

Use a transactional email service such as Resend.

Send reminder emails to each registered user's verified email address.

Example email:

Subject: Fajr Prayer Reminder – Prepare for Salah

Assalamu Alaikum,

The time for Fajr prayer is approaching.

There is approximately one hour remaining before Fajr.

Please prepare for your prayer.

May Allah grant us the ability to perform our prayers on time.

Smart Salah Reminder
Al Ahsan Foundation Bangladesh

Email requirements:

- Professional Islamic email template.
- User's name where available.
- Correct prayer name.
- Correct prayer time.
- Reminder time.
- Mobile-friendly email design.
- Delivery status tracking.
- Failed email logs.
- Retry mechanism for temporary failures.
- User unsubscribe and notification preferences.

Do not expose API keys or private user information.

6. MOBILE PUSH NOTIFICATIONS

Implement Web Push Notifications and PWA notification support.

Features:

- Request notification permission.
- Register device subscription.
- Save subscription securely in Supabase.
- Send prayer reminders.
- Handle expired subscriptions.
- Allow users to disable notifications.
- Notification history.
- Click notification to open the relevant prayer page.

Explain clearly that browser and device notification permissions are required.

Do not promise delivery when the device, browser, or notification service cannot receive notifications.

7. AUTOMATIC VOICE CALL REMINDER

Implement an optional automated voice-call reminder system.

This is an important additional feature.

A user can voluntarily enable automatic phone calls.

Features:

- Phone number registration.
- Phone number verification.
- Explicit consent before enabling calls.
- One-hour-before-prayer voice call.
- Separate call settings for each prayer.
- Enable or disable automatic calls.
- Call delivery status.
- Failed call logs.
- Retry rules with strict limits.
- User opt-out at any time.
- Admin controls for enabling or disabling the service.

Example voice message in Bangla:

"আসসালামু আলাইকুম। এটি আল আহসান ফাউন্ডেশনের নামাজের প্রস্তুতিমূলক স্মরণবার্তা। আপনার [নামাজের নাম] নামাজের সময় হতে আর এক ঘণ্টা বাকি। অনুগ্রহ করে নামাজের প্রস্তুতি গ্রহণ করুন। ধন্যবাদ।"

Support Bangla and English voice messages.

Use a compatible voice-call provider with verified support for Bangladesh phone numbers.

Do not pretend that calls are working until the provider is configured, credentials are supplied, and a real test call succeeds.

Voice calls may involve additional costs. Display this clearly and obtain user consent.

Do not repeatedly call users who have disabled the feature.

8. USER DASHBOARD

Create a beautiful user dashboard.

Show:

- Greeting with user's name.
- Today's date.
- Hijri date.
- User's current location.
- Five daily prayer times.
- Next prayer countdown.
- Current prayer status.
- Reminder status.
- Notification settings summary.
- Recent reminder history.
- Quick access to Quran, Qibla, Tasbih, and Islamic calendar.

Use a clean Islamic visual style with excellent mobile usability.

9. REMINDER SETTINGS PAGE

Allow users to control:

- Email reminders.
- Push notifications.
- Automatic phone calls.
- Reminder intervals.
- Individual prayer reminders.
- Language preference.
- Sound preference where supported.
- Location.
- Prayer calculation method.
- Time zone.

All preferences must be saved in Supabase and restored after login.

10. ISLAMIC FEATURES

Add the following modules:

A. Quran:

- Surah list.
- Arabic text.
- Bengali translation.
- English translation.
- Audio recitation where reliable sources are available.
- Bookmarking.

B. Hadith:

- Hadith collections.
- Bengali translations.
- Reference and source information.

C. Digital Tasbih:

- Digital counter.
- Reset button.
- Common Dhikr options.
- Personal counter history.

D. Qibla Compass:

- Direction to Kaaba.
- Device compass support where available.
- Manual location fallback.

E. Islamic Calendar:

- Hijri calendar.
- Gregorian calendar.
- Important Islamic dates.
- Ramadan calendar.

F. Ramadan:

- Sehri time.
- Iftar time.
- Ramadan countdown.
- Daily Ramadan calendar.

G. Prayer Tracker:

- Personal prayer tracking.
- Daily and monthly history.
- Private user data.
- Optional personal statistics.

Do not fabricate Quran verses, Hadith, references, or religious rulings. Use trustworthy sources and identify references clearly.

11. ADMIN DASHBOARD

Create a secure and separate Admin Dashboard.

Only authorized administrators can access it.

Admin features:

Overview:

- Total registered users.
- Active users.
- New registrations.
- Total email reminders.
- Total push notifications.
- Total voice calls.
- Failed deliveries.
- System status.

User management:

- View users.
- Search users.
- Filter users.
- View user profiles.
- Manage account status.
- View notification preferences.
- View user activity logs.

Notification management:

- Email delivery statistics.
- Push delivery statistics.
- Voice-call statistics.
- Failed notification records.
- Retry eligible failed deliveries.
- Announcement management.

Content management:

- Manage announcements.
- Manage Islamic content.
- Manage help pages.
- Manage contact information.

System settings:

- Default reminder interval.
- Default language.
- Email provider settings status.
- Voice provider settings status.
- Prayer calculation defaults.
- Application maintenance mode.

Security:

- Role-based access control.
- Admin audit logs.
- Secure admin authorization.
- Never rely only on hiding admin buttons in the frontend.

12. CONTACT AND SUPPORT

Create a Contact Us page.

Features:

- Admin phone number.
- Click-to-call button.
- WhatsApp contact button.
- Email contact.
- Support request form.
- Frequently Asked Questions.

The administrator must be able to update contact information from the Admin Dashboard.

13. DATABASE DESIGN IN SUPABASE

Create properly structured Supabase PostgreSQL tables.

Required tables:

1. profiles
2. user_roles
3. user_locations
4. prayer_settings
5. prayer_times
6. reminder_preferences
7. scheduled_reminders
8. email_delivery_logs
9. push_subscriptions
10. push_delivery_logs
11. verified_phone_numbers
12. voice_call_preferences
13. voice_call_logs
14. notification_history
15. announcements
16. support_requests
17. quran_bookmarks
18. tasbih_records
19. prayer_tracking
20. admin_audit_logs
21. application_settings

Use proper:

- Primary keys.
- Foreign keys.
- Unique constraints.
- Indexes.
- Timestamps.
- Data validation.
- Relationships.
- Row Level Security.

Users must only access their own private data.

Administrators must have controlled access according to their assigned roles.

Never expose service-role keys to the frontend.

14. AUTOMATION AND SCHEDULING

Create a reliable server-side scheduling system.

Requirements:

- Calculate upcoming prayer times for registered users.
- Generate future reminder jobs.
- Execute scheduled jobs automatically.
- Send emails.
- Send push notifications.
- Trigger optional voice calls.
- Record each delivery result.
- Prevent duplicate deliveries.
- Handle time zone differences.
- Handle daylight-saving changes where applicable.
- Update schedules when prayer times change.
- Retry temporary failures safely.
- Avoid excessive API requests.

The scheduler must continue operating even when users close the website.

Do not depend on a browser tab being open.

Use Supabase Edge Functions and a suitable scheduled execution mechanism.

Use idempotency keys and database constraints to prevent duplicate delivery.

15. PWA AND MOBILE EXPERIENCE

Make the application installable on Android devices.

Features:

- Web app manifest.
- Service worker.
- Install prompt.
- App icon.
- Splash screen.
- Responsive layouts.
- Offline fallback.
- Cached static assets.
- Notification support where available.

The application must work smoothly on:

- Android phones.
- iPhones where supported.
- Tablets.
- Desktop browsers.

Clearly communicate any platform-specific notification limitations.

16. UI/UX DESIGN

Design a premium Islamic application.

Design requirements:

- Modern Islamic visual identity.
- Clean dashboard.
- Elegant typography.
- Green, white, and subtle gold color palette.
- Light mode.
- Dark mode.
- Responsive navigation.
- Mobile bottom navigation.
- Accessible buttons and forms.
- Loading states.
- Empty states.
- Error states.
- Success messages.

Avoid clutter and unnecessary animations.

All pages must have consistent branding.

17. SECURITY AND PRIVACY

Implement production-level security.

Requirements:

- Supabase RLS on all private tables.
- Secure authentication.
- Server-side validation.
- Rate limiting for sensitive actions.
- Secure API key storage.
- Admin role protection.
- Input sanitization.
- Protection against unauthorized database access.
- User data deletion support.
- Notification consent management.
- Privacy policy.
- Terms of service.

Do not expose private phone numbers, emails, or tokens publicly.

18. DEVELOPMENT AND TESTING

Do not build only a visual prototype.

Build actual functional features.

Development must happen in phases:

Phase 1:

- Project setup.
- Supabase connection.
- Authentication.
- Database schema.
- User profile.

Phase 2:

- Prayer time calculation.
- Location management.
- User dashboard.
- Prayer calendar.

Phase 3:

- Reminder scheduler.
- Email integration.
- Push notification integration.

Phase 4:

- Optional voice-call integration.
- Phone verification.
- Call logs and preferences.

Phase 5:

- Islamic modules.
- Admin Dashboard.
- Contact and support.

Phase 6:

- Security testing.
- RLS testing.
- Notification testing.
- Mobile testing.
- PWA testing.
- Deployment preparation.

After each phase:

- Check for errors.
- Test the implemented features.
- Fix broken links.
- Verify database operations.
- Verify authentication and authorization.
- Do not mark a feature complete until it works.

19. IMPORTANT DELIVERY REQUIREMENTS

Deliver a complete working application, not just a landing page.

The following must be functional:

- Google login.
- User registration.
- Supabase database.
- Prayer time calculations.
- User dashboard.
- Email reminders.
- Push notifications.
- Optional automated voice calls.
- User settings.
- Admin Dashboard.
- Notification logs.
- PWA installation.

If an external integration requires credentials:

1. Build its complete integration structure.
2. Explain which credentials are required.
3. Provide exact configuration instructions.
4. Do not invent credentials.
5. Do not display fake success messages.
6. Test the integration after credentials are configured.

Before deployment, provide:

- Database schema summary.
- Required environment variables.
- Supabase setup instructions.
- Google OAuth setup instructions.
- Email provider setup instructions.
- Push notification setup instructions.
- Voice-call provider setup instructions.
- Vercel deployment instructions.
- Final testing checklist.

FINAL OBJECTIVE:

Build a complete, secure, reliable, professional Islamic Prayer Reminder Platform for Al Ahsan Foundation Bangladesh using Lovable and Supabase.

The system must serve multiple users independently, calculate their local prayer times, and deliver preparation reminders one hour before every prayer through email, push notifications, and optional consent-based automated voice calls.

Prioritize actual functionality, data security, reliability, and a polished user experience over visual appearance alone.
