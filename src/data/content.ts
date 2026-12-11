// Text content used on the home and support pages.

export interface Feature {
  emoji: string;
  title: string;
  text: string;
}

export const FEATURES: Feature[] = [
  {
    emoji: '🎂',
    title: 'Birthdays & anniversaries',
    text: 'Save the dates of the people you love. Repeat every year, add notes, colours and a priority, and import birthdays from your contacts.',
  },
  {
    emoji: '⏰',
    title: 'Reminders that arrive on time',
    text: 'Get reminders at the time, 10 minutes, an hour, a day, a week or a month before. Snooze, complete or postpone right from the notification.',
  },
  {
    emoji: '🔔',
    title: 'Real alarms',
    text: 'Set alarms with repeat days, labels, gradual volume, vibration, snooze and built-in sounds, or use your own sound.',
  },
  {
    emoji: '🪔',
    title: 'Hindu calendar & Panchang',
    text: 'See tithi, nakshatra, yoga, karana, Choghadiya, Rahukaal, sunrise and sunset, worked out on your phone without the internet.',
  },
  {
    emoji: '🎉',
    title: 'Festivals & holidays',
    text: 'See the public holidays of India and regional festivals. Get reminded about any festival every year, or repeat an event by Hindu date.',
  },
  {
    emoji: '💌',
    title: 'Wishes in your language',
    text: 'Open WhatsApp, Telegram or SMS with a wish ready in English, Gujarati, Hindi or Hinglish. You tap Send, so nothing goes out on its own.',
  },
  {
    emoji: '🖼️',
    title: 'Greeting cards',
    text: 'Pick from 15 frames, add a photo, write a message, then save the card or share it.',
  },
  {
    emoji: '📱',
    title: 'Home screen widgets',
    text: 'Add a calendar, clock, upcoming events, today, birthday countdown, next alarm, quick add or a daily planner to your home screen.',
  },
  {
    emoji: '💾',
    title: 'Backup & restore',
    text: 'Save a backup file to your phone or share it, then restore it on a new phone. Restore only adds what is missing.',
  },
];

export const PRIVACY_POINTS: string[] = [
  'No account and no sign-in.',
  'Your events, notes, contacts, photos and alarms are stored only on your phone. We never receive them.',
  'The app shows ads from Google AdMob. It also sends usage statistics and crash reports to Google Firebase, which are not linked to your name.',
  'Reminders, alarms and the Hindu calendar work without the internet.',
];

export interface Faq {
  q: string;
  /** Plain-text answer paragraphs. */
  a: string[];
}

export const FAQ: Faq[] = [
  {
    q: 'My reminders did not arrive. What should I do?',
    a: [
      'Open More > Notification Settings and check that notifications and exact alarms are allowed. Also check the next point about battery saving, because that is the most common cause.',
    ],
  },
  {
    q: 'Reminders come late, or stop after a while',
    a: [
      "Some phones stop apps in the background to save battery. In your phone's settings, set battery use for Yaadgar to Unrestricted (or allow background activity). You can also tap the battery option in Yaadgar's Settings. The exact path is different on every phone.",
    ],
  },
  {
    q: 'My alarm did not ring',
    a: [
      "Check that the alarm is switched on, that exact alarms are allowed, and that your phone's alarm volume is up. Do not close Yaadgar with a \"clean memory\" or \"boost\" tool, because it can cancel alarms.",
    ],
  },
  {
    q: 'Why do I have to tap Send for every wish?',
    a: [
      'WhatsApp and Telegram do not let other apps send messages by themselves. Yaadgar opens the chat with your wish ready, and you tap Send. This also means nothing is ever sent without you knowing.',
    ],
  },
  {
    q: 'Why is a festival date one day different from my local panchang?',
    a: [
      'Tithi, month and festival dates are calculated on your phone for the city you choose in the calendar settings. Different traditions and places can put a few festivals one day earlier or later. Please check with your local panchang for religious decisions.',
    ],
  },
  {
    q: 'How do I move my events to a new phone?',
    a: [
      'On the old phone open Settings > Backup & Restore and save or share the backup file. On the new phone install Yaadgar, open the same screen and restore the file. Turn on the switch for card photos if you want them too. Restore only adds what is missing and never deletes anything.',
    ],
  },
  {
    q: 'Is my data uploaded anywhere?',
    a: [
      'No. Your events, notes, contacts, photos and alarms stay on your phone, and there is no account. The app sends only usage statistics and crash reports (not linked to your name) to Google Firebase, and loads ads from Google AdMob. See the Privacy Policy for details.',
    ],
  },
  {
    q: 'Why are there ads? Can I change ad settings?',
    a: [
      "Ads keep Yaadgar free. They are never shown on the alarm ringing screen. In the EEA, UK and Switzerland you can change your choice about personalised ads in Settings > Ad privacy settings. On any phone you can reset your advertising ID or turn off ad personalisation in your phone's settings.",
    ],
  },
];
