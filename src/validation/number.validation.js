export const handleKeyPress = (e) => {
  if (e.key !== "Tab" && e.key !== "Backspace" && !/[0-9]/.test(e.key)) {
    e.preventDefault();
  }
};
