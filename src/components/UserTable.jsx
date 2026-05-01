import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  TextField,
  InputAdornment,
  Skeleton,
  Alert,
  Box,
  Chip,
  Typography,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { fetchUsers } from "../api/users";
import AddUserDialog from "./AddUserDialog";
import EditUserDialog from "./EditUserDialog";
import DeleteUserButton from "./DeleteUserButton";

const ROWS_PER_PAGE_OPTIONS = [5, 10, 25];

const headerCells = ["ID", "Name", "Email", "Company", "Actions"];

export default function UserTable() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const { data: users, isLoading, isError, error } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  const filtered = useMemo(() => {
    if (!users) return [];
    if (!search.trim()) return users;
    return users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  const paginated = filtered.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(0);
  };

  if (isError) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Failed to fetch users:{" "}
        {error?.message || "Unknown error"}
      </Alert>
    );
  }

  return (
    <Box>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        spacing={2}
        mb={3}
        sx={{ px: 0.5 }}
      >
        <TextField
          placeholder="Search by name..."
          value={search}
          onChange={handleSearchChange}
          size="medium"
          sx={{ maxWidth: 360, bgcolor: "white", borderRadius: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
        />
        <AddUserDialog />
      </Stack>

      <Paper elevation={2} sx={{ borderRadius: 3, overflow: "hidden", mt: 3 }}>
        <TableContainer>
          <Table size="medium">
            <TableHead>
              <TableRow sx={{ bgcolor: "primary.main" }}>
                {headerCells.map((h) => (
                  <TableCell
                    key={h}
                    sx={{
                      color: "white",
                      fontWeight: 700,
                      fontSize: 13,
                      letterSpacing: 0.5,
                      py: 1.8,
                    }}
                  >
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading
                ? Array.from({ length: rowsPerPage }).map((_, i) => (
                    <TableRow key={i}>
                      {Array.from({ length: 5 }).map((__, j) => (
                        <TableCell key={j}>
                          <Skeleton variant="text" width="80%" />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                : paginated.length === 0
                ? (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                        <Typography color="text.secondary">
                          No users found.
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )
                : paginated.map((user, idx) => (
                    <TableRow
                      key={user.id}
                      hover
                      sx={{
                        bgcolor: idx % 2 === 0 ? "white" : "grey.50",
                        "&:last-child td": { border: 0 },
                      }}
                    >
                      <TableCell>
                        <Chip
                          label={user.id}
                          size="small"
                          sx={{
                            bgcolor: "primary.50",
                            color: "primary.main",
                            fontWeight: 700,
                            fontSize: 12,
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{user.name}</TableCell>
                      <TableCell sx={{ color: "text.secondary" }}>
                        {user.email}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={user.company?.name || "—"}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: 12 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <EditUserDialog user={user} />
                          <DeleteUserButton user={user} />
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filtered.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
          sx={{ borderTop: "1px solid", borderColor: "divider" }}
        />
      </Paper>
    </Box>
  );
}
