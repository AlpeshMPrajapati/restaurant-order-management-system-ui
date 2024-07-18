export const loadState = () => {
  try {
    const data = localStorage.getItem("appState");
    if (data == null) {
      return undefined;
    }
    return JSON.parse(data);
  } catch (error) {
    console.log(error);
    return undefined;
  }
};

export const saveState = (data) => {
  try {
    localStorage.setItem("appState", JSON.stringify(data));
  } catch (error) {
    console.log(error);
  }
};
