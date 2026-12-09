// Real content negotiation: an agent that sends `Accept: text/markdown`
// gets a markdown version of the page instead of the HTML. Everyone else
// (regular browsers) gets the normal HTML, unchanged. Vary: Accept is set
// on BOTH branches so shared caches/CDNs don't serve the wrong variant to
// the wrong requester.

const MARKDOWN = {
  '/': `# Fit-Check

One photo. Real macros. A plan that adapts daily.

Fit-Check reads real, home-cooked meals from a photo or description, adjusts daily calorie/macro targets based on logged activity, and delivers daily plain-language coaching. It also supports households: one shared meal can be split automatically into personalized macros per person, including across different, sometimes opposite, body-composition goals (one cutting, one bulking, one maintaining).

## Key pages
- About: https://fitcheckcoach.com/about.html
- Contact: https://fitcheckcoach.com/contact.html
- Privacy: https://fitcheckcoach.com/privacy.html
- Try the live app: https://fit-check-ukc9.onrender.com

See https://fitcheckcoach.com/llms.txt for guidance on when this product is a good fit.
`,
  '/about.html': `# About Fit-Check

Fit-Check is built by a solo, non-technical founder based in Berlin, dogfooding it with his own household — a couple who cook together but have different body-composition goals (one losing fat, one gaining weight).

Most nutrition apps assume one person, one goal, one plate. Fit-Check reads a single shared meal and splits it into personalized macros and portions per person instead.

It's an early, actively-developed product, being built in the open.

Contact: hello@fitcheckcoach.com
`,
  '/contact.html': `# Contact

Email: hello@fitcheckcoach.com

Fit-Check is built solo, out of Berlin — replies may take a day or two.
`,
  '/privacy.html': `# Privacy, in plain English

Last updated 8 December 2026.

- **The app asks before it first uses AI** on each device, and you can turn AI off in Settings. This doesn't affect Siri or Alexa.
- **When you analyze a meal**, your photo or description, answers and portion note go through our server to Anthropic (the company behind Claude). We also send who ate, your region, saved kitchen items, and the names, goals and daily targets of everyone in your setup. Nutrition-label photos go the same way, without those details. We don't save the photos.
- **Your coach only gets data when you ask.** Through our server, we send Anthropic your question, recent chat, and data for everyone in your setup: names, body and training goals, targets, today's meals and times, workouts, steps, latest weight and trend, totals from yesterday and the past week, and each person's plan for today and tomorrow (planned workouts and the meals still to eat). We don't save the chat on our server. Coach notes are saved on your device.
- **If you tap "Ask coach about this week"**, we send Anthropic the named person's name, goal, daily targets, and weekly food, workout and weight totals. This note is saved on your device.
- **Anthropic may keep data** it receives for a limited time under its own policies.
- **When you search for packaged food**, your search words or barcode go through our server to Open Food Facts. Searches by name may also include your country.
- **If backup is off and you don't share a household**, your profile and log are saved on this device only, not on our server. Data is still sent when you use the features listed here.
- **If you turn on backup (the app asks when you sign up, and it's on unless you untick it) or create or join a shared household**, we save everyone's profiles, regions, meals, workouts, weights, steps, kitchen items and week plans (planned workouts and meals, finished plan workouts and shopping ticks) using our hosting and database providers (Render and Neon). Anyone with the code can see and change this data. Leaving disconnects this device but doesn't delete the shared data. Email us to ask for it to be deleted. Turning off backup in Settings deletes it from our server.
- **If you connect Siri, Alexa or Apple Health**, Apple or Amazon handles what you say. Meals you log by voice go through our server to Anthropic with the meal details listed above. Synced workouts, weight and steps are saved in your shared household. Apps you use to send this data, such as Health Auto Export, have their own privacy policies.
- **If you use the Android app and connect Health Connect**, Fit-Check reads your workouts, steps and weight from Health Connect, where apps like Samsung Health, Fitbit, Polar and Strava share their data. It reads them only when you open the app and saves them in your shared household, like Apple Health data. You can remove Fit-Check's access in Health Connect at any time.
- **If you turn on reminders**, we save your name, notification details, time zone, logging status and remaining calories and protein. We use your browser's notification service to send reminders. Turning reminders off asks our server to delete this data.
- **If you connect Garmin**, Garmin sends our server each new workout: type, start time, duration, distance, calories, average heart rate and device name. We use it only to add the workout to your log, count it toward your weekly goal and tick off a planned workout. It's stored by our hosting and database providers (Render and Neon) until your phone collects it, and afterwards in your shared household if you use one. If you've agreed to AI, your coach may see it too (see the AI statement below). We never sell Garmin data or get your Garmin password. Disconnecting in the app removes the connection on our server and tells Garmin to stop sending.
- **If you send feedback**, we save your message, any screenshot you add, the email you give for a reply, the screen you were on, your type of phone and the app version. We send it to the Fit-Check team by email (through Resend) and Telegram. Your household code and logs are not included.
- **Usage counts in the app:** the app counts what's used, like "a meal was logged by photo on day 3" or "the coach was asked", with Umami, which doesn't use cookies. We never send names, foods, weights, calories or other health numbers to it. Umami can see technical details such as your IP address, like any website.
- **When the app loads**, our hosting provider and Google Fonts can see technical details such as your IP address.
- **When you visit this website**, our hosting provider (Netlify), Google Fonts and our visitor counter (Umami) can see technical details such as your IP address. Umami doesn't use cookies. We use it to see page views, which site people came from and button clicks. These reports don't show us your name.
- We don't sell your data or show ads.

## AI transparency statement

Fit-Check uses one AI provider: Anthropic (the company behind Claude), through its API. AI is used only to read meals you describe or photograph and to answer your coach questions. Before AI is used for the first time on a device, the app asks for your permission. If you agree, your coach requests can include your recent workouts, including ones from Garmin or Health Connect. You can withdraw this at any time with "Turn off AI on this device" in Settings, and the app then sends nothing to Anthropic. Anthropic doesn't use data sent through its API to train its models, and we never use your data, including Garmin data, to train, test or improve any AI model.

## Your data and your choices

- **See and correct** everything you've logged in the app, and change your profile in Settings.
- **Delete** any meal, workout or weight in Progress. To delete a whole shared household from our server, email us.
- **Get a copy** of your data by emailing us. We'll send it to you as a file.
- **Withdraw consent** at any time: turn off AI in Settings, disconnect Garmin in the app, or remove Fit-Check's access in Health Connect or Apple Health.

Contact: hello@fitcheckcoach.com
`,
};

export default async (request, context) => {
  const url = new URL(request.url);
  const path = url.pathname === '' ? '/' : url.pathname;
  const accept = request.headers.get('accept') || '';

  if (accept.includes('text/markdown') && MARKDOWN[path]) {
    return new Response(MARKDOWN[path], {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Vary': 'Accept, Accept-Encoding',
      },
    });
  }

  const response = await context.next();
  response.headers.set('Vary', 'Accept, Accept-Encoding');
  return response;
};

export const config = { path: ['/', '/about.html', '/contact.html', '/privacy.html'] };
