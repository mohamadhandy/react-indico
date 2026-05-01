import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser } from "../api/users";

const defaultForm = { name: "", email: "" };

export default function AddUserDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: (newUser) => {
      queryClient.setQueryData(["users"], (old) =>
        old ? [{ ...newUser, id: Date.now() }, ...old] : [newUser]
      );
      handleClose();
    },
  });

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    mutation.mutate(form);
  };

  const handleClose = () => {
    setOpen(false);
    setForm(defaultForm);
    setErrors({});
    mutation.reset();
  };

  return (
    <>
      <Button
        variant="contained"
        startIcon={<PersonAddAltIcon />}
        onClick={() => setOpen(true)}
        sx={{ borderRadius: 2 }}
      >
        Add User
      </Button>

      <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Add New User</DialogTitle>
        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={!!errors.name}
              helperText={errors.name}
              fullWidth
              size="small"
            />
            <TextField
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={!!errors.email}
              helperText={errors.email}
              fullWidth
              size="small"
            />
          </Stack>
          {mutation.isError && (
            <p style={{ color: "red", marginTop: 8, fontSize: 13 }}>
              Failed to add user. Try again.
            </p>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={mutation.isPending}
            startIcon={mutation.isPending ? <CircularProgress size={16} /> : null}
          >
            {mutation.isPending ? "Adding..." : "Add User"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
