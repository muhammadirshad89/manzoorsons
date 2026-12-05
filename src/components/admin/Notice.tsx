const OK: Record<string, string> = { status: "Status updated.", note: "Note added.", deleted: "Deleted.", added: "Photo added.", saved: "Changes saved.", password: "Password changed. Other sessions were signed out." };
const ERR: Record<string, string> = {
  invalid: "Please check the values entered.", missing: "That record no longer exists.", note: "A note must be 1 to 2000 characters.",
  storage: "Image storage is not configured.", file: "Choose a JPG, PNG or WebP image up to 3 MB.", upload: "The upload failed. Nothing was saved.",
  orphan: "The gallery entry was deleted, but the stored file could not be removed. Delete it in Cloudinary.",
  password: "The new password must be 12 to 200 characters and match the confirmation.", current: "The current password is not correct.", limited: "Too many attempts. Try again in 15 minutes.",
};

/** Only fixed messages are shown: query-string text is never printed. */
export default function Notice({ ok, error }: { ok?: string; error?: string }) {
  if (error && Object.hasOwn(ERR, error)) return <p className="notice bad" role="alert">{ERR[error]}</p>;
  if (ok && Object.hasOwn(OK, ok)) return <p className="notice good" role="status">{OK[ok]}</p>;
  return null;
}
