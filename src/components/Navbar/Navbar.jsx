import {
  AppBar,
  IconButton,
  Toolbar,
  Drawer,
  Button,
  Avatar,
  useMediaQuery,
  List,
  ListItemButton,
  ListItemText,
  Box,
  Typography,
} from "@mui/material";
import {
  Menu,
  AccountCircle,
  Brightness4,
  Brightness7,
  Movie,
} from "@mui/icons-material";

import useStyles from "./styles";
import { useTheme } from "@mui/styles";
import { useState } from "react";
import { Link } from "react-router";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const classes = useStyles();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const isAuthenticated = true;
  return (
    <>
      <AppBar position="fixed">
        <Toolbar className={classes.toolbar}>
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setMobileOpen((open) => !open)}
              className={classes.menuButton}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "close navigation menu" : "open navigation menu"
              }
            >
              <Menu />
            </IconButton>
          )}
          <IconButton color="inherit" sx={{ ml: 1 }} onClick={() => {}}>
            {theme.palette.mode === "dark" ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
          {!isMobile && "Search..."}
          <div>
            {!isAuthenticated ? (
              <Button color="inherit" onClick={() => {}}>
                Login &nbsp; <AccountCircle />
              </Button>
            ) : (
              <Button
                color="inherit"
                component={Link}
                to={`/profile/:id`}
                className={classes.linkButton}
                onClick={() => {}}
              >
                {!isMobile && <>My Movies &nbsp;</>}
                <Avatar
                  style={{ width: 30, height: 30 }}
                  alt="Profile"
                  src={
                    "https://www.magnific.com/free-vector/young-elegant-businesswoman-avatar-character_169505735.htm#fromView=keyword&page=1&position=4&uuid=25a2d34e-c7c4-4ee7-ab9e-15282ee6532a&track=ais_hybrid&query=Avatar"
                  }
                />
              </Button>
            )}
          </div>
        </Toolbar>
      </AppBar>
      <div>
        <nav>
          <Drawer
            variant={isMobile ? "temporary" : "permanent"}
            anchor="left"
            open={!isMobile || mobileOpen}
            onClose={() => setMobileOpen(false)}
            classes={{ paper: classes.drawerPaper }}
            ModalProps={{ keepMounted: true }}
          >
            <Box
              component={Link}
              to="/"
              className={classes.drawerBrand}
              aria-label="Cinemora home"
            >
              <Movie color="primary" />
              <Typography variant="h6" component="span">
                Cinemora
              </Typography>
            </Box>
            <List>
              {[
                { label: "Movies", to: "/" },
                { label: "Actors", to: "/actors" },
                { label: "My Movies", to: "/profile" },
              ].map(({ label, to }) => (
                <ListItemButton
                  key={to}
                  component={Link}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                >
                  <ListItemText primary={label} />
                </ListItemButton>
              ))}
            </List>
          </Drawer>
        </nav>
      </div>
    </>
  );
}

export default Navbar;
