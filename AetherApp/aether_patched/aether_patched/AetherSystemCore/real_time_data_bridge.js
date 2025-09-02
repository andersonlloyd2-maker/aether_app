
export async function getLiveData(type) {
  if (type === "weather") {
    return "It's currently 73°F and sunny."; // Placeholder until API integration
  } else if (type === "location") {
    return "Philadelphia, PA (mock)";
  } else {
    return "Live data type not supported.";
  }
}
