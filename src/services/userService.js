import api from "../config/api";

export const uploadProfilePic = (file) => {
  const formData = new FormData();
  formData.append("image", file);

  return api.post("/users/upload-profile-pic", formData);
};