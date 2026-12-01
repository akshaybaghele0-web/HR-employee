// OPTIONAL: shared database across devices (see README.md, "Option B").
// Leave FIREBASE_CONFIG as null for the simple mode: data is kept in each browser (localStorage).
window.FIREBASE_CONFIG = null;
/* Example to paste after creating a free Firebase project (Project settings > Your apps > Web app):
window.FIREBASE_CONFIG = {
  apiKey: "...", authDomain: "...", projectId: "...", appId: "..."
};
*/
