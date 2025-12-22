
const todaysDateObj = new Date();

// Date(year, month, day, hour, minute, second, ms);
// month 0-11
// day 0-23
const specificDate = new Date(2025, 11, 17, 23, 22)
// or save ms after epoch date, or various strings


/*
Notice that you said the hour was 23 (11pm) on 17th, but what got saved was
4am on the 18th, that's because it gets saved to UTC

UTC = timezone, specifically a time standard (it's 0 offset of GMT greenwich mean time)

ISO is a format for representing dates and times, here it is
2025-12-18T04:22:00.000Z
that Z means "Zulu Time" or UTC

Here's some other times in ISO format in other timezones
// ISO format, EST timezone (UTC-5)
"2025-12-17T23:22:00.000-05:00"

// ISO format, JST timezone (UTC+9)
"2025-12-18T08:22:00.000+09:00"

Notice there's no Z and it's +/- hours and minutes
*/

console.log('The Default:  ', specificDate);
console.log('iso (default):', specificDate.toISOString());
// The Default:   2025-12-18T04:22:00.000Z
// iso (default): 2025-12-18T04:22:00.000Z

console.log('utc:', specificDate.toUTCString());
// utc: Thu, 18 Dec 2025 04:22:00 GMT
// This is in RFC 7231 format (formerly RFC 1123), which is a human-readable format commonly used in HTTP headers.

console.log('local:', specificDate.toLocaleString());
// local: 12/17/2025, 11:22:00 PM
console.log('just local time:', specificDate.toLocaleTimeString());
// just local time: 11:22:00 PM
console.log('just local date:', specificDate.toLocaleDateString());
// just local date: 12/17/2025

console.log('-------------------------------');

const epochTime = new Date(0)
console.log('epochTime:', epochTime); // epochTime: 1970-01-01T00:00:00.000Z

console.log('ms from epoch of a time', specificDate.getTime(), specificDate.valueOf());
// ms from epoch of a time 1766031720000 1766031720000
const difference = Date.now() - specificDate
console.log('ms difference: ', difference);
console.log('minutes difference: ', Math.floor(difference / 1000 / 60), 'minutes');

/*
  Days in future are bigger than days in the past (more ms since epoch) so that's how you
  can use them in booleans and comparisons
*/

console.log('-------------------------------');

// Get explicit number values for time components
const year = specificDate.getFullYear();
const month = specificDate.getMonth();
const dayOfMonth = specificDate.getDate(); // 0-11 start on jan
const dayOfWeek = specificDate.getDay(); // 0-6 start on sun
const minutes = specificDate.getMinutes();
const second = specificDate.getSeconds();
const ms = specificDate.getMilliseconds();
console.log('year:', year);
console.log('month:', month);
console.log('dayOfMonth:', dayOfMonth);
console.log('dayOfWeek:', dayOfWeek);
console.log('minutes:', minutes);
console.log('second:', second);
console.log('ms:', ms);


// To get human readable things, you can also use formatting

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat#locale_options
console.log('Real example: ', specificDate.toLocaleDateString('default', {
  weekday: "short", // long
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: '2-digit', // 02 instead of 2
  minute: 'numeric', // 2 instead of 02
  hour12: true, // default uses AM/PM, false sets it to 24 hours
  timeZoneName: 'short', // EST vs long Eastern Standard Time
  // timeZone: 'EST' // you can set this explicity
}));

console.log('The word only', specificDate.toLocaleDateString('default', { weekday: "short", }));


console.log('---------------------------------');
// You can update a time directly with these methods, but also use math to find other
// setFullYear(), setMonth(), setHours(), setMinutes
specificDate.setDate(specificDate.getDate() + 1);
// Now tomorrow
console.log('tomorrow:', specificDate);

// Return value of specificDate.setDate(specificDate.getDate() + 1) is ms

specificDate.setDate(specificDate.getDate() - 1);

console.log('today day:', specificDate.toLocaleDateString('en-us', { weekday: 'short' }));
specificDate.setDate(specificDate.getDate() + 7);

console.log('next week day:', specificDate.toLocaleDateString('en-us', { weekday: 'short' }));

const year = specificDate.getFullYear();
const month = specificDate.getMonth();
const dayOfMonth = specificDate.getDate(); // 0-11 start on jan
const dayOfWeek = specificDate.getDay(); // 0-6 start on sun
const minutes = specificDate.getMinutes();
const second = specificDate.getSeconds();
const ms = specificDate.getMilliseconds();
const epoch = specificDate.getTime();

// Non destructive way
function addMinutes(date, minutes) {
  const oneMinuteMs = 1000 * 60;
  return new Date(date.getTime() + minutes * oneMinuteMs);
}

function addDay(date, days) {
  const oneDayMs = 1000 * 60 * 60 * 25;
  return new Date(date.getTime() + days * oneDayMs)
}

const isOverlapping = (start1, end1, start2, end2) => {
  return start1 <= end2 && start2 <= end1;
}

const daysFrom = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  // Convert to UTC timestamps at the start of the day to ignore time of day and DST
  const date1_utc = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
  const date2_utc = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());

  const differenceInMs = Math.abs(date2_utc - date1_utc);

  const oneDayMs = 1000 * 60 * 60 * 24;

  return Math.floor(differenceInMs / oneDayMs);
}

console.log(isOverlapping(new Date(0), new Date(100), new Date(150), new Date(150)))

console.log('Real example: ', specificDate.toLocaleDateString('default', {
  weekday: "short", // long
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: '2-digit', // 02 instead of 2
  minute: 'numeric', // 2 instead of 02
  hour12: true, // default uses AM/PM, false sets it to 24 hours
  timeZoneName: 'short', // EST vs long Eastern Standard Time
  // timeZone: 'EST' // you can set this explicity
}));