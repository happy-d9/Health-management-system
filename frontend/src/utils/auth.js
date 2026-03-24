// export const getToken = () => localStorage.getItem("token");

// export const getUser = () => {
//   const u = localStorage.getItem("user");
//   try {
//     return u ? JSON.parse(u) : null;
//   } catch (err) {
//     console.error("Invalid user JSON:", u);
//     return null;
//   }
// };

// export const setAuth = (data) => {
//   localStorage.setItem("token", data.token);
//   localStorage.setItem("user", JSON.stringify(data.user));
// };

// export const logoutUser = () => {
//   localStorage.removeItem("token");
//   localStorage.removeItem("user");
//   window.location.href = "/login";
// };

export const ROLES = {
  PATIENT: "patient",
  DOCTOR: "doctor",
  ADMIN: "admin",
};

export const getToken = (role) => {
  if (!role) return null;
  return localStorage.getItem(`${role}_token`);
};

export const setAuth = (data) => {
  const role = data?.user?.role;

  if (!role) {
    console.error("Role missing in user data");
    return;
  }

  localStorage.setItem(`${role}_token`, data.token);
  localStorage.setItem(role, JSON.stringify(data.user));
};

export const getUser = (role) => {
  const u = localStorage.getItem(role);
  try {
    return u ? JSON.parse(u) : null;
  } catch {
    return null;
  }
};

export const isLoggedIn = (role) => {
  return !!getToken(role) && !!getUser(role);
};

export const isPatient = () => isLoggedIn(ROLES.PATIENT);
export const isDoctor = () => isLoggedIn(ROLES.DOCTOR);
export const isAdmin = () => isLoggedIn(ROLES.ADMIN);

export const logoutRole = (role) => {
  localStorage.removeItem(`${role}_token`);
  localStorage.removeItem(role);
};

export const logoutUser = () => {
  Object.values(ROLES).forEach((role) => {
    localStorage.removeItem(`${role}_token`);
    localStorage.removeItem(role);
  });

  localStorage.removeItem("patientData");
  localStorage.removeItem("doctorData");

  window.location.href = "/login";
};
