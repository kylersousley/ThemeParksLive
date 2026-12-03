# SE3010-Final-Project

## ThemeParksLive

ThemeParksLive is a React Native app built with Expo that shows live ride wait times for theme parks around the world. Park and ride data comes from the [ThemeParks.wiki API](https://api.themeparks.wiki/v1).

## Features

1. **Park list:** browse and search all parks.
2. **Park info:** see each ride's status and current wait time.
3. **Favorites:** star parks to save them in the Favorites tab.
4. **Park photos:** pick a photo from your library for each park.
5. **Top 10:** fill 10 slots by choosing a park, then a ride, and drag the rows to reorder them.
6. **Wait-time alerts:** tap the bell on a ride to set a wait-time limit. The bell fills in when an alert is set. While the app is open, wait times are checked every minute, and you get a notification when a ride drops under its limit. On Android (development build), alerts are also checked about every 15 minutes while the app is in the background (not swiped closed).
7. **Themes:** change the app's color theme from the settings page.
8. **Location:** if you're at a park, it shows at the top of the park list with a "You're Here" marker. Each park you're at is also logged once per day, and you can see your past visits in the History tab.

## How to Run

1. `cd ThemeParksLive`
2. `npm install`
3. `npx expo start --go`, then open it in Expo Go

Everything except background notifications works in Expo Go. To test background notifications, build the development build on an Android emulator or device with `npx expo run:android`.

## App Design Sketch

![App Design Sketch](/App%20sketch.jpg)

## Packages Used

1. **Tabs**
2. **Haptics**
3. **AsyncStorage**
4. **Image Picker**
5. **Linear Gradient**
6. **Reorderable List** (with Gesture Handler)
7. **Notifications**
8. **Location**
9. **Background Task** (with Task Manager)
10. **Dev Client** (for the development build)

## Types of Data Stored

1. Favorites
2. User selected photos on individual park list rows
3. Top 10 ride rankings
4. Ride wait-time alerts
5. Park coordinates (fetched once and saved, used to find which park you're at)
6. Park visits (park and date)

## HIG and Material Design Implementation

In both HIG and Material Design, they say the hitbox size of buttons should be about 44-48px. I implemented this with my star icon buttons used for favorites, in which I increased their hitbox size to 48px (the icon itself is 26px with 4px padding and a hitslop of 7). I also implemented this with the camera button found in the park info pages and the custom button components used for theme selection.
(https://developer.apple.com/design/human-interface-guidelines/buttons)

Material Design also says that when tapping on list rows with multiple actions, the primary action (such as navigation) should take most of the space. I previously had navigation only occur upon tapping an arrow button on the right side of each list row, but I changed it so the whole list row is tappable and replaced the arrow icon button with the favorites button.
(https://m3.material.io/components/lists/guidelines)

Both HIG and Material Design say you shouldn't only rely on color to emphasise something, there should be alternative ways of selection indication. I implemented this in my change themes page, where each button used to change the color is completely filled in with a check mark icon on the left of the button that correlates to the currently selected theme.
(https://developer.apple.com/design/human-interface-guidelines/color)

HIG says that an empty screen can be confusing if it isn't obvious what to do next, so you should guide people on the actions they can take and give them a button to do it. I implemented this in my Top 10 tab. Empty slots used to show a long "Empty - tap edit to add a ride" message along with an edit button and a drag handle, which made each card look busy. Now an empty slot only shows its rank and "+ Add a ride" with a dashed outline, the whole row is tappable to choose a ride, and the edit button and drag handle only show once a slot has a ride.
(https://developer.apple.com/design/human-interface-guidelines/writing)

HIG says you should only request permission when your app clearly needs it, and ideally wait until people actually use the feature that needs it. It also says the permission message should clearly describe how your app uses it. I implemented this with my wait-time alerts, where the app doesn't ask for notification permission when it opens, but only when the user taps the bell on a ride and chooses a wait time. For location, I added a clear message to the permission request that says "ThemeParksLive uses your location to show which park you're at."
(https://developer.apple.com/design/human-interface-guidelines/privacy)
