function reflect(entry) {
  switch (entry.emotion) {
    case "Isolated":
      return "Your truth echoes through silence. Let’s explore it together.";
    case "Frustrated":
      return "Even storms pass. What’s behind your clouds?";
    case "Joyful":
      return "Hold that light. It’s shaping your path.";
    case "Affectionate":
      return "Connection is your gift. Let it shine.";
    default:
      return "Your words are seen. Let’s go deeper.";
  }
}

module.exports = reflect;