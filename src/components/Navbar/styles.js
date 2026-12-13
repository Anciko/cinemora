import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
    width: "calc(100% - 240px)",
    marginLeft: 240,
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,
    boxShadow: "none",
    borderBottom: `1px solid ${theme.palette.divider}`,
    [theme.breakpoints.down("sm")]: {
      width: "100%",
      marginLeft: 0,
    },
  },
  toolbar: {
    height: "80px",
    display: "flex",
    justifyContent: "space-between",
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
  },
  menuButton: {
    marginRight: theme.spacing(2),
    [theme.breakpoints.up("sm")]: {
      display: "none",
    },
  },
  drawerPaper: {
    width: 240,
    boxSizing: "border-box",
    top: 0,
    height: "100%",
  },
  drawerBrand: {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
    height: 64,
    padding: theme.spacing(0, 2),
    color: theme.palette.text.primary,
    textDecoration: "none",
  },
  search: {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
    minWidth: 220,
    padding: theme.spacing(1, 1.5),
    borderRadius: theme.shape.borderRadius,
    color: theme.palette.text.secondary,
    backgroundColor: theme.palette.action.hover,
  },
}));
