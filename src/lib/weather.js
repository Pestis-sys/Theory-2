// Capitalizes the first letter of each word, e.g. "moderate rain" -> "Moderate Rain"
function toTitleCase(value = "") {
  return value.replace(/\w\S*/g, (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  });
}

// Picks the place to show weather for, in this order:
// 1) profile.weather.location  2) city from timeZone.zone  3) contacts.location
export function getWeatherLocationFromProfile(profile) {
  const customLocation = profile?.weather?.location?.trim();
  if (customLocation) {
    return customLocation;
  }

  const timeZone = profile?.timeZone?.zone;
  if (timeZone && timeZone.includes("/")) {
    const cityFromTimeZone = timeZone.split("/").pop().replace(/_/g, " ");
    if (cityFromTimeZone) {
      return cityFromTimeZone;
    }
  }

  const contactLocation = profile?.contacts?.location?.trim();
  return contactLocation || "Edmonton";
}

// Asks OpenWeather for the current weather and returns only what the card needs
export async function getWeatherForProfile(profile, apiKey) {
  const location = getWeatherLocationFromProfile(profile);

  // No key: return a friendly message instead of calling the API
  if (!apiKey) {
    return {
      location,
      error: "Add your weather API key in local environment settings to show live weather.",
    };
  }

  const weatherUrl = new URL("https://api.openweathermap.org/data/2.5/weather");
  weatherUrl.searchParams.set("q", location);
  weatherUrl.searchParams.set("units", "metric");
  weatherUrl.searchParams.set("appid", apiKey);

  try {
    const response = await fetch(weatherUrl.toString());
    if (!response.ok) {
      throw new Error(`OpenWeather request failed with ${response.status}`);
    }

    const data = await response.json();
    const current = data?.weather?.[0] || {};
    const locationLabel = [data?.name, data?.sys?.country]
      .filter(Boolean)
      .join(", ");

    return {
      location: locationLabel || location,
      temperatureC: data?.main?.temp ?? null,
      description: toTitleCase(current?.description || ""),
      iconUrl: current?.icon
        ? `https://openweathermap.org/img/wn/${current.icon}@2x.png`
        : null,
    };
  } catch {
    // Any failure (network error or bad response) becomes a friendly message
    return {
      location,
      error: "Unable to load current weather right now.",
    };
  }
}