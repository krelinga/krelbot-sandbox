# krelbot-sandbox
Test repository for krelbot

## Sessions

`session.js` works out when a login session ends. A session lasts 12 hours from
its start. All times are in milliseconds since the Unix epoch, as `Date.now()`
returns them.

```js
import { isExpired, sessionEnd, timeLeft } from "./session.js";

const start = Date.now();
const threeHoursLater = start + 3 * 60 * 60 * 1000;

sessionEnd(start); // start + 43200000
isExpired(start, threeHoursLater); // false
timeLeft(start, threeHoursLater); // "9 hours"
```

- **`sessionEnd(start)`** returns the time at which a session that began at
  `start` ends.
- **`isExpired(start, now = Date.now())`** returns whether the session has ended
  at `now`. It is `true` from the exact end time onwards.
- **`timeLeft(start, now = Date.now())`** returns how long the session still
  lasts at `now`, as English text to show to people:
  - It uses the largest unit that fits, such as `"3 hours"`, `"5 minutes"` or
    `"1 second"`.
  - It rounds down, so it never claims more time than there is. With 1 hour and
    59 minutes left, it returns `"1 hour"`.
  - In the last second it returns `"less than a second"`.
  - Once the session has ended it returns `"expired"`.

## Tests

Run `npm ci` once, then `npm test`.
