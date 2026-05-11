export const setitem = (posts) => {
  localStorage.setItem("post", JSON.stringify(posts));
};

export const getitem = () => {
  const data = localStorage.getItem("post");
  return data ? JSON.parse(data) : [];
};                                                              