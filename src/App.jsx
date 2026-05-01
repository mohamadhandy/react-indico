import { Box, Container, Typography, Stack } from "@mui/material";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import UserTable from "./components/UserTable";

function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 6 }}>
      <Container maxWidth="lg">
        <Stack direction="row" alignItems="center" spacing={1.5} mb={2}>
          <PeopleAltIcon sx={{ fontSize: 36, color: "primary.main" }} />
          <Box>
            <Typography variant="h5" fontWeight={800} lineHeight={1.2}>
              User Management
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage your team members — add, edit, or remove users
            </Typography>
          </Box>
        </Stack>
        <Box sx={{ mt: 5 }}>
          <UserTable />
        </Box>
      </Container>
    </Box>
  );
}

export default App;
