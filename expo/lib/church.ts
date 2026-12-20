// Facts about the church that the website also states on its Connect and Giving pages.
export const church = {
  name: "House of Prayer Church DMV",
  street: "3846 King St",
  city: "Alexandria, VA 22302",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=38.8315147%2C-77.0939320",
  givingNumber: "832 928 1170",
  email: "contact@houseofprayer.com",
  social: [
    { id: "youtube", label: "YouTube", detail: "Watch services live", symbol: "play.circle", url: "https://www.youtube.com/@rahabot" },
    { id: "facebook", label: "Facebook", detail: "News and photos", symbol: "person.2", url: "https://www.facebook.com/share/1bngFxjwt3/?mibextid=wwXIfr" },
    { id: "tiktok", label: "TikTok", detail: "@apoheni", symbol: "music.note", url: "https://www.tiktok.com/@apoheni?_r=1&_t=ZT-98QVXpqFINC" },
  ],
} as const;
