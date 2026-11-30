const rawAdminUids = import.meta.env.VITE_ADMIN_UIDS || "";

const adminIdList = rawAdminUids
  .split(",")
  .map((uid) => uid.trim())
  .filter(Boolean);

export default adminIdList;
