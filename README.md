# Nestora

An Airbnb-style booking app. Guests search for places and send booking requests, hosts list their properties and accept or decline those requests, and an admin approves new listings and looks after the users. The interface is branded **Stayz**, the project and the API are called **Nestora**.

It's two separate apps in one repo:

```
Nestora-AirBnb_Clone/
  README.md        you're here, the big picture
  backend/         Express + MongoDB API         (port 3000)
  frontend/        React + Vite app              (port 5173)
```


## Tech at a glance

| Part | Built with |
|------|-----------|
| Backend | Node.js, Express 5, MongoDB with Mongoose, JWT, Nodemailer (Gmail), Multer and Cloudinary |
| Frontend | React 19, Vite, React Router, Redux Toolkit, Axios, Tailwind CSS 4, Leaflet, Swiper, Lenis, GSAP |

## Before you start

You need these installed or set up:

- **Node.js 22.12 or newer.** Two backend files use `import`/`export` inside an otherwise `require` based project, and older Node versions refuse to load that.
- **A MongoDB database.** A free Atlas cluster is fine, or a local one.
- **A Cloudinary account** for photo uploads (the free plan is enough).
- **A Gmail account set up for OAuth2** so the server can email verification codes. This is the fiddliest part. You create credentials in the Google Cloud console and get a refresh token for the account you'll send from.

## Running the whole thing

Open two terminals.

**Terminal 1, the backend**

```bash
cd backend
npm install
```

Create `backend/.env` with the keys listed in the table further down, then:

```bash
npm run dev
```

You should see "Server is running on port 3000" and "Database Connected successfully". If it exits straight away with "... is not defined in environment variables", a key is missing from `.env`.

**Terminal 2, the frontend**

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

**Then make yourself an admin** (once the app is running and you have an account):

1. On the site, click Sign up and create an account. Any role is fine, it just has to exist.
2. Open the email, copy the 6 digit code and enter it on the verify page.
3. In a terminal, from the `backend` folder:

   ```bash
   npm run make-admin -- youremail@gmail.com
   ```

4. Log out on the site if you were logged in.
5. Go to http://localhost:5173/admin452 and sign in there.

That last step matters. Admins can't use the normal login page, it'll tell you to use the admin one. The `/admin452` address isn't linked from anywhere on purpose.

## Environment variables

Only the backend really needs them. They go in `backend/.env`:

| Key | What it's for |
|-----|---------------|
| `MONGO_URI` | Your MongoDB connection string |
| `JWT_SECRET` | A long random string used to sign tokens |
| `GOOGLE_CLIENT_ID` | Google OAuth2 client id |
| `GOOGLE_CLIENT_SECRET` | Google OAuth2 client secret |
| `GOOGLE_REFRESH_TOKEN` | Refresh token for the sending Gmail account |
| `GOOGLE_USER` | The Gmail address emails are sent from |
| `CLOUDINARY_CLOUD_NAME` | From your Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | From your Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | From your Cloudinary dashboard |
| `FRONTEND_URL` | The deployed frontend origin, such as `https://your-app.vercel.app` |

The frontend has one optional value, `VITE_API_URL` (see `frontend/.env.example`). Leave it empty in development and Vite proxies `/api` requests to the local backend at `http://localhost:3000`. To call the backend directly instead, set it to `http://localhost:3000`. For a deployed frontend, set it to the deployed backend URL. Restart Vite after changing this value.

For this deployment, use the `backend` folder as the Render service root and `npm start` as its start command. Set the required backend environment variables above and set `FRONTEND_URL` to `https://nestora-airbnb.vercel.app`. Render provides the `PORT` automatically. In Vercel, use the `frontend` folder as the project root and set `VITE_API_URL` to `https://nestora-airbnb-clone-backend.onrender.com` (without `/api`). Node.js 22.12 or newer is required for the backend.

Never commit `.env`. It's already in the backend's `.gitignore`, just make sure it doesn't end up inside a zip or a screenshot you share. If it ever does, make new keys.

## The three kinds of users

| Role | How you become one | What you can do |
|------|--------------------|-----------------|
| Guest | Sign up and pick "I want to book stays" | Search, save stays, book, cancel, review after a stay |
| Host | Sign up and pick "I want to host" | Add and edit listings, accept or decline requests, mark stays completed |
| Admin | The `make-admin` command, nothing else | Approve listings, manage users, see every booking |

There's no button for a guest to upgrade themselves to host. If someone wants to do both, the simplest way is two accounts with two different emails. (The API does let an admin change a role through `PATCH /api/admin/users/:id/role`, but the admin pages don't have a screen for it yet.)

## How it all works, start to finish

This is the path a stay takes from nothing to a finished trip.

**1. A host signs up**
They fill in the sign up form (name, email, phone, password, a profile photo, and they choose "host"). The photo is uploaded to Cloudinary. The server creates the account as unverified and emails a code that lasts 5 minutes. They type the code on the verify page and the account becomes active. After that they can log in.

**2. The host adds a listing**
In the host dashboard they go to My listings and then Add listing. They fill in the details, tick amenities, search for the place or click the map to drop a pin, and upload up to 10 photos. When they send it, the photos go to Cloudinary and the listing is saved with the status `DRAFT`. In the dashboard it shows as **In review**. Nobody else can see it yet.

**3. An admin approves it**
The admin signs in at `/admin452`. The overview page has a review queue, and the Listings page has an "In review" tab. Pressing Approve changes the status to `PUBLISHED`. Reject, or Take down on a live one, sets it to `UNAVAILABLE`. A host can also hide their own listing, which does the same thing.

**4. A guest finds it**
The listing now appears on the home page, on Explore, and on the map. Guests can filter by city, property type, number of guests and price. They can tap the heart to save it (saved stays are kept in their browser).

**5. The guest sends a booking request**
On the listing page they pick check-in and check-out dates and the number of guests, then continue to checkout. If they aren't logged in they're sent to log in first and brought back. Checkout confirms the details and sends the request. The booking is created as `PENDING` and the total is simply price times nights. Nothing is charged, there's no payment in this project.

The server refuses the request if the dates are in the past, check-out isn't after check-in, the dates clash with another booking for the same place, or the guest is trying to book their own listing.

**6. The host answers**
The request shows up in the host's Bookings page (and on their overview). Accept moves it to `CONFIRMED`. The guest can see the new status in My trips.

**7. The stay happens**
Once the check-out date has passed, the host presses Mark completed and the booking becomes `COMPLETED`. The server won't allow this earlier.

**8. The guest leaves a review**
On My trips, a completed stay now has a Write a review button. They give 1 to 5 stars and an optional comment. You can only review a booking once, and only if it was completed. The rating and comment appear on the listing page, along with the average rating.

**Cancelling:** a guest can cancel a booking from My trips any time before it's completed.

### Booking statuses

```
PENDING  ->  CONFIRMED  ->  COMPLETED
   |             |
   +---------> CANCELLED
```

### Listing statuses

```
DRAFT (In review)  ->  PUBLISHED (Live)  <->  UNAVAILABLE (Hidden)
```

## How the frontend and backend talk

- Every call goes to `/api/...`.
- When someone logs in, the server returns an **access token** (good for 15 minutes) in the response and sets a **refresh token** (good for 7 days) in an httpOnly cookie.
- The frontend keeps the access token in memory and sends it as a Bearer header. It never touches localStorage.
- When a request comes back 401 because the token ran out, the frontend quietly asks `/api/auth/refresh-token` for a new one (the cookie goes along by itself) and repeats the request. The person doesn't notice.
- When the page is refreshed the access token is gone from memory, so the app asks for a new one on startup using the cookie. That's why people stay logged in.
- Files (profile photos and listing photos) are sent as multipart form data. Everything else is JSON.
- Errors from the server come back as `{ message: "..." }` and the frontend shows that message.

## When something doesn't work

**The server won't start and complains about an environment variable.**
A key is missing or misspelled in `backend/.env`. The message names the one it couldn't find.

**`ERR_REQUIRE_ESM` when starting the backend.**
Your Node version is too old. Use 22.12 or newer.

**The verification email never arrives.**
Check the backend terminal for an error first. It's nearly always the Google OAuth2 setup: wrong client id or secret, an expired or revoked refresh token, or `GOOGLE_USER` not being the account the token was made for. Also look in spam. The code only lasts 5 minutes, and there's currently no way to resend it.

**"Administrators must sign in through the admin access page."**
The account is an admin. Use `/admin452` instead of `/login`.

**I ran make-admin and I'm still not an admin.**
Log out and back in (through `/admin452`). The role is stored in the token, so an old session doesn't know about the change. Also check the message the script printed. It refuses accounts that aren't verified or aren't active, and it says so.

**Photo upload fails.**
Each photo must be JPG, PNG or WEBP and 5 MB or less, and a listing takes at most 10. Right now an oversized file makes the server return an HTML error page, which shows up as a vague error on the site.

**Everything says "Something went wrong" or loads forever.**
The backend probably isn't running, or isn't on port 3000. Open http://localhost:3000/api/properties in the browser. You should see JSON.

**The browser shows a CORS error.**
The backend allows `http://localhost:5173` and the listed production frontend origins. If Vite started on another port (because 5173 was busy), either free 5173 or add that origin in `backend/src/app.js`.

**Registration returns 404.**
Make sure the backend is running on port 3000. In local development, leave `VITE_API_URL` empty so Vite uses the local backend proxy. If you set a URL, confirm it is the correct backend address and restart Vite.

**Registration returns 500.**
Check the backend terminal for the underlying error. Registration needs a working MongoDB connection, Cloudinary credentials for the profile photo, and Gmail OAuth2 credentials to send the verification code. The registration error message also lists these dependencies.

**I got logged out and the page keeps bouncing me to login.**
The refresh cookie expired (7 days) or the session was revoked. Log in again.

## Known gaps

Things that aren't finished, so nobody is surprised:

- **Decline button.** The frontend calls `PATCH /api/bookings/:id/decline` but the backend doesn't have that route yet, so declining a request fails. The fix is a few lines, written out in `backend/README.md`.
- **Saving the profile.** The profile form sends a multipart body but `PATCH /api/users/me` doesn't parse one. Also fixed in the backend README.
- **No resend code.** If the email code expires, an admin has to fix the account by hand in the database.
- **No payments.** A booking is just a request and a status.
- **No pagination.** Search returns every match.
- **Saved stays are local.** They live in the browser, not in the database.
- **Port and CORS origin are hardcoded** in the backend.
- **A few leftover files** in the frontend (`src/App.jsx`, `components/Hero.jsx`, an empty `index.css`) that the app doesn't use, and the browser tab title is still "frontend".
