// Thin wrapper so components don't import react-hot-toast directly —
// makes it trivial to swap the toast library later without touching UI code.
import toast from 'react-hot-toast'

export const notify = {
  success: (msg) => toast.success(msg),
  error: (msg) => toast.error(msg),
  info: (msg) => toast(msg),
}
