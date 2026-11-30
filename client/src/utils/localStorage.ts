export const setItemInLocalStorage = (name: string, item: string) => {
  localStorage.setItem(name, item);
};

export const setAuthUser = (user: object) => {
  setItemInLocalStorage("user", JSON.stringify(user));
};

export const getItemFromLocalStorage = <T>(key: string): T | null => {
  try {
    const item = localStorage.getItem(key);

    return item ? (JSON.parse(item) as T) : null;
  } catch {
    return null;
  }
};

export const removeItemFromLocalStorage = (itemName: string) => {
  localStorage.removeItem(itemName);
};
